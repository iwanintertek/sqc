import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { JsonStore, ensureDataDir, DATA_DIR } from './server/store';
import { createUserService, createAuth, bootstrapAdmin, UsersFile } from './server/auth';
import { createDataService, defaultSettings, fetchSheetCsv, normalizeSheetConfig, SettingsFile } from './server/sqcData';
import { createHubConnector, defaultJournal, HubJournalFile } from './server/hub-api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Penyimpanan persisten (volume produksi: /app/data)
ensureDataDir();
const usersStore = new JsonStore<UsersFile>('users.json', () => ({ users: [] }));
const settingsStore = new JsonStore<SettingsFile>('settings.json', defaultSettings);
const journalStore = new JsonStore<HubJournalFile>('hub-journal.json', defaultJournal);
const users = createUserService(usersStore);
const auth = createAuth(users, { isProd });
const dataService = createDataService(settingsStore);
const hub = createHubConnector({ users, data: dataService, journal: journalStore });

app.set('trust proxy', process.env.TRUST_PROXY || 'loopback, linklocal, uniquelocal');
app.disable('x-powered-by');

// Domain redirect: old hosts -> PUBLIC_HOST with 301, keeping path and query.
// Done in the app (not Dokploy/Traefik redirects, which answer 308).
const PUBLIC_HOST = (process.env.PUBLIC_HOST || 'petro-sqc.vectorsync.web.id').toLowerCase();
const OLD_HOSTS = (process.env.OLD_HOSTS || 'sqc.vector-intertek.web.id')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

app.use((req: Request, res: Response, next) => {
  const host = (req.headers['x-forwarded-host'] as string | undefined || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '');
  if (OLD_HOSTS.includes(host)) {
    res.redirect(301, `https://${PUBLIC_HOST}${req.originalUrl}`);
    return;
  }
  next();
});

// Command Center connector: sebelum body parser & gerbang login (punya verifikasi HMAC sendiri).
app.use('/hub-api', hub.router);

app.use(cors());
app.use(express.json({ limit: '256kb' }));

// Login/logout/me (login publik; lainnya perlu sesi)
app.use('/api/auth', auth.router);

// 1. Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    version: '1.0.0',
    service: 'Lab Control Chart SQC Server',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Semua API lain di bawah ini wajib login.
app.use('/api', auth.requireAuth);

// 2. Konfigurasi Google Sheets (tersimpan di server). Baca: semua pengguna login. Ubah: admin saja.
app.get('/api/config', (_req: Request, res: Response) => {
  const s = settingsStore.get();
  res.json({ config: s.sheet, updated_at: s.updated_at, updated_by: s.updated_by });
});

app.put('/api/config', auth.requireAdmin, async (req: Request, res: Response) => {
  const { config, error } = normalizeSheetConfig(req.body);
  if (!config) {
    res.status(400).json({ error });
    return;
  }
  try {
    const saved = await settingsStore.update((d) => {
      d.sheet = config;
      d.updated_at = new Date().toISOString();
      d.updated_by = req.user!.username;
      return d;
    });
    dataService.invalidate();
    res.json({ config: saved.sheet, updated_at: saved.updated_at, updated_by: saved.updated_by });
  } catch (e: any) {
    console.error('[SQC Server] Gagal menyimpan konfigurasi:', e?.message || e);
    res.status(500).json({ error: 'Gagal menyimpan konfigurasi.' });
  }
});

// 3. Google Sheets CSV Fetch Proxy endpoint
// Tanpa parameter url → memakai URL dari konfigurasi server. URL lain (uji koneksi) hanya untuk admin.
app.get('/api/fetch-sheet', async (req: Request, res: Response): Promise<void> => {
  try {
    const configuredUrl = settingsStore.get().sheet.spreadsheetUrl;
    const rawUrl = (req.query.url as string) || configuredUrl;
    const sheetName = req.query.sheet as string | undefined;

    if (!rawUrl) {
      res.status(400).json({ error: 'URL Google Sheets belum dikonfigurasi.' });
      return;
    }
    if (rawUrl !== configuredUrl && req.user!.role !== 'admin') {
      res.status(403).json({ error: 'Hanya Administrator QC yang boleh menguji URL Google Sheets lain.' });
      return;
    }

    const result = await fetchSheetCsv(rawUrl, sheetName);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error, targetUrl: result.targetUrl });
      return;
    }

    res.json({
      success: true,
      spreadsheetId: result.spreadsheetId,
      sheet: sheetName || 'Default',
      csv: result.csv
    });
  } catch (error: any) {
    console.error('Error fetching sheet proxy:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan pada proxy server saat mengambil Google Sheets.',
      details: error?.message || String(error)
    });
  }
});

// API lain yang tidak dikenal → 404 JSON (jangan jatuh ke SPA)
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan.' });
});

// Setup Vite middleware in dev or static files in prod
async function startServer() {
  await bootstrapAdmin(users);
  hub.startScheduler();
  console.log(`[SQC Server] DATA_DIR = ${DATA_DIR}`);

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`[SQC Server] Berjalan pada http://localhost:${PORT} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('[SQC Server] Failed to start:', err);
  process.exit(1);
});
