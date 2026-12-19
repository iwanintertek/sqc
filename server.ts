import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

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

app.use(cors());
app.use(express.json());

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

// 2. Google Sheets CSV Fetch Proxy endpoint
app.get('/api/fetch-sheet', async (req: Request, res: Response): Promise<void> => {
  try {
    const rawUrl = req.query.url as string;
    const sheetName = req.query.sheet as string | undefined;

    if (!rawUrl) {
      res.status(400).json({ error: 'URL Google Sheets diperlukan (parameter url).' });
      return;
    }

    // Extract spreadsheetId from Google Sheets URL
    const idMatch = rawUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (!idMatch || !idMatch[1]) {
      res.status(400).json({
        error: 'URL Google Sheets tidak valid. Pastikan format mengandung /d/<SPREADSHEET_ID>/'
      });
      return;
    }

    const spreadsheetId = idMatch[1];
    let targetUrl: string;

    if (sheetName && sheetName.trim() !== '') {
      targetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
        sheetName.trim()
      )}`;
    } else {
      targetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv`;
    }

    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'text/csv, text/plain, */*'
      }
    });

    if (!response.ok) {
      res.status(response.status).json({
        error: `Gagal mengambil data dari Google Sheets (HTTP ${response.status}): ${response.statusText}`,
        targetUrl
      });
      return;
    }

    const csvText = await response.text();

    // Check if the response is actually HTML (which means permission required or not shared)
    if (csvText.trim().startsWith('<!DOCTYPE html>') || csvText.includes('<html')) {
      res.status(403).json({
        error:
          'Google Sheets mengembalikan halaman login/HTML. Pastikan akses Google Sheets telah diatur ke "Siapa saja yang memiliki link dapat melihat" (Anyone with the link can view).',
        targetUrl
      });
      return;
    }

    res.json({
      success: true,
      spreadsheetId,
      sheet: sheetName || 'Default',
      csv: csvText
    });
  } catch (error: any) {
    console.error('Error fetching sheet proxy:', error);
    res.status(500).json({
      error: 'Terjadi kesalahan pada proxy server saat mengambil Google Sheets.',
      details: error?.message || String(error)
    });
  }
});

// Setup Vite middleware in dev or static files in prod
async function startServer() {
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
