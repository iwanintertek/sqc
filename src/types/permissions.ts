// Hak akses per peran. Dipakai bersama oleh server (penegakan) dan front-end (menu & tombol).
export type Role = 'admin' | 'analis' | 'viewer';

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Administrator QC',
  analis: 'Analis QC',
  viewer: 'Peninjau (Hanya Lihat)'
};

export type Permission =
  | 'charts.view'
  | 'audit.view'
  | 'notifications.view'
  | 'results.create'
  | 'results.delete'
  | 'reports.export'
  | 'samples.manage'
  | 'signatories.manage'
  | 'data.manage'
  | 'users.manage';

export interface PermissionDef {
  key: Permission;
  label: string;
  description: string;
  /** Hanya Administrator QC; tidak bisa diberikan ke peran lain (mencegah eskalasi hak). */
  adminOnly?: boolean;
}

export const PERMISSIONS: PermissionDef[] = [
  { key: 'charts.view', label: 'Bagan & Statistik', description: 'Melihat grafik Levey-Jennings dan statistik parameter.' },
  { key: 'audit.view', label: 'Audit Data Mentah', description: 'Melihat tabel riwayat seluruh hasil QC.' },
  { key: 'notifications.view', label: 'Notifikasi', description: 'Menerima notifikasi pelanggaran Westgard, pengingat jadwal, dan uji terlambat.' },
  { key: 'results.create', label: 'Input Hasil QC', description: 'Menyimpan hasil QC baru ke database.' },
  { key: 'results.delete', label: 'Hapus Hasil QC', description: 'Menghapus hasil QC yang salah dari Log Audit.' },
  { key: 'reports.export', label: 'Unduh Laporan', description: 'Membuat Formulir PDF, mengunduh CSV, dan mengunduh kalender uji (PDF/Excel).' },
  { key: 'samples.manage', label: 'Registrasi Sampel QC', description: 'Mendaftarkan sampel/parameter baru, menetapkan batas kendali awal, dan mencetak stiker ID.' },
  { key: 'signatories.manage', label: 'Pengesahan & TTD', description: 'Mengelola referensi nama, jabatan, dan tanda tangan pada formulir PDF.' },
  { key: 'data.manage', label: 'Impor & Cadangan Data', description: 'Impor CSV massal serta membuat/mengunduh cadangan database.' },
  { key: 'users.manage', label: 'Pengguna & Hak Akses', description: 'Mengelola akun pengguna dan hak akses peran.', adminOnly: true }
];

export const ALL_PERMISSIONS: Permission[] = PERMISSIONS.map((p) => p.key);

export type RolePermissions = Record<Exclude<Role, 'admin'>, Permission[]>;

export const DEFAULT_ROLE_PERMISSIONS: RolePermissions = {
  analis: ['charts.view', 'audit.view', 'notifications.view', 'results.create', 'reports.export'],
  viewer: ['charts.view', 'audit.view', 'notifications.view', 'reports.export']
};

export const isPermission = (p: unknown): p is Permission => ALL_PERMISSIONS.includes(p as Permission);

/** Daftar hak akses efektif untuk satu peran. Admin selalu punya semua hak. */
export function resolvePermissions(role: Role, matrix: RolePermissions): Permission[] {
  if (role === 'admin') return [...ALL_PERMISSIONS];
  const adminOnly = new Set(PERMISSIONS.filter((p) => p.adminOnly).map((p) => p.key));
  return (matrix[role] || DEFAULT_ROLE_PERMISSIONS[role]).filter((p) => isPermission(p) && !adminOnly.has(p));
}
