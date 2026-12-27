// Data QC di PostgreSQL: baca dataset, tambah/hapus hasil, impor CSV (diarsipkan ke RustFS), dan cadangan ke RustFS.
import zlib from 'node:zlib';
import { promisify } from 'node:util';
import { ensureItemCodes, pool, withTransaction } from './db';
import { storageEnabled, putObject, listObjects, deleteObject, ensureBucket } from './storage';
import { parseCSVToRows } from '../src/utils/csvParser';
import { formatItemCode, parseItemCode, parseValue } from '../src/utils/parse';
import { BASELINE_MAX, baselineProblem } from '../src/utils/statistics';
import { paramKey, type SQCDataset } from '../src/utils/sqcAnalysis';
import type { AnalysisItem, BaselineLimit, ItemCode, QCDataPoint, RegisteredItem } from '../src/types/sqc';

const gzip = promisify(zlib.gzip);

export interface LoadedDataset {
  dataset: SQCDataset;
  source: 'database';
  /** Identitas sumber data; jika berubah, jurnal notifikasi di-seed ulang tanpa notifikasi. */
  sourceId: string;
  fetchedAt: string;
}

const CACHE_MS = 5 * 60 * 1000;
const round = (n: number, d: number) => Number(n.toFixed(d));

// ---------- Validasi bersama ----------
const ISO_DATE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
const MDY_DATE = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s.*)?$/;

