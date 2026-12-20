import React, { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  UserPlus,
  Pencil,
  KeyRound,
  Power,
  Save,
  Lock,
  X,
  Wand2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { PermissionDef, Permission, Role, ROLE_LABELS, RolePermissions } from '../../types/permissions';

interface UserRow {
  id: string;
  username: string;
  name: string;
  role: Role;
  active: boolean;
  created_at: string | null;
  last_login_at: string | null;
}

interface UsersTabProps {
  currentUserId: string;
  /** Dipanggil setelah hak akses peran disimpan (menu pengguna lain ikut berubah saat sinkron berikutnya). */
  onPermissionsChanged: () => void;
}

const ROLE_ORDER: Role[] = ['admin', 'analis', 'viewer'];
const MIN_PASSWORD = 8;

const api = async (url: string, init?: RequestInit) => {
  const res = await fetch(url, {
    ...init,
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
  return json;
};

const generatePassword = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const buf = new Uint32Array(12);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => chars[n % chars.length]).join('');
};

const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : 'Belum pernah';

const inputCls =
  'w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-sm placeholder-navy-500 focus:outline-none focus:border-gold-500';

type Dialog =
  | { type: 'create' }
  | { type: 'edit'; user: UserRow }
  | { type: 'reset'; user: UserRow }
  | null;

export const UsersTab: React.FC<UsersTabProps> = ({ currentUserId, onPermissionsChanged }) => {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);

  const [permDefs, setPermDefs] = useState<PermissionDef[]>([]);
  const [matrix, setMatrix] = useState<RolePermissions | null>(null);
  const [savedMatrix, setSavedMatrix] = useState<RolePermissions | null>(null);
  const [rolesMeta, setRolesMeta] = useState<{ updated_at: string | null; updated_by: string | null }>({
    updated_at: null,
    updated_by: null
  });
  const [savingRoles, setSavingRoles] = useState(false);

  const loadUsers = async () => {
    try {
      const j = await api('/api/users');
      setUsers(j.users);
      setLoadError('');
    } catch (e: any) {
      setLoadError(e.message);
    }
  };
  const loadRoles = async () => {
    try {
      const j = await api('/api/roles');
      setPermDefs(j.permissions);
      setMatrix(j.roles);
      setSavedMatrix(j.roles);
      setRolesMeta({ updated_at: j.updated_at, updated_by: j.updated_by });
    } catch (e: any) {
      setLoadError(e.message);
    }
  };

  useEffect(() => {
    loadUsers();
    loadRoles();
  }, []);

  const flash = (ok: boolean, text: string) => {
    setNotice({ ok, text });
    setTimeout(() => setNotice(null), 5000);
  };

  const toggleActive = async (u: UserRow) => {
    const verb = u.active ? 'Nonaktifkan' : 'Aktifkan';
    if (!window.confirm(`${verb} akun ${u.name} (@${u.username})?${u.active ? ' Sesi login pengguna ini langsung berakhir.' : ''}`)) return;
    try {
      await api(`/api/users/${u.id}`, { method: 'PATCH', body: JSON.stringify({ active: !u.active }) });
      flash(true, `Akun @${u.username} ${u.active ? 'dinonaktifkan' : 'diaktifkan'}.`);
      loadUsers();
    } catch (e: any) {
      flash(false, e.message);
    }
  };

  const dirty = useMemo(() => JSON.stringify(matrix) !== JSON.stringify(savedMatrix), [matrix, savedMatrix]);

  const togglePerm = (role: 'analis' | 'viewer', perm: Permission) => {
    setMatrix((m) => {
      if (!m) return m;
      const has = m[role].includes(perm);
      return { ...m, [role]: has ? m[role].filter((p) => p !== perm) : [...m[role], perm] };
    });
  };

  const saveRoles = async () => {
    if (!matrix) return;
    setSavingRoles(true);
    try {
      const j = await api('/api/roles', { method: 'PUT', body: JSON.stringify({ roles: matrix }) });
      setMatrix(j.roles);
      setSavedMatrix(j.roles);
      setRolesMeta({ updated_at: j.updated_at, updated_by: j.updated_by });
      flash(true, 'Hak akses peran disimpan. Berlaku langsung untuk semua pengguna.');
      onPermissionsChanged();
    } catch (e: any) {
      flash(false, e.message);
    } finally {
      setSavingRoles(false);
    }
  };

  const countByRole = (r: Role) => users.filter((u) => u.role === r && u.active).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Judul */}
      <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-300">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-cloud">Pengguna & Hak Akses</h2>
            <p className="text-xs text-navy-300">Kelola akun pengguna dan menu yang boleh diakses setiap peran.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDialog({ type: 'create' })}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 shadow-md shadow-gold-500/20"
        >
          <UserPlus className="w-4 h-4" />
          Tambah Pengguna
        </button>
      </div>

      {notice && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            notice.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {notice.ok ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {notice.text}
        </div>
      )}
      {loadError && (
        <div className="p-3 rounded-xl border bg-rose-500/10 border-rose-500/30 text-xs text-rose-300">{loadError}</div>
      )}

      {/* Daftar pengguna */}
      <section className="glass-card rounded-2xl border border-cloud/10 shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-cloud/10 flex items-center justify-between">
          <h3 className="font-display font-semibold text-sm text-cloud">Akun Pengguna</h3>
          <span className="text-[11px] text-navy-300">
            {users.filter((u) => u.active).length} aktif dari {users.length}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-900/80 text-navy-300 uppercase tracking-wider text-[10px] font-semibold">
              <tr>
                <th className="px-5 py-3">Nama</th>
                <th className="px-4 py-3">Peran</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Login terakhir</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cloud/5">
              {users.map((u) => {
                const self = u.id === currentUserId;
                return (
                  <tr key={u.id} className={`hover:bg-cloud/5 ${u.active ? '' : 'opacity-60'}`}>
                    <td className="px-5 py-3">
                      <div className="font-semibold text-cloud">
                        {u.name}
                        {self && <span className="ml-1.5 text-[10px] font-medium text-gold-300">(Anda)</span>}
                      </div>
                      <div className="text-navy-400 font-mono">@{u.username}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                          u.role === 'admin'
                            ? 'bg-gold-500/20 text-gold-200'
                            : u.role === 'analis'
                            ? 'bg-cloud/10 text-cloud'
                            : 'bg-navy-600/40 text-navy-200'
                        }`}
                      >
                        {ROLE_LABELS[u.role]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.active ? (
                        <span className="text-emerald-300 font-medium">Aktif</span>
                      ) : (
                        <span className="text-navy-400 font-medium">Nonaktif</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-navy-300">{fmt(u.last_login_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <IconBtn title="Ubah" onClick={() => setDialog({ type: 'edit', user: u })}>
                          <Pencil className="w-3.5 h-3.5" />
                        </IconBtn>
                        <IconBtn title="Reset password" onClick={() => setDialog({ type: 'reset', user: u })}>
                          <KeyRound className="w-3.5 h-3.5" />
                        </IconBtn>
                        <IconBtn
                          title={self ? 'Tidak bisa menonaktifkan akun sendiri' : u.active ? 'Nonaktifkan' : 'Aktifkan'}
                          onClick={() => toggleActive(u)}
                          disabled={self}
                          danger={u.active}
                        >
                          <Power className="w-3.5 h-3.5" />
                        </IconBtn>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!users.length && !loadError && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-navy-300">
                    Memuat…
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Matriks hak akses */}
      <section className="glass-card rounded-2xl border border-cloud/10 shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-cloud/10 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1">
            <h3 className="font-display font-semibold text-sm text-cloud">Hak Akses per Peran</h3>
            <p className="text-[11px] text-navy-300 mt-0.5">
              Dashboard selalu bisa dilihat semua pengguna. Administrator QC selalu memiliki semua hak.
              {rolesMeta.updated_at && ` Terakhir diubah ${fmt(rolesMeta.updated_at)} oleh @${rolesMeta.updated_by}.`}
            </p>
          </div>
          <div className="flex gap-2">
            {dirty && (
              <button
                type="button"
                onClick={() => setMatrix(savedMatrix)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-navy-200 hover:text-cloud bg-cloud/5 hover:bg-cloud/10 border border-cloud/10"
              >
                Batalkan
              </button>
            )}
            <button
              type="button"
              onClick={saveRoles}
              disabled={!dirty || savingRoles}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-40 disabled:hover:bg-gold-500"
            >
              <Save className="w-4 h-4" />
              {savingRoles ? 'Menyimpan…' : 'Simpan Hak Akses'}
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-navy-900/80 text-navy-300 text-[10px] uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-5 py-3 text-left">Hak akses</th>
                {ROLE_ORDER.map((r) => (
                  <th key={r} className="px-4 py-3 text-center whitespace-nowrap">
                    {ROLE_LABELS[r].replace(' (Hanya Lihat)', '')}
                    <div className="normal-case tracking-normal font-normal text-navy-400">{countByRole(r)} pengguna</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cloud/5">
              {matrix &&
                permDefs.map((p) => (
                  <tr key={p.key} className="hover:bg-cloud/5">
                    <td className="px-5 py-3">
                      <div className="font-semibold text-cloud">{p.label}</div>
                      <div className="text-[11px] text-navy-400">{p.description}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Lock className="w-4 h-4 mx-auto text-gold-400" aria-label="Selalu diizinkan" />
                    </td>
                    {(['analis', 'viewer'] as const).map((r) => (
                      <td key={r} className="px-4 py-3 text-center">
                        {p.adminOnly ? (
                          <span className="text-[10px] text-navy-500" title="Hanya Administrator QC">
                            —
                          </span>
                        ) : (
                          <input
                            type="checkbox"
                            checked={matrix[r].includes(p.key)}
                            onChange={() => togglePerm(r, p.key)}
                            className="w-4 h-4 accent-gold-500 cursor-pointer"
                            aria-label={`${p.label} untuk ${ROLE_LABELS[r]}`}
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {dialog?.type === 'create' && (
        <UserDialog
          title="Tambah Pengguna"
          onClose={() => setDialog(null)}
          onSubmit={async (v) => {
            await api('/api/users', { method: 'POST', body: JSON.stringify(v) });
            flash(true, `Akun @${v.username} dibuat.`);
            loadUsers();
          }}
          mode="create"
        />
      )}
      {dialog?.type === 'edit' && (
        <UserDialog
          title={`Ubah ${dialog.user.name}`}
          initial={dialog.user}
          self={dialog.user.id === currentUserId}
          onClose={() => setDialog(null)}
          onSubmit={async (v) => {
            await api(`/api/users/${dialog.user.id}`, {
              method: 'PATCH',
              body: JSON.stringify({ name: v.name, role: v.role })
            });
            flash(true, `Akun @${dialog.user.username} diperbarui.`);
            loadUsers();
          }}
          mode="edit"
        />
      )}
      {dialog?.type === 'reset' && (
        <ResetDialog
          user={dialog.user}
          onClose={() => setDialog(null)}
          onSubmit={async (password) => {
            await api(`/api/users/${dialog.user.id}/reset-password`, { method: 'POST', body: JSON.stringify({ password }) });
            flash(true, `Password @${dialog.user.username} direset. Sesi login lamanya berakhir.`);
          }}
        />
      )}
    </div>
  );
};

const IconBtn: React.FC<{
  title: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}> = ({ title, onClick, disabled, danger, children }) => (
  <button
    type="button"
    title={title}
    aria-label={title}
    onClick={onClick}
    disabled={disabled}
    className={`p-2 rounded-lg text-navy-300 transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
      danger ? 'hover:text-rose-300 hover:bg-rose-500/10' : 'hover:text-cloud hover:bg-cloud/10'
    }`}
  >
    {children}
  </button>
);

export const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-md rounded-2xl bg-navy-800 border border-cloud/10 shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-cloud/10">
          <h3 className="font-display font-semibold text-cloud">{title}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-navy-300 hover:text-cloud hover:bg-cloud/10" aria-label="Tutup">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const PasswordField: React.FC<{ value: string; onChange: (v: string) => void; label: string; generate?: boolean; autoComplete?: string }> = ({
  value,
  onChange,
  label,
  generate,
  autoComplete = 'new-password'
}) => (
  <label className="block">
    <span className="block text-[11px] font-medium text-navy-300 mb-1">{label}</span>
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} font-mono`}
        autoComplete={autoComplete}
        spellCheck={false}
      />
      {generate && (
        <button
          type="button"
          onClick={() => onChange(generatePassword())}
          title="Buat password acak"
          className="shrink-0 px-3 rounded-xl text-navy-200 hover:text-cloud bg-cloud/5 hover:bg-cloud/10 border border-cloud/10"
        >
          <Wand2 className="w-4 h-4" />
        </button>
      )}
    </div>
    <span className="block text-[10px] text-navy-400 mt-1">Minimal {MIN_PASSWORD} karakter.</span>
  </label>
);

