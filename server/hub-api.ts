// Command Center connector (/hub-api/v1): kelola akun, feed notifikasi, dan ringkasan harian.
// Aktif hanya jika HUB_KEY diisi. Setiap request wajib bertanda tangan HMAC-SHA256:
//   canonical = `${timestamp}\n${nonce}\n${METHOD}\n${path+query}\n${sha256hex(body)}`
//   headers   : X-Hub-Timestamp (unix detik), X-Hub-Nonce, X-Hub-Signature (hex)
// Dipasang SEBELUM body parser dan gerbang login (lihat server.ts).
import crypto from 'node:crypto';
import express, { NextFunction, Request, Response, Router } from 'express';
import { JsonStore } from './store';
import { ROLES, isRole, hashPassword, USERNAME_RE, MIN_PASSWORD, UserService, User } from './auth';
import { DataService } from './sqcData';
import { analyzeDataset, ParameterAnalysis } from '../src/utils/sqcAnalysis';

const APP = 'sqc';
const NAME = 'SQC Control Chart';
const WINDOW_SEC = 300;
const MAX_BODY = 1024 * 1024;
const SCAN_INTERVAL_MS = 10 * 60 * 1000;
const MIN_SCAN_GAP_MS = 5 * 60 * 1000;
const MAX_STORED_NOTIFICATIONS = 5000;

// ---------- Jurnal status (notifikasi turunan) ----------
interface EntityState {
  wg: { status: 'IN_CONTROL' | 'WARNING' | 'OUT_OF_CONTROL'; sig: string | null };
  overdue: boolean;
}
export interface StoredNotification {
  seq: number;
  id: string;
  level: 'critical' | 'warning' | 'info';
  kind: string;
  title: string;
  message: string;
  created_at: string;
  read: boolean;
}
export interface HubJournalFile {
  seeded_source: string | null;
  seq: number;
  states: Record<string, EntityState>;
  notifications: StoredNotification[];
  last_scan_at: string | null;
  last_scan_error: string | null;
}
export const defaultJournal = (): HubJournalFile => ({
  seeded_source: null,
  seq: 0,
  states: {},
  notifications: [],
  last_scan_at: null,
  last_scan_error: null
});

function westgardState(a: ParameterAnalysis): EntityState['wg'] {
  if (a.systemStatus === 'IN_CONTROL') return { status: 'IN_CONTROL', sig: null };
  const want = a.systemStatus === 'OUT_OF_CONTROL' ? 'REJECTION' : 'WARNING';
  const from = Math.max(0, a.points.length - 3);
  let sig: string | null = null;
  for (let i = a.points.length - 1; i >= from && !sig; i--) {
    const v = (a.pointViolations.get(i) || []).find((x) => x.severity === want);
    if (v) sig = `${v.rule}|${v.date}|${v.runNumber}`;
  }
  return { status: a.systemStatus, sig };
}

function latestViolation(a: ParameterAnalysis, severity: 'REJECTION' | 'WARNING') {
  for (let i = a.points.length - 1; i >= Math.max(0, a.points.length - 3); i--) {
    const v = (a.pointViolations.get(i) || []).find((x) => x.severity === severity);
    if (v) return v;
  }
  return null;
}

const label = (a: { department: string; sample: string; parameter: string }) =>
  `${a.department} / ${a.sample} / ${a.parameter}`;

