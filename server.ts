import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { DocStore } from './server/store';
import { initDatabase, pool } from './server/db';
import {
  createUserService,
  createAuth,
  bootstrapAdmin,
  UsersFile,
  RolePermissionsFile,
  defaultRolePermissions,
  ROLES,
  User
} from './server/auth';
import { createNotificationRouter, defaultNotificationReads, NotificationReadsFile, unreadCount } from './server/notifications';
import { PERMISSIONS, RolePermissions, isPermission } from './src/types/permissions';
import {
  createDataService,
  IMPORT_KINDS,
  ImportKind,
  initStorage,
  listBackups,
  runBackup,
  startBackupScheduler
} from './server/qcData';
import { createSignatoryRouter } from './server/signatories';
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
  const rolesStore = await DocStore.open<RolePermissionsFile>('role-permissions', defaultRolePermissions);
  const readsStore = await DocStore.open<NotificationReadsFile>('notification-reads', defaultNotificationReads);
  const users = createUserService(usersStore, rolesStore);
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

  const can = auth.requirePermission;
  const fail500 = (res: Response, what: string, e: any) => {
    console.error(`[SQC Server] ${what}:`, e?.message || e);
    res.status(e?.status && e.status < 500 ? e.status : 500).json({ error: e?.status && e.status < 500 ? e.message : `${what}.` });
  };

  // Data berubah → pindai ulang notifikasi (tanpa menunggu).
  const dataChanged = () => void hub.scan();

  // 2. Sinkron otomatis: browser memanggil ini berkala untuk versi data, jumlah notifikasi, dan hak akses terbaru.
  app.get('/api/sync', (req: Request, res: Response) => {
    const u = req.user!;
    const permissions = users.permissionsFor(u);
    res.json({
      data_version: dataService.version(),
      unread_notifications: permissions.includes('notifications.view')
        ? unreadCount(journalStore, readsStore, u.id, u.created_at)
        : 0,
      user: users.toPublic(u),
      permissions
    });
  });

  // 3. Dataset QC dari database (baseline, hasil harian, daftar parameter)
  app.get('/api/dataset', async (_req: Request, res: Response) => {
    try {
      const version = dataService.version();
      const loaded = await dataService.getDataset();
      res.json({ ...loaded.dataset, version, fetchedAt: loaded.fetchedAt, stale: loaded.stale });
    } catch (e: any) {
      fail500(res, 'Gagal membaca data QC dari database', e);
    }
  });

  // 4. Tambah hasil QC
  app.post('/api/results', can('results.create'), async (req: Request, res: Response) => {
    try {
      const r = await dataService.addResult(req.body, req.user!);
      if (!r.ok) {
        res.status(400).json({ error: r.error });
        return;
      }
      dataChanged();
      res.status(201).json({ point: r.point });
    } catch (e: any) {
      fail500(res, 'Gagal menyimpan hasil QC', e);
    }
  });

  // 5. Hapus hasil QC
  app.delete('/api/results/:id', can('results.delete'), async (req: Request, res: Response) => {
    try {
      const ok = await dataService.deleteResult(String(req.params.id));
      if (!ok) {
        res.status(404).json({ error: 'Data tidak ditemukan.' });
        return;
      }
      dataChanged();
      res.json({ ok: true });
    } catch (e: any) {
      fail500(res, 'Gagal menghapus hasil QC', e);
    }
  });

  // Registrasi sampel/parameter QC + batas kendali awal
  app.post('/api/samples', can('samples.manage'), async (req: Request, res: Response) => {
    try {
      const r = await dataService.registerItem(req.body, req.user!);
      if (!r.ok) {
        res.status(r.status).json({ error: r.error });
        return;
      }
      dataChanged();
      res.status(201).json({ item: r.item });
    } catch (e: any) {
      fail500(res, 'Gagal menyimpan registrasi sampel', e);
    }
  });
  app.get('/api/samples/:code', can('samples.manage'), async (req: Request, res: Response) => {
    try {
      const item = await dataService.getItem(String(req.params.code));
      if (!item) {
        res.status(404).json({ error: 'ID QC tidak ditemukan.' });
        return;
      }
      res.json({ item });
    } catch (e: any) {
      fail500(res, 'Gagal membaca data registrasi', e);
    }
  });
  app.put('/api/samples/:code', can('samples.manage'), async (req: Request, res: Response) => {
    try {
      const r = await dataService.updateItem(String(req.params.code), req.body, req.user!);
      if (!r.ok) {
        res.status(r.status).json({ error: r.error });
        return;
      }
      await hub.renameTarget(r.before, r.after);
      dataChanged();
      res.json({ item: r.after });
    } catch (e: any) {
      fail500(res, 'Gagal menyimpan perubahan', e);
    }
  });
  app.delete('/api/samples/:code', can('samples.manage'), async (req: Request, res: Response) => {
    try {
      const r = await dataService.deleteItem(String(req.params.code));
      if (!r.ok) {
        res.status(r.status).json({ error: r.error });
        return;
      }
      dataChanged();
      res.json({ ok: true });
    } catch (e: any) {
      fail500(res, 'Gagal menghapus registrasi sampel', e);
    }
  });

  // Referensi pengesahan: dibaca pembuat formulir PDF, diubah pemegang hak pengesahan.
  app.use(
    '/api/signatories',
    createSignatoryRouter({
      canRead: (req, res, next) =>
        can(users.permissionsFor(req.user!).includes('signatories.manage') ? 'signatories.manage' : 'reports.export')(req, res, next),
      canManage: can('signatories.manage')
    })
  );

  // 5. Administrasi penyimpanan (admin)
  app.get('/api/admin/storage', can('data.manage'), async (_req: Request, res: Response) => {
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

  app.post('/api/admin/backup', can('data.manage'), async (req: Request, res: Response) => {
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

  app.get('/api/admin/backups/download', can('data.manage'), async (req: Request, res: Response) => {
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
    can('data.manage'),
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
        const report = await dataService.importCsv(kind, mode, req.body, req.user!.username);
      dataChanged();
      res.json(report);
      } catch (e: any) {
        fail500(res, 'Gagal mengimpor CSV', e);
      }
    }
  );

  // 7. Notifikasi di aplikasi
  app.use('/api/notifications', can('notifications.view'), createNotificationRouter({ journal: journalStore, reads: readsStore }));

  // 8. Pengguna & hak akses
  const userRow = (u: User) => ({
    id: u.id,
    username: u.username,
    name: u.name,
    role: u.role,
    active: u.active,
    created_at: u.created_at || null,
    last_login_at: u.last_login_at || null
  });
  const sendOp = (res: Response, r: { ok: true; value: unknown } | { ok: false; status: number; error: string }, map?: (v: any) => unknown, status = 200) => {
    if (!r.ok) {
      res.status(r.status).json({ error: r.error });
      return;
    }
    res.status(status).json(map ? map(r.value) : r.value);
  };

  app.get('/api/users', can('users.manage'), (_req: Request, res: Response) => {
    const list = [...users.all()].sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));
    res.json({ users: list.map(userRow), roles: ROLES });
  });
  app.post('/api/users', can('users.manage'), async (req: Request, res: Response) => {
    try {
      sendOp(res, await users.createUser(req.body || {}), userRow, 201);
    } catch (e: any) {
      fail500(res, 'Gagal membuat pengguna', e);
    }
  });
  app.patch('/api/users/:id', can('users.manage'), async (req: Request, res: Response) => {
    try {
      sendOp(res, await users.updateUser(String(req.params.id), req.body || {}, req.user!.id), userRow);
    } catch (e: any) {
      fail500(res, 'Gagal mengubah pengguna', e);
    }
  });
  app.post('/api/users/:id/reset-password', can('users.manage'), async (req: Request, res: Response) => {
    try {
      sendOp(res, await users.resetPassword(String(req.params.id), req.body?.password), () => ({ ok: true }));
    } catch (e: any) {
      fail500(res, 'Gagal mereset password', e);
    }
  });

  app.get('/api/roles', can('users.manage'), (_req: Request, res: Response) => {
    const doc = rolesStore.get();
    res.json({ roles: doc.roles, permissions: PERMISSIONS, updated_at: doc.updated_at, updated_by: doc.updated_by });
  });
  app.put('/api/roles', can('users.manage'), async (req: Request, res: Response) => {
    const adminOnly = new Set(PERMISSIONS.filter((p) => p.adminOnly).map((p) => p.key));
    const clean = (v: unknown) =>
      Array.isArray(v) ? Array.from(new Set(v.filter((p) => isPermission(p) && !adminOnly.has(p)))) : null;
    const analis = clean(req.body?.roles?.analis);
    const viewer = clean(req.body?.roles?.viewer);
    if (!analis || !viewer) {
      res.status(400).json({ error: 'Format hak akses tidak valid.' });
      return;
    }
    try {
      const saved = await rolesStore.update((d) => {
        d.roles = { analis, viewer } as RolePermissions;
        d.updated_at = new Date().toISOString();
        d.updated_by = req.user!.username;
        return d;
      });
      res.json({ roles: saved.roles, permissions: PERMISSIONS, updated_at: saved.updated_at, updated_by: saved.updated_by });
    } catch (e: any) {
      fail500(res, 'Gagal menyimpan hak akses', e);
    }
  });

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
