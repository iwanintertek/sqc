// Login sisi server: pengguna di DATA_DIR/users.json, hash scrypt, cookie sesi stateless bertanda tangan HMAC.
import crypto from 'node:crypto';
import express, { NextFunction, Request, Response, Router } from 'express';
import { JsonStore } from './store';

export type Role = 'admin' | 'analis' | 'viewer';
export const ROLES: { value: Role; label: string }[] = [
  { value: 'admin', label: 'Administrator QC' },
  { value: 'analis', label: 'Analis QC' },
  { value: 'viewer', label: 'Peninjau (Hanya Lihat)' }
];
export const isRole = (r: unknown): r is Role => ROLES.some((x) => x.value === r);

export interface User {
  id: string;
  username: string;
  name: string;
  password_hash: string;
  role: Role;
  active: boolean;
  session_version: number;
  created_at: string;
  last_login_at: string | null;
}

export interface PublicUser {
  id: string;
  username: string;
  name: string;
  role: Role;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

const COOKIE = 'sqc_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
export const USERNAME_RE = /^[a-z0-9._-]{3,64}$/;
export const MIN_PASSWORD = 8;

// ---------- Password hashing (scrypt) ----------
const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };

function scryptAsync(password: string, salt: Buffer, keylen: number, opts: crypto.ScryptOptions): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    crypto.scrypt(password, salt, keylen, opts, (err, key) => (err ? reject(err) : resolve(key)))
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16);
  const key = await scryptAsync(password, salt, SCRYPT.keylen, { N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p });
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${salt.toString('base64')}$${key.toString('base64')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = String(stored || '').split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, N, r, p, saltB64, keyB64] = parts;
  const expected = Buffer.from(keyB64, 'base64');
  const key = await scryptAsync(password, Buffer.from(saltB64, 'base64'), expected.length, {
    N: Number(N),
    r: Number(r),
    p: Number(p),
    maxmem: 256 * 1024 * 1024
  });
  return key.length === expected.length && crypto.timingSafeEqual(key, expected);
}

// Hash tiruan agar waktu respons login sama untuk username yang tidak ada.
let dummyHash: Promise<string> | null = null;

// ---------- User store ----------
export interface UsersFile {
  users: User[];
}

export function createUserService(store: JsonStore<UsersFile>) {
  const all = () => store.get().users;
  const byId = (id: string) => all().find((u) => u.id === id);
  const byUsername = (username: string) => {
    const u = String(username || '').trim().toLowerCase();
    return all().find((x) => x.username.toLowerCase() === u);
  };
  const activeAdminCount = () => all().filter((u) => u.role === 'admin' && u.active).length;

  return {
    store,
    all,
    byId,
    byUsername,
    activeAdminCount,
    toPublic(u: User): PublicUser {
      return { id: u.id, username: u.username, name: u.name, role: u.role };
    }
  };
}
export type UserService = ReturnType<typeof createUserService>;

export async function bootstrapAdmin(users: UserService): Promise<void> {
  if (users.all().length > 0) return;
  const username = String(process.env.INITIAL_ADMIN_USERNAME || '').trim().toLowerCase();
  const password = String(process.env.INITIAL_ADMIN_PASSWORD || '');
  if (!username || !password) {
    console.warn('[SQC Auth] Belum ada pengguna. Set INITIAL_ADMIN_USERNAME dan INITIAL_ADMIN_PASSWORD untuk membuat admin pertama.');
    return;
  }
  if (!USERNAME_RE.test(username)) {
    console.error('[SQC Auth] INITIAL_ADMIN_USERNAME tidak valid (3–64 karakter: huruf kecil, angka, titik, minus, garis bawah).');
    return;
  }
  if (password.length < MIN_PASSWORD) {
    console.error(`[SQC Auth] INITIAL_ADMIN_PASSWORD minimal ${MIN_PASSWORD} karakter. Admin awal tidak dibuat.`);
    return;
  }
  const hash = await hashPassword(password);
  await users.store.update((d) => {
    if (d.users.length > 0) return;
    d.users.push({
      id: crypto.randomUUID(),
      username,
      name: 'Administrator',
      password_hash: hash,
      role: 'admin',
      active: true,
      session_version: 1,
      created_at: new Date().toISOString(),
      last_login_at: null
    });
  });
  console.log(`[SQC Auth] Admin awal "${username}" dibuat.`);
}

// ---------- Session cookie ----------
function resolveSecret(isProd: boolean): string {
  const s = process.env.SESSION_SECRET || '';
  if (s.length >= 32) return s;
  if (isProd) {
    throw new Error('SESSION_SECRET wajib diisi (minimal 32 karakter) pada mode production.');
  }
  console.warn('[SQC Auth] SESSION_SECRET kosong/pendek — memakai secret acak sementara (sesi hilang saat restart). Hanya untuk development.');
  return crypto.randomBytes(32).toString('hex');
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k && !(k in out)) {
      try {
        out[k] = decodeURIComponent(v);
      } catch {
        out[k] = v;
      }
    }
  }
  return out;
}

