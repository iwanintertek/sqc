import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { DocStore } from './server/store';
import { initDatabase, pool } from './server/db';
import { createUserService, createAuth, bootstrapAdmin, UsersFile } from './server/auth';
import {
  createDataService,
  IMPORT_KINDS,
  ImportKind,
  initStorage,
  listBackups,
  runBackup,
  startBackupScheduler
} from './server/qcData';
import { getObjectStream, storageInfo } from './server/storage';
import { createHubConnector, defaultJournal, HubJournalFile } from './server/hub-api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  // Penyimpanan: PostgreSQL (data) + RustFS (arsip impor & cadangan)
  await initDatabase();
  await initStorage();
  const usersStore = await DocStore.open<UsersFile>('users', () => ({ users: [] }));
  const journalStore = await DocStore.open<HubJournalFile>('hub-journal', defaultJournal);
  const users = createUserService(usersStore);
  const auth = createAuth(users, { isProd });
  const dataService = createDataService();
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

  const requireWriter = (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'analis')) {
      res.status(403).json({ error: 'Peran Anda hanya boleh melihat data.' });
      return;
    }
    next();
  };
  const fail500 = (res: Response, what: string, e: any) => {
    console.error(`[SQC Server] ${what}:`, e?.message || e);
    res.status(e?.status && e.status < 500 ? e.status : 500).json({ error: e?.status && e.status < 500 ? e.message : `${what}.` });
  };

  // 2. Dataset QC dari database (baseline, hasil harian, daftar parameter)
  app.get('/api/dataset', async (_req: Request, res: Response) => {
    try {
      const loaded = await dataService.getDataset();
      res.json({ ...loaded.dataset, fetchedAt: loaded.fetchedAt, stale: loaded.stale });
    } catch (e: any) {
      fail500(res, 'Gagal membaca data QC dari database', e);
    }
  });

  // 3. Tambah hasil QC (admin & analis)
  app.post('/api/results', requireWriter, async (req: Request, res: Response) => {
    try {
      const r = await dataService.addResult(req.body, req.user!.username);
      if (!r.ok) {
        res.status(400).json({ error: r.error });
        return;
      }
      res.status(201).json({ point: r.point });
    } catch (e: any) {
      fail500(res, 'Gagal menyimpan hasil QC', e);
    }
  });

  // 4. Hapus hasil QC (admin)
  app.delete('/api/results/:id', auth.requireAdmin, async (req: Request, res: Response) => {
    try {
      const ok = await dataService.deleteResult(String(req.params.id));
      if (!ok) {
        res.status(404).json({ error: 'Data tidak ditemukan.' });
        return;
      }
      res.json({ ok: true });
    } catch (e: any) {
      fail500(res, 'Gagal menghapus hasil QC', e);
    }
  });

  // 5. Administrasi penyimpanan (admin)
  app.get('/api/admin/storage', auth.requireAdmin, async (_req: Request, res: Response) => {
    try {
      const counts = await dataService.counts();
      const storage = storageInfo();
      let backups: Awaited<ReturnType<typeof listBackups>> = [];
      let storageError: string | null = null;
      if (storage.enabled) {
        try {
          backups = await listBackups();
        } catch (e: any) {
          storageError = e?.message || String(e);
        }
      }
      res.json({ database: { ok: true, ...counts }, storage: { ...storage, error: storageError }, backups: backups.slice(0, 30) });
    } catch (e: any) {
      fail500(res, 'Gagal membaca status penyimpanan', e);
    }
  });

  app.post('/api/admin/backup', auth.requireAdmin, async (req: Request, res: Response) => {
    if (!storageInfo().enabled) {
      res.status(400).json({ error: 'RustFS belum dikonfigurasi.' });
      return;
    }
    try {
      res.json(await runBackup(`manual oleh ${req.user!.username}`));
    } catch (e: any) {
      fail500(res, 'Gagal membuat cadangan', e);
    }
  });

  app.get('/api/admin/backups/download', auth.requireAdmin, async (req: Request, res: Response) => {
    const key = String(req.query.key || '');
    if (!/^backups\/[A-Za-z0-9._-]+\.json\.gz$/.test(key)) {
      res.status(400).json({ error: 'Nama cadangan tidak valid.' });
      return;
    }
    try {
      const obj = await getObjectStream(key);
      res.setHeader('Content-Type', 'application/gzip');
      res.setHeader('Content-Disposition', `attachment; filename="${key.slice('backups/'.length)}"`);
      if (obj.size) res.setHeader('Content-Length', String(obj.size));
      obj.body.on('error', () => res.destroy());
      obj.body.pipe(res);
    } catch (e: any) {
      fail500(res, 'Gagal mengunduh cadangan', e);
    }
  });

  // Impor CSV (body text/csv). ?kind=analysis|baseline|daily&mode=replace|append. File asli diarsipkan ke RustFS.
  app.post(
    '/api/admin/import',
    auth.requireAdmin,
    express.text({ type: ['text/csv', 'text/plain'], limit: '20mb' }),
    async (req: Request, res: Response) => {
      const kind = String(req.query.kind || '') as ImportKind;
      const mode = req.query.mode === 'append' ? 'append' : req.query.mode === 'replace' ? 'replace' : null;
      if (!IMPORT_KINDS.includes(kind) || !mode) {
        res.status(400).json({ error: 'Parameter kind (analysis|baseline|daily) dan mode (replace|append) wajib diisi.' });
        return;
      }
      if (typeof req.body !== 'string' || !req.body.trim()) {
        res.status(400).json({ error: 'Isi CSV kosong. Kirim dengan Content-Type: text/csv.' });
        return;
      }
      try {
        res.json(await dataService.importCsv(kind, mode, req.body, req.user!.username));
      } catch (e: any) {
        fail500(res, 'Gagal mengimpor CSV', e);
      }
    }
  );

  // API lain yang tidak dikenal → 404 JSON (jangan jatuh ke SPA)
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint tidak ditemukan.' });
  });

  // Vite middleware (dev) atau file statis (prod)
  await bootstrapAdmin(users);
  hub.startScheduler();
  startBackupScheduler();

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

  const server = app.listen(PORT, () => {
    console.log(`[SQC Server] Berjalan pada http://localhost:${PORT} (${isProd ? 'production' : 'development'})`);
  });
  const shutdown = () => {
    server.close(() => void pool.end().finally(() => process.exit(0)));
    setTimeout(() => process.exit(0), 10_000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('[SQC Server] Failed to start:', err);
  process.exit(1);
});