/** 'YYYY-MM-DD' atau 'M/D/YYYY' (format ekspor Google Sheets) → 'YYYY-MM-DD'; null jika tidak valid. */
export function normalizeDate(raw: unknown): string | null {
  const s = String(raw ?? '').trim();
  let y: number, m: number, d: number;
  let r = s.match(ISO_DATE);
  if (r) [y, m, d] = [Number(r[1]), Number(r[2]), Number(r[3])];
  else if ((r = s.match(MDY_DATE))) [m, d, y] = [Number(r[1]), Number(r[2]), Number(r[3])];
  else return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  if (y < 1990 || y > 2100) return null;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

const text = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

// ---------- Dataset ----------
async function loadFromDb(): Promise<SQCDataset> {
  const [items, limits, results, codes] = await Promise.all([
    pool.query(`SELECT department, sample, parameter, frequency, units, test_method, equipment_id FROM analysis_items ORDER BY department, sample, parameter`),
    pool.query(`
      SELECT department, sample, parameter, avg(value) AS mean, coalesce(stddev_samp(value), 0) AS sd, count(*)::int AS n,
             max(test_date) AS last_date
      FROM baseline_results GROUP BY department, sample, parameter ORDER BY department, sample, parameter`),
    pool.query(`
      SELECT id, department, sample, parameter, test_date, value, analyst, notes
      FROM qc_results ORDER BY department, sample, parameter, test_date, id`),
    pool.query('SELECT id, department, sample, parameter FROM qc_codes ORDER BY id')
  ]);

  const analysisList: AnalysisItem[] = items.rows.map((r) => ({
    department: r.department,
    sample: r.sample,
    parameter: r.parameter,
    frequency: r.frequency,
    units: r.units,
    testMethod: r.test_method,
    equipmentId: r.equipment_id
  }));

  const baselineLimits: BaselineLimit[] = limits.rows.map((r) => {
    const mean = Number(r.mean);
    const sd = Number(r.sd);
    return {
      department: r.department,
      sample: r.sample,
      parameter: r.parameter,
      mean: round(mean, 4),
      sd: round(sd, 4),
      cv: mean !== 0 ? round((sd / Math.abs(mean)) * 100, 2) : 0,
      count: r.n,
      lastDate: r.last_date
    };
  });

  // Nomor run berurutan per parameter (kronologis).
  const runs = new Map<string, number>();
  const dailyPoints: QCDataPoint[] = results.rows.map((r) => {
    const key = `${r.department}__${r.sample}__${r.parameter}`;
    const run = (runs.get(key) || 0) + 1;
    runs.set(key, run);
    return {
      id: `r-${r.id}`,
      runNumber: run,
      date: r.test_date,
      department: r.department,
      sample: r.sample,
      parameter: r.parameter,
      value: Number(r.value),
      analyst: r.analyst,
      notes: r.notes
    };
  });

  // Hanya ID yang parameternya masih ada (ID lama tetap tersimpan, siap dipakai lagi bila parameternya diimpor ulang).
  const known = new Set([...analysisList, ...baselineLimits, ...dailyPoints].map((x) => paramKey(x.department, x.sample, x.parameter)));
  const itemCodes: ItemCode[] = codes.rows
    .filter((r) => known.has(paramKey(r.department, r.sample, r.parameter)))
    .map((r) => ({ code: formatItemCode(r.id), department: r.department, sample: r.sample, parameter: r.parameter }));

  return { baselineLimits, dailyPoints, analysisList, itemCodes };
}

// ---------- Impor CSV ----------
export type ImportKind = 'analysis' | 'baseline' | 'daily';
export const IMPORT_KINDS: ImportKind[] = ['analysis', 'baseline', 'daily'];

const norm = (h: string) => h.toLowerCase().replace(/[^a-z0-9]/g, '');
/** Cocokkan header persis (setelah dinormalisasi), agar mis. "Tested by" tidak tertangkap sebagai "sd". */
function col(headers: string[], names: string[]): number {
  const n = headers.map(norm);
  for (const name of names) {
    const i = n.indexOf(norm(name));
    if (i !== -1) return i;
  }
  return -1;
}

const COLS = {
  department: ['departemen', 'department', 'dept'],
  sample: ['sample', 'sampel'],
  parameter: ['parameter', 'analit', 'analyte'],
  date: ['date', 'tanggal', 'tgl'],
  value: ['result', 'hasil', 'value', 'nilai'],
  analyst: ['tested by', 'analis', 'analyst', 'diuji oleh', 'operator'],
  notes: ['notes', 'catatan', 'keterangan'],
  frequency: ['frequency', 'frekuensi'],
  testMethod: ['test name & number', 'test name', 'metode'],
  equipmentId: ['equipment id', 'alat'],
  property: ['property'],
  units: ['units', 'unit', 'satuan'],
  implementationDate: ['implementation date'],
  qcSampleId: ['qc sample id']
};

export interface ImportReport {
  kind: ImportKind;
  mode: 'replace' | 'append';
  total_rows: number;
  imported: number;
  skipped: number;
  skipped_rows: { row: number; reason: string }[];
  duplicate_rows: number;
  archive_key: string | null;
}

interface ParsedResult {
  department: string;
  sample: string;
  parameter: string;
  test_date: string;
  value: number;
  analyst: string;
  notes: string;
}
interface ParsedItem {
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  test_method: string;
  equipment_id: string;
  property: string;
  units: string;
  implementation_date: string | null;
  qc_sample_id: string;
}

function parseImport(kind: ImportKind, csv: string) {
  const rows = parseCSVToRows(csv);
  if (rows.length < 2) throw Object.assign(new Error('File CSV kosong atau hanya berisi header.'), { status: 400 });
  const h = rows[0];
  const idx = Object.fromEntries(Object.entries(COLS).map(([k, names]) => [k, col(h, names)])) as Record<keyof typeof COLS, number>;
  const required: (keyof typeof COLS)[] = ['department', 'sample', 'parameter'];
  if (kind !== 'analysis') required.push('date', 'value');
  const missing = required.filter((k) => idx[k] === -1);
  if (missing.length) {
    throw Object.assign(new Error(`Kolom wajib tidak ditemukan di header CSV: ${missing.join(', ')}.`), { status: 400 });
  }
  const get = (r: string[], k: keyof typeof COLS, max = 200) => (idx[k] === -1 ? '' : text(r[idx[k]], max));

  const skipped: { row: number; reason: string }[] = [];
  const results: ParsedResult[] = [];
  const items: ParsedItem[] = [];
  let duplicates = 0;
  const seen = new Set<string>();

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const rowNo = i + 1;
    const department = get(r, 'department', 120);
    const sample = get(r, 'sample', 200);
    const parameter = get(r, 'parameter', 200);
    if (!department || !sample || !parameter) {
      skipped.push({ row: rowNo, reason: 'Departemen/Sample/Parameter kosong' });
      continue;
    }
    if (kind === 'analysis') {
      const impl = get(r, 'implementationDate', 40);
      items.push({
        department,
        sample,
        parameter,
        frequency: get(r, 'frequency', 40) || 'Monthly',
        test_method: get(r, 'testMethod'),
        equipment_id: get(r, 'equipmentId'),
        property: get(r, 'property'),
        units: get(r, 'units', 40),
        implementation_date: impl ? normalizeDate(impl) : null,
        qc_sample_id: get(r, 'qcSampleId', 80)
      });
      const k = `${department}\u0000${sample}\u0000${parameter}`;
      if (seen.has(k)) duplicates++;
      seen.add(k);
      continue;
    }
    const dateRaw = get(r, 'date', 40);
    const test_date = normalizeDate(dateRaw);
    if (!test_date) {
      skipped.push({ row: rowNo, reason: `Tanggal tidak valid: "${dateRaw}"` });
      continue;
    }
    const valueRaw = get(r, 'value', 60);
    const value = parseValue(valueRaw);
    if (value === null) {
      skipped.push({ row: rowNo, reason: valueRaw ? `Hasil bukan angka: "${valueRaw}"` : 'Hasil kosong' });
      continue;
    }
    const rec = { department, sample, parameter, test_date, value, analyst: get(r, 'analyst', 120), notes: get(r, 'notes', 1000) };
    const sig = JSON.stringify(rec);
    if (seen.has(sig)) duplicates++;
    seen.add(sig);
    results.push(rec);
  }
  return { totalRows: rows.length - 1, results, items, skipped, duplicates };
}