export function createHubConnector(deps: {
  users: UserService;
  data: DataService;
  journal: JsonStore<HubJournalFile>;
}) {
  const KEY = process.env.HUB_KEY || '';
  const PUBLIC_URL = (process.env.PUBLIC_URL || 'https://petro-sqc.vectorsync.web.id').replace(/\/+$/, '');
  const { users, data, journal } = deps;
  const seen = new Map<string, number>();

  // ---------- Pemindaian & jurnal ----------
  let scanning: Promise<void> | null = null;

  async function doScan(): Promise<void> {
    let loaded;
    try {
      loaded = await data.getDataset();
    } catch (e: any) {
      await journal.update((d) => {
        d.last_scan_error = e?.message || String(e);
      });
      return;
    }
    if (loaded.stale) {
      // Data lama (Sheets gagal): jangan ubah status agar tidak ada notifikasi palsu.
      await journal.update((d) => {
        d.last_scan_error = data.lastError();
      });
      return;
    }
    const analyses = analyzeDataset(loaded.dataset);
    await journal.update((d) => {
      const now = new Date().toISOString();
      // Seed senyap: saat pertama kali / sumber data berganti, status saat ini dicatat TANPA notifikasi.
      const seeding = d.seeded_source !== loaded.sourceId;
      const push = (n: Omit<StoredNotification, 'seq' | 'id' | 'created_at' | 'read'>) => {
        d.seq += 1;
        d.notifications.push({ ...n, seq: d.seq, id: `sqc-${d.seq}`, created_at: now, read: false });
      };
      const next: Record<string, EntityState> = {};
      for (const a of analyses) {
        const prev = d.states[a.key];
        const cur: EntityState = { wg: westgardState(a), overdue: a.frequency.status === 'OVERDUE' };
        next[a.key] = cur;
        if (seeding) continue;

        if (cur.wg.status !== 'IN_CONTROL' && (!prev || prev.wg.status !== cur.wg.status || prev.wg.sig !== cur.wg.sig)) {
          const critical = cur.wg.status === 'OUT_OF_CONTROL';
          const v = latestViolation(a, critical ? 'REJECTION' : 'WARNING');
          push({
            level: critical ? 'critical' : 'warning',
            kind: critical ? 'westgard_reject' : 'westgard_warning',
            title: `${critical ? 'Westgard REJECT' : 'Westgard WARNING'}: ${a.parameter}`,
            message: v
              ? `${label(a)} — aturan ${v.rule} pada ${v.date} (Run #${v.runNumber}, Z = ${v.zScore}). ${v.recommendation}`
              : `${label(a)} berstatus ${critical ? 'OUT OF CONTROL' : 'WARNING'} pada 3 titik terakhir.`
          });
        }
        if (cur.overdue && (!prev || !prev.overdue)) {
          const f = a.frequency;
          push({
            level: 'warning',
            kind: 'qc_overdue',
            title: `Uji QC terlambat (OVERDUE): ${a.parameter}`,
            message: f.lastTestDate
              ? `${label(a)} — frekuensi ${f.frequency} (${f.intervalDays} hari), uji terakhir ${f.lastTestDate} (${f.daysSinceLastTest} hari lalu).`
              : `${label(a)} — frekuensi ${f.frequency}, belum ada data uji QC.`
          });
        }
      }
      d.states = next;
      d.seeded_source = loaded.sourceId;
      if (d.notifications.length > MAX_STORED_NOTIFICATIONS) {
        d.notifications = d.notifications.slice(-MAX_STORED_NOTIFICATIONS);
      }
      d.last_scan_at = now;
      d.last_scan_error = null;
    });
  }

  function scan(): Promise<void> {
    if (!scanning) {
      scanning = doScan()
        .catch((e) => console.error('[hub-api] scan gagal:', e?.message || e))
        .finally(() => {
          scanning = null;
        });
    }
    return scanning;
  }

  async function maybeScan(): Promise<void> {
    const last = journal.get().last_scan_at;
    if (!last || Date.now() - Date.parse(last) > MIN_SCAN_GAP_MS) await scan();
  }

  function startScheduler(): void {
    if (!KEY) return;
    setTimeout(() => void scan(), 15_000).unref();
    setInterval(() => void scan(), SCAN_INTERVAL_MS).unref();
    console.log('[hub-api] Connector aktif; pemindaian notifikasi tiap 10 menit.');
  }

  // ---------- Keamanan ----------
  function nonceUsed(nonce: string): boolean {
    const now = Date.now();
    for (const [n, exp] of seen) if (exp < now) seen.delete(n);
    if (seen.has(nonce)) return true;
    seen.set(nonce, now + WINDOW_SEC * 2000);
    return false;
  }

  function readRaw(req: Request): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      let size = 0;
      req.on('data', (c: Buffer) => {
        size += c.length;
        if (size > MAX_BODY) {
          reject(Object.assign(new Error('too large'), { status: 413 }));
          req.destroy();
          return;
        }
        chunks.push(c);
      });
      req.on('end', () => resolve(Buffer.concat(chunks)));
      req.on('error', reject);
    });
  }

  async function verify(req: Request, res: Response, next: NextFunction) {
    if (!KEY) return res.status(404).json({ error: 'Not found' });
    let body: Buffer;
    try {
      body = await readRaw(req);
    } catch (e: any) {
      return res.status(e?.status || 400).json({ error: 'Body request tidak valid.' });
    }
    const ts = Number(req.get('x-hub-timestamp'));
    const nonce = String(req.get('x-hub-nonce') || '');
    const sig = String(req.get('x-hub-signature') || '');
    if (!ts || Math.abs(Date.now() / 1000 - ts) > WINDOW_SEC || !/^[A-Za-z0-9_-]{16,64}$/.test(nonce) || !/^[0-9a-fA-F]{64}$/.test(sig)) {
      return res.status(401).json({ error: 'Tanda tangan tidak valid.' });
    }
    const canonical = `${ts}\n${nonce}\n${req.method}\n${req.originalUrl}\n${crypto.createHash('sha256').update(body).digest('hex')}`;
    const expected = crypto.createHmac('sha256', KEY).update(canonical).digest();
    const given = Buffer.from(sig, 'hex');
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) {
      return res.status(401).json({ error: 'Tanda tangan tidak valid.' });
    }
    if (nonceUsed(nonce)) return res.status(401).json({ error: 'Request sudah pernah dipakai.' });
    try {
      (req as any).json = body.length ? JSON.parse(body.toString('utf8')) : {};
    } catch {
      return res.status(400).json({ error: 'JSON tidak valid.' });
    }
    next();
  }

  const fail = (res: Response, status: number, error: string) => res.status(status).json({ error });
  const wrap = (fn: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction) =>
    fn(req, res).catch(next);
  const body = (req: Request): any => (req as any).json || {};
  const publicUser = (u: User) => ({
    id: u.id,
    username: u.username,
    name: u.name,
    role: u.role,
    active: u.active,
    created_at: u.created_at || null,
    last_login_at: u.last_login_at || null
  });
  const validName = (n: unknown) => !!String(n ?? '').trim() && String(n).length <= 120;

  const router: Router = express.Router();
  router.use((req, res, next) => void verify(req, res, next));

  router.get('/v1/health', (_req, res) => res.json({ ok: true, app: APP, version: 1 }));

  router.get('/v1/meta', (_req, res) =>
    res.json({
      app: APP,
      name: NAME,
      url: PUBLIC_URL,
      roles: ROLES,
      features: {
        users: { list: true, create: true, update: true, deactivate: true, reset_password: true },
        notifications: true,
        summary: true
      }
    })
  );

  // ---------- Akun ----------
  router.get('/v1/users', (_req, res) => {
    const list = [...users.all()].sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));
    res.json(list.map(publicUser));
  });

  router.post(
    '/v1/users',
    wrap(async (req, res) => {
      const { username, name, role, password } = body(req);
      const uname = String(username || '').trim().toLowerCase();
      if (!USERNAME_RE.test(uname)) return fail(res, 400, 'Username 3–64 karakter: huruf kecil, angka, titik, minus, garis bawah.');
      if (!validName(name)) return fail(res, 400, 'Nama wajib diisi (maks. 120 karakter).');
      if (!isRole(role)) return fail(res, 400, 'Peran tidak valid.');
      if (String(password || '').length < MIN_PASSWORD) return fail(res, 400, `Password minimal ${MIN_PASSWORD} karakter.`);
      const hash = await hashPassword(String(password));
      const created = await users.store.update((d) => {
        if (d.users.some((u) => u.username.toLowerCase() === uname)) return null;
        const u: User = {
          id: crypto.randomUUID(),
          username: uname,
          name: String(name).trim(),
          password_hash: hash,
          role,
          active: true,
          session_version: 1,
          created_at: new Date().toISOString(),
          last_login_at: null
        };
        d.users.push(u);
        return u;
      });
      if (!created) return fail(res, 409, 'Username sudah dipakai.');
      res.status(201).json(publicUser(created));
    })
  );

  router.patch(
    '/v1/users/:id',
    wrap(async (req, res) => {
      const { name, role, active } = body(req);
      if (role !== undefined && !isRole(role)) return fail(res, 400, 'Peran tidak valid.');
      if (name !== undefined && !validName(name)) return fail(res, 400, 'Nama wajib diisi (maks. 120 karakter).');
      const out = await users.store.update((d) => {
        const u = d.users.find((x) => x.id === req.params.id);
        if (!u) return { status: 404 as const };
        const nextRole = role === undefined ? u.role : role;
        const nextActive = active === undefined ? u.active : !!active;
        const activeAdmins = d.users.filter((x) => x.role === 'admin' && x.active).length;
        if (u.role === 'admin' && u.active && (nextRole !== 'admin' || !nextActive) && activeAdmins <= 1) {
          return { status: 400 as const };
        }
        const changedAccess = nextRole !== u.role || nextActive !== u.active;
        if (name !== undefined) u.name = String(name).trim();
        u.role = nextRole;
        u.active = nextActive;
        if (changedAccess) u.session_version += 1; // sesi lama langsung mati
        return { status: 200 as const, user: { ...u } };
      });
      if (out.status === 404) return fail(res, 404, 'Pengguna tidak ditemukan.');
      if (out.status === 400) return fail(res, 400, 'Harus ada minimal satu Administrator QC aktif.');
      res.json(publicUser(out.user!));
    })
  );

  router.post(
    '/v1/users/:id/reset-password',
    wrap(async (req, res) => {
      const password = String(body(req).password || '');
      if (password.length < MIN_PASSWORD) return fail(res, 400, `Password minimal ${MIN_PASSWORD} karakter.`);
      const hash = await hashPassword(password);
      const ok = await users.store.update((d) => {
        const u = d.users.find((x) => x.id === req.params.id);
        if (!u) return false;
        u.password_hash = hash;
        u.session_version += 1;
        return true;
      });
      if (!ok) return fail(res, 404, 'Pengguna tidak ditemukan.');
      res.json({ ok: true });
    })
  );

  // ---------- Notifikasi (cursor = nomor urut terakhir) ----------
  router.get(
    '/v1/notifications',
    wrap(async (req, res) => {
      await maybeScan();
      const all = journal.get().notifications;
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 200, 500));
      let rows: StoredNotification[];
      let cursor: string;
      let hasMore = false;
      if (req.query.since === undefined) {
        rows = all.slice(-50);
        cursor = String(journal.get().seq);
      } else {
        const since = Number(req.query.since) || 0;
        rows = all.filter((n) => n.seq > since).slice(0, limit);
        hasMore = rows.length === limit;
        cursor = rows.length ? String(rows[rows.length - 1].seq) : String(req.query.since);
      }
      res.json({
        items: rows.map((n) => ({
          id: n.id,
          level: n.level,
          kind: n.kind,
          title: n.title,
          message: n.message,
          url: `${PUBLIC_URL}/`,
          created_at: n.created_at,
          read: n.read
        })),
        cursor,
        has_more: hasMore
      });
    })
  );

  // ---------- Ringkasan harian ----------
  router.get(
    '/v1/summary',
    wrap(async (_req, res) => {
      let loaded;
      try {
        loaded = await data.getDataset();
      } catch {
        return fail(res, 503, 'Gagal mengambil data Google Sheets dan belum ada data cache.');
      }
      const analyses = analyzeDataset(loaded.dataset);
      const rejects = analyses.filter((a) => a.systemStatus === 'OUT_OF_CONTROL');
      const warnings = analyses.filter((a) => a.systemStatus === 'WARNING');
      const overdue = analyses
        .filter((a) => a.frequency.status === 'OVERDUE')
        .sort((a, b) => (b.frequency.daysSinceLastTest ?? 1e9) - (a.frequency.daysSinceLastTest ?? 1e9));
      const withHistory = analyses.filter((a) => a.allViolations.length > 0);
      const lastTime = loaded.dataset.dailyPoints.reduce((m, p) => {
        const t = new Date(p.date).getTime();
        return Number.isFinite(t) && t > m ? t : m;
      }, 0);
      const lastDate = lastTime ? new Date(lastTime).toISOString().slice(0, 10) : null;
      const daysSince = lastTime ? Math.max(0, Math.floor((Date.now() - lastTime) / 86_400_000)) : -1;
      const lvl = (n: number, bad: 'critical' | 'warning') => (n > 0 ? bad : 'ok');

      const highlights: string[] = [];
      if (loaded.stale) highlights.push('Google Sheets gagal diakses; ringkasan memakai data cache terakhir.');
      if (loaded.source === 'embedded') highlights.push('Google Sheets belum dikonfigurasi; ringkasan memakai data bawaan aplikasi.');
      for (const a of rejects.slice(0, 3)) {
        const v = latestViolation(a, 'REJECTION');
        highlights.push(`REJECT ${label(a)}${v ? `: aturan ${v.rule} pada ${v.date}` : ''}`);
      }
      for (const a of warnings.slice(0, 2)) {
        const v = latestViolation(a, 'WARNING');
        highlights.push(`WARNING ${label(a)}${v ? `: aturan ${v.rule} pada ${v.date}` : ''}`);
      }
      for (const a of overdue.slice(0, 3)) {
        const f = a.frequency;
        highlights.push(
          f.lastTestDate
            ? `OVERDUE ${label(a)}: uji terakhir ${f.daysSinceLastTest} hari lalu (frekuensi ${f.frequency})`
            : `OVERDUE ${label(a)}: belum ada data uji`
        );
      }
      if (lastDate) highlights.push(`Data QC terakhir tercatat ${lastDate} (${daysSince} hari lalu).`);

      res.json({
        app: APP,
        generated_at: new Date().toISOString(),
        metrics: [
          { key: 'reject', label: 'Parameter OUT OF CONTROL (Westgard reject)', value: rejects.length, level: lvl(rejects.length, 'critical') },
          { key: 'warning', label: 'Parameter WARNING Westgard', value: warnings.length, level: lvl(warnings.length, 'warning') },
          { key: 'overdue', label: 'Uji QC terlambat (OVERDUE)', value: overdue.length, level: lvl(overdue.length, 'warning') },
          { key: 'violation_history', label: 'Parameter dengan riwayat pelanggaran', value: withHistory.length, level: 'info' },
          { key: 'parameters', label: 'Total parameter dipantau', value: analyses.length, level: 'info' },
          { key: 'days_since_last_data', label: 'Hari sejak data QC terakhir', value: daysSince, level: 'info' }
        ],
        highlights: highlights.slice(0, 8)
      });
    })
  );

  router.use((_req, res) => fail(res, 404, 'Not found'));
  router.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[hub-api]', err?.message || err);
    fail(res, 500, 'Terjadi kesalahan internal.');
  });

  return { router, startScheduler, scan };
}
