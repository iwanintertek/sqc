// Pembacaan input bersama (dipakai front-end dan server).

/** Angka dengan titik atau koma desimal ("12,5" / "12.5"); null jika kosong/tidak valid. */
export function parseValue(raw: unknown): number | null {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
  const s = String(raw ?? '').trim().replace(/\s+/g, '').replace(/,/g, '.');
  if (!s || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** ID stiker QC dari nomor urut database: 12 → "SQC-00012". */
export const formatItemCode = (id: number | string) => `SQC-${String(id).padStart(5, '0')}`;

/**
 * Nomor urut dari teks hasil scan/ketik: "SQC-00012", "sqc00012", atau "12".
 * Pemisah boleh karakter apa saja karena sebagian scanner USB mengubah "-" sesuai tata letak keyboard.
 */
export function parseItemCode(raw: unknown): number | null {
  const s = String(raw ?? '').trim();
  const m = s.match(/^SQC[^A-Za-z0-9]?(\d{1,9})$/i) || s.match(/^(\d{1,9})$/);
  const n = m ? Number(m[1]) : 0;
  return n > 0 ? n : null;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Tanggal hari ini menurut jam perangkat (bukan UTC, yang masih "kemarin" pada pagi hari WITA). */
export function localToday(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Tambah hari pada tanggal 'YYYY-MM-DD'. */
export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Selisih hari b - a untuk tanggal 'YYYY-MM-DD'. */
export const diffDays = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