export function createAuth(users: UserService, opts: { isProd: boolean }) {
  const secret = resolveSecret(opts.isProd);
  const sign = (payload: string) => crypto.createHmac('sha256', secret).update(payload).digest('base64url');

  function issue(res: Response, u: User) {
    const exp = Date.now() + SESSION_TTL_MS;
    const payload = Buffer.from(JSON.stringify({ u: u.id, v: u.session_version, exp })).toString('base64url');
    const token = `${payload}.${sign(payload)}`;
    res.cookie(COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: opts.isProd,
      maxAge: SESSION_TTL_MS,
      path: '/'
    });
  }

  function clear(res: Response) {
    res.clearCookie(COOKIE, { httpOnly: true, sameSite: 'lax', secure: opts.isProd, path: '/' });
  }

  /** Membaca cookie dan memuat ulang pengguna setiap request (aktif, peran, versi sesi). */
  function readSession(req: Request): User | null {
    const token = parseCookies(req.headers.cookie)[COOKIE];
    if (!token) return null;
    const dot = token.indexOf('.');
    if (dot < 0) return null;
    const payload = token.slice(0, dot);
    const given = Buffer.from(token.slice(dot + 1));
    const expected = Buffer.from(sign(payload));
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
    let data: { u?: string; v?: number; exp?: number };
    try {
      data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    } catch {
      return null;
    }
    if (!data.u || typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    const u = users.byId(data.u);
    if (!u || !u.active || u.session_version !== data.v) return null;
    return u;
  }

  const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const u = readSession(req);
    if (!u) {
      res.status(401).json({ error: 'Sesi tidak valid atau sudah berakhir. Silakan masuk kembali.' });
      return;
    }
    req.user = u;
    next();
  };

  const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== 'admin') {
      res.status(403).json({ error: 'Hanya Administrator QC yang boleh mengakses pengaturan ini.' });
      return;
    }
    next();
  };

  // ---------- Login throttling (in-memory) ----------
  const WINDOW_MS = 15 * 60 * 1000;
  const MAX_PER_IP = 20;
  const MAX_PER_ACCOUNT = 5;
  const failures = new Map<string, number[]>();
  const recent = (key: string) => {
    const now = Date.now();
    const list = (failures.get(key) || []).filter((t) => now - t < WINDOW_MS);
    if (list.length) failures.set(key, list);
    else failures.delete(key);
    return list;
  };
  const addFailure = (key: string) => {
    const list = recent(key);
    list.push(Date.now());
    failures.set(key, list);
  };
  setInterval(() => {
    for (const k of Array.from(failures.keys())) recent(k);
  }, 5 * 60 * 1000).unref();

  const clientIp = (req: Request) =>
    String(req.headers['cf-connecting-ip'] || req.ip || req.socket.remoteAddress || 'unknown');

  const router: Router = express.Router();

  router.post('/login', async (req: Request, res: Response) => {
    try {
      const username = String(req.body?.username || '').trim().toLowerCase();
      const password = String(req.body?.password || '');
      const ipKey = `ip:${clientIp(req)}`;
      const accKey = `acc:${username}`;
      if (recent(ipKey).length >= MAX_PER_IP || (username && recent(accKey).length >= MAX_PER_ACCOUNT)) {
        res.status(429).json({ error: 'Terlalu banyak percobaan masuk yang gagal. Coba lagi dalam 15 menit.' });
        return;
      }
      if (!username || !password) {
        res.status(400).json({ error: 'Nama pengguna dan kata sandi wajib diisi.' });
        return;
      }
      const u = users.byUsername(username);
      let ok = false;
      if (u) {
        ok = await verifyPassword(password, u.password_hash);
      } else {
        dummyHash = dummyHash || hashPassword(crypto.randomBytes(16).toString('hex'));
        await verifyPassword(password, await dummyHash);
      }
      if (!u || !ok) {
        addFailure(ipKey);
        addFailure(accKey);
        res.status(401).json({ error: 'Nama pengguna atau kata sandi salah.' });
        return;
      }
      if (!u.active) {
        res.status(403).json({ error: 'Akun Anda dinonaktifkan. Hubungi Administrator QC.' });
        return;
      }
      failures.delete(accKey);
      const now = new Date().toISOString();
      await users.store.update((d) => {
        const x = d.users.find((y) => y.id === u.id);
        if (x) x.last_login_at = now;
      });
      const fresh = users.byId(u.id)!;
      issue(res, fresh);
      res.json({ user: users.toPublic(fresh) });
    } catch (e: any) {
      console.error('[SQC Auth] login error:', e?.message || e);
      res.status(500).json({ error: 'Terjadi kesalahan saat masuk.' });
    }
  });

  router.post('/logout', (_req: Request, res: Response) => {
    clear(res);
    res.json({ ok: true });
  });

  router.get('/me', requireAuth, (req: Request, res: Response) => {
    res.json({ user: users.toPublic(req.user!) });
  });

  return { router, requireAuth, requireAdmin, readSession };
}