// ---------- Layanan ----------
type UpdateResult = { ok: true; before: ItemCode; after: ItemCode } | { ok: false; status: number; error: string };
type RegisterResult = { ok: true; item: ItemCode } | { ok: false; status: number; error: string };

export function createDataService() {
  let cache: { value: LoadedDataset; at: number } | null = null;
  let inflight: Promise<LoadedDataset> | null = null;
  let lastError: string | null = null;

  async function loadFresh(): Promise<LoadedDataset> {
    const dataset = await loadFromDb();
    return { dataset, source: 'database', sourceId: 'database', fetchedAt: new Date().toISOString() };
  }

  /** Dataset dengan cache 5 menit (dikosongkan setiap ada perubahan). Bila database gagal, cache lama dipakai (stale=true). */
  async function getDataset(opts: { force?: boolean } = {}): Promise<LoadedDataset & { stale: boolean }> {
    if (!opts.force && cache && Date.now() - cache.at < CACHE_MS) return { ...cache.value, stale: false };
    if (!inflight) {
      inflight = loadFresh().finally(() => {
        inflight = null;
      });
    }
    try {
      const value = await inflight;
      cache = { value, at: Date.now() };
      lastError = null;
      return { ...value, stale: false };
    } catch (e: any) {
      lastError = e?.message || String(e);
      console.warn('[SQC Data] Gagal membaca database:', lastError);
      if (cache) return { ...cache.value, stale: true };
      throw e;
    }
  }

  // Versi data: berubah setiap kali data QC diubah lewat aplikasi; browser memuat ulang dataset bila versinya berbeda.
  const bootId = Date.now().toString(36);
  let changes = 0;
  const invalidate = () => {
    cache = null;
    changes++;
  };
  const version = () => `${bootId}.${changes}`;

  /** Nama analis selalu diambil dari akun yang login, bukan dari isian browser. */
  async function addResult(input: any, user: { username: string; name: string }): Promise<{ ok: true; point: QCDataPoint } | { ok: false; error: string }> {
    const department = text(input?.department, 120);
    const sample = text(input?.sample, 200);
    const parameter = text(input?.parameter, 200);
    const test_date = normalizeDate(input?.date);
    const value = parseValue(input?.value);
    const analyst = text(user.name || user.username, 120);
    const notes = text(input?.notes, 1000);
    if (!department || !sample || !parameter) return { ok: false, error: 'Departemen, sample, dan parameter wajib diisi.' };
    if (!test_date) return { ok: false, error: 'Tanggal tidak valid (format YYYY-MM-DD).' };
    if (value === null) return { ok: false, error: 'Hasil pengukuran harus berupa angka.' };
    const known = await pool.query(
      `SELECT 1 FROM analysis_items WHERE department=$1 AND sample=$2 AND parameter=$3
       UNION ALL SELECT 1 FROM baseline_results WHERE department=$1 AND sample=$2 AND parameter=$3
       UNION ALL SELECT 1 FROM qc_results WHERE department=$1 AND sample=$2 AND parameter=$3 LIMIT 1`,
      [department, sample, parameter]
    );
    if (!known.rowCount) return { ok: false, error: 'Parameter tidak terdaftar.' };
    const { rows } = await pool.query(
      `INSERT INTO qc_results (department, sample, parameter, test_date, value, analyst, notes, source, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'app',$8) RETURNING id`,
      [department, sample, parameter, test_date, value, analyst, notes, user.username]
    );
    invalidate();
    return {
      ok: true,
      point: { id: `r-${rows[0].id}`, runNumber: 0, date: test_date, department, sample, parameter, value, analyst, notes }
    };
  }

  async function deleteResult(pointId: string): Promise<boolean> {
    const m = String(pointId).match(/^r-(\d+)$/);
    if (!m) return false;
    const r = await pool.query('DELETE FROM qc_results WHERE id = $1', [m[1]]);
    invalidate();
    return (r.rowCount || 0) > 0;
  }

  async function importCsv(kind: ImportKind, mode: 'replace' | 'append', csv: string, username: string): Promise<ImportReport> {
    const parsed = parseImport(kind, csv);
    if (kind === 'analysis' ? !parsed.items.length : !parsed.results.length) {
      throw Object.assign(new Error('Tidak ada baris valid untuk diimpor.'), { status: 400 });
    }

    // Arsipkan file asli ke RustFS dulu, supaya setiap perubahan massal punya salinan sumbernya.
    let archiveKey: string | null = null;
    if (storageEnabled) {
      const ts = new Date().toISOString().replace(/[:.]/g, '-');
      archiveKey = `imports/${kind}/${ts}-${username}.csv`;
      await putObject(archiveKey, csv, 'text/csv; charset=utf-8');
    }

    const source = `import:${archiveKey || new Date().toISOString()}`;
    await withTransaction(async (c) => {
      if (kind === 'analysis') {
        if (mode === 'replace') await c.query('DELETE FROM analysis_items');
        for (const it of parsed.items) {
          await c.query(
            `INSERT INTO analysis_items (department, sample, parameter, frequency, test_method, equipment_id, property, units, implementation_date, qc_sample_id)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
             ON CONFLICT (department, sample, parameter) DO UPDATE SET
               frequency=EXCLUDED.frequency, test_method=EXCLUDED.test_method, equipment_id=EXCLUDED.equipment_id,
               property=EXCLUDED.property, units=EXCLUDED.units, implementation_date=EXCLUDED.implementation_date,
               qc_sample_id=EXCLUDED.qc_sample_id`,
            [it.department, it.sample, it.parameter, it.frequency, it.test_method, it.equipment_id, it.property, it.units, it.implementation_date, it.qc_sample_id]
          );
        }
        await ensureItemCodes(c);
        return;
      }
      const table = kind === 'baseline' ? 'baseline_results' : 'qc_results';
      if (mode === 'replace') await c.query(`DELETE FROM ${table}`);
      // Sisipkan per 500 baris.
      for (let i = 0; i < parsed.results.length; i += 500) {
        const chunk = parsed.results.slice(i, i + 500);
        const params: unknown[] = [];
        const values = chunk.map((r, j) => {
          params.push(r.department, r.sample, r.parameter, r.test_date, r.value, r.analyst, r.notes, source, username);
          const b = j * 9;
          return `($${b + 1},$${b + 2},$${b + 3},$${b + 4},$${b + 5},$${b + 6},$${b + 7},$${b + 8},$${b + 9})`;
        });
        await c.query(
          `INSERT INTO ${table} (department, sample, parameter, test_date, value, analyst, notes, source, created_by) VALUES ${values.join(',')}`,
          params
        );
      }
      await ensureItemCodes(c);
    });
    invalidate();

    return {
      kind,
      mode,
      total_rows: parsed.totalRows,
      // Daftar parameter: baris dengan kunci sama digabung (yang terakhir menang).
      imported: kind === 'analysis' ? parsed.items.length - parsed.duplicates : parsed.results.length,
      skipped: parsed.skipped.length,
      skipped_rows: parsed.skipped.slice(0, 100),
      duplicate_rows: parsed.duplicates,
      archive_key: archiveKey
    };
  }

  /**
   * Registrasi parameter QC baru + 3–10 hasil uji penetapan awal (dasar mean/SD). ID stiker dibuat otomatis.
   * Parameter yang sudah terdaftar tetapi belum punya batas awal boleh dilengkapi lewat jalur yang sama.
   */
  async function registerItem(input: any, user: { username: string; name: string }): Promise<RegisterResult> {
    const fail = (status: number, error: string): RegisterResult => ({ ok: false, status, error });
    let department = text(input?.department, 120);
    let sample = text(input?.sample, 200);
    let parameter = text(input?.parameter, 200);
    const frequency = text(input?.frequency, 40);
    if (!department || !sample || !parameter) return fail(400, 'Departemen, sampel, dan parameter wajib diisi.');
    if (!frequency) return fail(400, 'Frekuensi pengujian wajib dipilih.');
    const raw: any[] = Array.isArray(input?.baseline) ? input.baseline.slice(0, BASELINE_MAX + 1) : [];
    const runs: { date: string; value: number }[] = [];
    for (const [i, r] of raw.entries()) {
      const date = normalizeDate(r?.date);
      const value = parseValue(r?.value);
      if (!date) return fail(400, `Tanggal pengujian ke-${i + 1} tidak valid.`);
      if (value === null) return fail(400, `Hasil pengujian ke-${i + 1} harus berupa angka.`);
      runs.push({ date, value });
    }
    const problem = baselineProblem(runs.map((r) => r.value));
    if (problem) return fail(400, problem);

    const result = await withTransaction(async (c): Promise<RegisterResult> => {
      // Satu registrasi pada satu waktu, supaya klik ganda tidak menggandakan data awal.
      await c.query(`SELECT pg_advisory_xact_lock(hashtext('sqc-register'))`);
      // Samakan dengan penulisan yang sudah ada ("petchem" → "Petchem") agar tidak terbentuk departemen/sampel kembar.
      const same = async (column: string, value: string, where: string, params: string[]) => {
        const q = await c.query(`SELECT ${column} AS v FROM qc_codes WHERE lower(${column}) = lower($1) ${where} ORDER BY (${column} = $1) DESC, id LIMIT 1`, [value, ...params]);
        return (q.rows[0]?.v as string) ?? value;
      };
      department = await same('department', department, '', []);
      sample = await same('sample', sample, 'AND department = $2', [department]);
      parameter = await same('parameter', parameter, 'AND department = $2 AND sample = $3', [department, sample]);
      const key = [department, sample, parameter];

      const existing = await c.query('SELECT 1 FROM baseline_results WHERE department=$1 AND sample=$2 AND parameter=$3 LIMIT 1', key);
      if (existing.rowCount) return fail(409, `Parameter "${parameter}" pada sampel "${sample}" sudah terdaftar dan sudah punya batas kendali awal.`);

      await c.query(
        `INSERT INTO analysis_items (department, sample, parameter, frequency, test_method, equipment_id, units, implementation_date)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT (department, sample, parameter) DO UPDATE SET
           frequency = EXCLUDED.frequency,
           test_method = COALESCE(NULLIF(EXCLUDED.test_method, ''), analysis_items.test_method),
           equipment_id = COALESCE(NULLIF(EXCLUDED.equipment_id, ''), analysis_items.equipment_id),
           units = COALESCE(NULLIF(EXCLUDED.units, ''), analysis_items.units)`,
        [...key, frequency, text(input?.testMethod, 200), text(input?.equipmentId, 200), text(input?.units, 40), runs.map((r) => r.date).sort().at(-1)]
      );
      for (const r of runs) {
        await c.query(
          `INSERT INTO baseline_results (department, sample, parameter, test_date, value, analyst, source, created_by)
           VALUES ($1,$2,$3,$4,$5,$6,'registrasi',$7)`,
          [...key, r.date, r.value, text(user.name || user.username, 120), user.username]
        );
      }
      await ensureItemCodes(c);
      const code = await c.query('SELECT id FROM qc_codes WHERE department=$1 AND sample=$2 AND parameter=$3', key);
      return { ok: true, item: { code: formatItemCode(code.rows[0].id), department, sample, parameter } };
    });
    if (result.ok) invalidate();
    return result;
  }

  /** Data lengkap satu ID untuk diedit; null bila ID tidak ada. */
  async function getItem(rawCode: string, db: Pick<typeof pool, 'query'> = pool): Promise<RegisteredItem | null> {
    const id = parseItemCode(rawCode);
    const { rows } = await db.query('SELECT department, sample, parameter FROM qc_codes WHERE id = $1', [id]);
    if (!rows[0]) return null;
    const { department, sample, parameter } = rows[0];
    const key = [department, sample, parameter];
    const match = 'department=$1 AND sample=$2 AND parameter=$3';
    const item = (await db.query(`SELECT frequency, units, test_method, equipment_id FROM analysis_items WHERE ${match}`, key)).rows[0];
    const base = await db.query(`SELECT id, test_date, value FROM baseline_results WHERE ${match} ORDER BY test_date, id`, key);
    const results = await db.query(`SELECT count(*)::int AS n FROM qc_results WHERE ${match}`, key);
    const change = (await db.query('SELECT changed_at, changed_by FROM qc_item_changes WHERE code_id = $1 ORDER BY id DESC LIMIT 1', [id])).rows[0];
    return {
      code: formatItemCode(id!),
      department,
      sample,
      parameter,
      frequency: item?.frequency || 'Monthly',
      units: item?.units || '',
      testMethod: item?.test_method || '',
      equipmentId: item?.equipment_id || '',
      baseline: base.rows.map((r) => ({ id: Number(r.id), date: r.test_date, value: Number(r.value) })),
      resultCount: results.rows[0].n,
      lastChange: change ? { at: new Date(change.changed_at).toISOString(), by: change.changed_by } : null
    };
  }

  /**
   * Ubah data registrasi. ID stiker tetap; bila nama berubah, data awal & hasil QC ikut pindah.
   * `baseline` opsional: tanpa itu batas kendali tidak disentuh.
   */
  async function updateItem(rawCode: string, input: any, user: { username: string; name: string }): Promise<UpdateResult> {
    const fail = (status: number, error: string): UpdateResult => ({ ok: false, status, error });
    let department = text(input?.department, 120);
    let sample = text(input?.sample, 200);
    const parameter = text(input?.parameter, 200);
    const frequency = text(input?.frequency, 40);
    if (!department || !sample || !parameter) return fail(400, 'Departemen, sampel, dan parameter wajib diisi.');
    if (!frequency) return fail(400, 'Frekuensi pengujian wajib dipilih.');

    let runs: { id: number | null; date: string; value: number }[] | null = null;
    if (input?.baseline !== undefined) {
      if (!Array.isArray(input.baseline) || input.baseline.length > 1000) return fail(400, 'Data penetapan awal tidak valid.');
      runs = [];
      for (const [i, r] of (input.baseline as any[]).entries()) {
        const date = normalizeDate(r?.date);
        const value = parseValue(r?.value);
        if (!date) return fail(400, `Tanggal pengujian ke-${i + 1} tidak valid.`);
        if (value === null) return fail(400, `Hasil pengujian ke-${i + 1} harus berupa angka.`);
        runs.push({ id: Number.isInteger(r?.id) ? r.id : null, date, value });
      }
    }

    const result = await withTransaction(async (c): Promise<UpdateResult> => {
      await c.query(`SELECT pg_advisory_xact_lock(hashtext('sqc-register'))`);
      const id = parseItemCode(rawCode);
      const before = await getItem(rawCode, c as unknown as typeof pool);
      if (!before || !id) return fail(404, 'ID QC tidak ditemukan.');

      if (runs) {
        const problem = baselineProblem(runs.map((r) => r.value), Math.max(BASELINE_MAX, before.baseline.length));
        if (problem) return fail(400, problem);
        const own = new Set(before.baseline.map((b) => b.id));
        const ids = runs.filter((r) => r.id !== null).map((r) => r.id!);
        if (ids.some((x) => !own.has(x)) || new Set(ids).size !== ids.length) {
          return fail(409, 'Data penetapan awal sudah berubah di tempat lain. Tutup lalu buka lagi jendela edit.');
        }
      }

      // Ikuti penulisan yang dipakai parameter lain agar tidak terbentuk departemen/sampel kembar.
      const dep = await c.query('SELECT department AS v FROM qc_codes WHERE id <> $1 AND lower(department) = lower($2) ORDER BY (department = $2) DESC, id LIMIT 1', [id, department]);
      department = dep.rows[0]?.v ?? department;
      const sam = await c.query('SELECT sample AS v FROM qc_codes WHERE id <> $1 AND department = $2 AND lower(sample) = lower($3) ORDER BY (sample = $3) DESC, id LIMIT 1', [id, department, sample]);
      sample = sam.rows[0]?.v ?? sample;
      const oldKey = [before.department, before.sample, before.parameter];
      const key = [department, sample, parameter];
      const renamed = key.some((v, i) => v !== oldKey[i]);

      if (renamed) {
        const clash = await c.query('SELECT id FROM qc_codes WHERE id <> $1 AND department = $2 AND sample = $3 AND lower(parameter) = lower($4) LIMIT 1', [id, ...key]);
        if (clash.rowCount) return fail(409, `Nama itu sudah dipakai oleh ${formatItemCode(clash.rows[0].id)}.`);
        for (const table of ['qc_codes', 'analysis_items', 'baseline_results', 'qc_results']) {
          await c.query(`UPDATE ${table} SET department=$1, sample=$2, parameter=$3 WHERE department=$4 AND sample=$5 AND parameter=$6`, [...key, ...oldKey]);
        }
      }

      await c.query(
        `INSERT INTO analysis_items (department, sample, parameter, frequency, units, test_method, equipment_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         ON CONFLICT (department, sample, parameter) DO UPDATE SET
           frequency=EXCLUDED.frequency, units=EXCLUDED.units, test_method=EXCLUDED.test_method, equipment_id=EXCLUDED.equipment_id`,
        [...key, frequency, text(input?.units, 40), text(input?.testMethod, 200), text(input?.equipmentId, 200)]
      );

      if (runs) {
        const old = new Map(before.baseline.map((b) => [b.id, b]));
        const keep = new Set(runs.map((r) => r.id));
        for (const b of before.baseline) if (!keep.has(b.id)) await c.query('DELETE FROM baseline_results WHERE id = $1', [b.id]);
        for (const r of runs) {
          const prev = r.id === null ? undefined : old.get(r.id);
          if (!prev) {
            await c.query(
              `INSERT INTO baseline_results (department, sample, parameter, test_date, value, analyst, source, created_by) VALUES ($1,$2,$3,$4,$5,$6,'edit',$7)`,
              [...key, r.date, r.value, text(user.name || user.username, 120), user.username]
            );
          } else if (prev.date !== r.date || prev.value !== r.value) {
            await c.query('UPDATE baseline_results SET test_date = $2, value = $3 WHERE id = $1', [prev.id, r.date, r.value]);
          }
        }
      }

      const after = (await getItem(rawCode, c as unknown as typeof pool))!;
      const snapshot = ({ lastChange: _l, resultCount: _r, ...rest }: RegisteredItem) => JSON.stringify(rest);
      if (snapshot(before) !== snapshot(after)) {
        await c.query('INSERT INTO qc_item_changes (code_id, changed_by, before, after) VALUES ($1,$2,$3,$4)', [
          id, user.name || user.username, snapshot(before), snapshot(after)
        ]);
        after.lastChange = { at: new Date().toISOString(), by: user.name || user.username };
      }
      return { ok: true, before, after };
    });
    if (result.ok) invalidate();
    return result;
  }

  /** Batalkan registrasi yang salah. Ditolak bila sudah ada hasil QC harian. */
  async function deleteItem(rawCode: string): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
    const id = parseItemCode(rawCode);
    const result = await withTransaction(async (c) => {
      await c.query(`SELECT pg_advisory_xact_lock(hashtext('sqc-register'))`);
      const { rows } = await c.query('SELECT department, sample, parameter FROM qc_codes WHERE id = $1', [id]);
      if (!rows[0]) return { ok: false as const, status: 404, error: 'ID QC tidak ditemukan.' };
      const key = [rows[0].department, rows[0].sample, rows[0].parameter];
      const used = await c.query('SELECT 1 FROM qc_results WHERE department=$1 AND sample=$2 AND parameter=$3 LIMIT 1', key);
      if (used.rowCount) return { ok: false as const, status: 409, error: 'Tidak dapat dihapus: parameter ini sudah punya hasil QC harian.' };
      for (const table of ['baseline_results', 'analysis_items', 'qc_codes']) {
        await c.query(`DELETE FROM ${table} WHERE department=$1 AND sample=$2 AND parameter=$3`, key);
      }
      return { ok: true as const };
    });
    if (result.ok) invalidate();
    return result;
  }

  async function counts() {
    const { rows } = await pool.query(`
      SELECT (SELECT count(*) FROM analysis_items)::int AS analysis_items,
             (SELECT count(*) FROM baseline_results)::int AS baseline_results,
             (SELECT count(*) FROM qc_results)::int AS qc_results,
             (SELECT max(test_date) FROM qc_results) AS last_qc_date`);
    return rows[0];
  }

  return { getDataset, lastError: () => lastError, invalidate, version, addResult, deleteResult, registerItem, getItem, updateItem, deleteItem, importCsv, counts };
}
export type DataService = ReturnType<typeof createDataService>;