const ErrorText: React.FC<{ text: string }> = ({ text }) =>
  text ? (
    <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex gap-2">
      <AlertCircle className="w-4 h-4 shrink-0" />
      {text}
    </div>
  ) : null;

const UserDialog: React.FC<{
  title: string;
  mode: 'create' | 'edit';
  initial?: UserRow;
  self?: boolean;
  onClose: () => void;
  onSubmit: (v: { username: string; name: string; role: Role; password: string }) => Promise<void>;
}> = ({ title, mode, initial, self, onClose, onSubmit }) => {
  const [username, setUsername] = useState(initial?.username || '');
  const [name, setName] = useState(initial?.name || '');
  const [role, setRole] = useState<Role>(initial?.role || 'analis');
  const [password, setPassword] = useState(mode === 'create' ? generatePassword() : '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSubmit({ username: username.trim().toLowerCase(), name: name.trim(), role, password });
      if (mode === 'create') setCreated(true);
      else onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (created) {
    return (
      <Modal title={title} onClose={onClose}>
        <div className="space-y-4">
          <p className="text-sm text-cloud">
            Akun <span className="font-mono">@{username.trim().toLowerCase()}</span> dibuat. Password awal:
          </p>
          <div className="p-3 rounded-xl bg-navy-900 border border-gold-500/40 font-mono text-gold-200 text-center select-all">{password}</div>
          <p className="text-[11px] text-navy-300">
            Salin dan berikan langsung kepada pengguna; minta mereka menggantinya lewat menu Ganti Password. Password ini tidak akan ditampilkan lagi.
          </p>
          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950">
              Selesai
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="block text-[11px] font-medium text-navy-300 mb-1">Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={mode === 'edit'}
            placeholder="mis. budi.santoso"
            className={`${inputCls} font-mono disabled:opacity-60`}
            autoComplete="off"
            required
          />
          {mode === 'create' && <span className="block text-[10px] text-navy-400 mt-1">Huruf kecil, angka, titik, minus, garis bawah (3–64).</span>}
        </label>
        <label className="block">
          <span className="block text-[11px] font-medium text-navy-300 mb-1">Nama lengkap</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} required maxLength={120} />
        </label>
        <label className="block">
          <span className="block text-[11px] font-medium text-navy-300 mb-1">Peran</span>
          <select value={role} onChange={(e) => setRole(e.target.value as Role)} disabled={self} className={`${inputCls} disabled:opacity-60`}>
            {ROLE_ORDER.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r]}
              </option>
            ))}
          </select>
          {self && <span className="block text-[10px] text-navy-400 mt-1">Peran akun Anda sendiri tidak dapat diubah.</span>}
        </label>
        {mode === 'create' && <PasswordField label="Password awal" value={password} onChange={setPassword} generate />}
        <ErrorText text={error} />
        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold text-navy-200 hover:text-cloud hover:bg-cloud/10">
            Batal
          </button>
          <button type="submit" disabled={busy} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-50">
            {busy ? 'Menyimpan…' : 'Simpan'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

const ResetDialog: React.FC<{ user: UserRow; onClose: () => void; onSubmit: (password: string) => Promise<void> }> = ({
  user,
  onClose,
  onSubmit
}) => {
  const [password, setPassword] = useState(generatePassword());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSubmit(password);
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title={`Reset Password @${user.username}`} onClose={onClose}>
      {done ? (
        <div className="space-y-4">
          <p className="text-sm text-cloud">Password baru untuk {user.name}:</p>
          <div className="p-3 rounded-xl bg-navy-900 border border-gold-500/40 font-mono text-gold-200 text-center select-all">{password}</div>
          <p className="text-[11px] text-navy-300">Salin dan berikan langsung kepada pengguna. Password ini tidak akan ditampilkan lagi.</p>
          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950">
              Selesai
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <PasswordField label="Password baru" value={password} onChange={setPassword} generate />
          <ErrorText text={error} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold text-navy-200 hover:text-cloud hover:bg-cloud/10">
              Batal
            </button>
            <button type="submit" disabled={busy} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-50">
              {busy ? 'Menyimpan…' : 'Reset Password'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