// ---------- Cadangan ke RustFS ----------
const BACKUP_PREFIX = 'backups/';
const BACKUP_KEEP = Number(process.env.BACKUP_KEEP) || 30;
const BACKUP_EVERY_MS = 24 * 60 * 60 * 1000;

export async function runBackup(reason: string): Promise<{ key: string; size: number }> {
  const [docs, items, base, daily, codes, signatories, changes] = await Promise.all([
    pool.query('SELECT key, data, updated_at FROM app_documents ORDER BY key'),
    pool.query('SELECT * FROM analysis_items ORDER BY id'),
    pool.query('SELECT * FROM baseline_results ORDER BY id'),
    pool.query('SELECT * FROM qc_results ORDER BY id'),
    pool.query('SELECT * FROM qc_codes ORDER BY id'),
    pool.query('SELECT * FROM signatories ORDER BY id'),
    pool.query('SELECT * FROM qc_item_changes ORDER BY id')
  ]);
  const payload = {
    app: 'sqc',
    format: 1,
    created_at: new Date().toISOString(),
    reason,
    app_documents: docs.rows,
    analysis_items: items.rows,
    baseline_results: base.rows,
    qc_results: daily.rows,
    qc_codes: codes.rows,
    signatories: signatories.rows,
    qc_item_changes: changes.rows
  };
  const body = await gzip(Buffer.from(JSON.stringify(payload)));
  const key = `${BACKUP_PREFIX}sqc-${payload.created_at.replace(/[:.]/g, '-')}.json.gz`;
  await putObject(key, body, 'application/gzip');

  const all = (await listObjects(BACKUP_PREFIX)).sort((a, b) => a.key.localeCompare(b.key));
  for (const old of all.slice(0, Math.max(0, all.length - BACKUP_KEEP))) await deleteObject(old.key);
  console.log(`[SQC Backup] ${key} (${body.length} byte, ${reason}).`);
  return { key, size: body.length };
}

export async function listBackups() {
  return (await listObjects(BACKUP_PREFIX)).sort((a, b) => b.key.localeCompare(a.key));
}

/** Cadangan otomatis: cek tiap jam, buat cadangan jika yang terakhir lebih dari 24 jam lalu. */
export function startBackupScheduler(): void {
  if (!storageEnabled) {
    console.warn('[SQC Backup] RustFS belum dikonfigurasi; cadangan otomatis nonaktif.');
    return;
  }
  const tick = async () => {
    try {
      const latest = (await listBackups())[0];
      const age = latest?.last_modified ? Date.now() - Date.parse(latest.last_modified) : Infinity;
      if (age >= BACKUP_EVERY_MS) await runBackup('terjadwal');
    } catch (e: any) {
      console.error('[SQC Backup] gagal:', e?.message || e);
    }
  };
  setTimeout(() => void tick(), 60_000).unref();
  setInterval(() => void tick(), 60 * 60 * 1000).unref();
}

export async function initStorage(): Promise<void> {
  if (!storageEnabled) return;
  try {
    await ensureBucket();
    console.log('[SQC Storage] RustFS siap.');
  } catch (e: any) {
    // Aplikasi tetap jalan; impor/cadangan akan melaporkan galatnya sendiri.
    console.error('[SQC Storage] RustFS tidak dapat diakses:', e?.message || e);
  }
}
