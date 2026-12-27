// Koneksi PostgreSQL + skema. Semua data aplikasi (pengguna, pengaturan, jurnal notifikasi, data QC) ada di sini.
import pg from 'pg';

// Kolom DATE dikembalikan sebagai string 'YYYY-MM-DD' (bukan Date) agar tidak bergeser zona waktu.
pg.types.setTypeParser(1082, (v: string) => v);

const connectionString = process.env.DATABASE_URL || '';

export const pool = new pg.Pool({
  connectionString: connectionString || undefined,
  max: Number(process.env.PG_POOL_MAX) || 10,
  idleTimeoutMillis: 30_000
});

pool.on('error', (err) => console.error('[SQC DB] pool error:', err.message));

const SCHEMA = `
CREATE TABLE IF NOT EXISTS app_documents (
  key         text PRIMARY KEY,
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Daftar parameter (dulu tab "Analysis List")
CREATE TABLE IF NOT EXISTS analysis_items (
  id                   serial PRIMARY KEY,
  department           text NOT NULL,
  sample               text NOT NULL,
  parameter            text NOT NULL,
  frequency            text NOT NULL DEFAULT 'Monthly',
  test_method          text NOT NULL DEFAULT '',
  equipment_id         text NOT NULL DEFAULT '',
  property             text NOT NULL DEFAULT '',
  units                text NOT NULL DEFAULT '',
  implementation_date  date,
  qc_sample_id         text NOT NULL DEFAULT '',
  created_at           timestamptz NOT NULL DEFAULT now(),
  UNIQUE (department, sample, parameter)
);

-- Hasil uji penetapan batas kendali awal (dulu tab "Initial Control Limit Establishment")
CREATE TABLE IF NOT EXISTS baseline_results (
  id          bigserial PRIMARY KEY,
  department  text NOT NULL,
  sample      text NOT NULL,
  parameter   text NOT NULL,
  test_date   date NOT NULL,
  value       double precision NOT NULL,
  analyst     text NOT NULL DEFAULT '',
  notes       text NOT NULL DEFAULT '',
  source      text NOT NULL DEFAULT 'app',
  created_by  text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS baseline_results_param_idx ON baseline_results (department, sample, parameter, test_date);

-- Hasil QC harian (dulu tab "Daily Analysis Result")
CREATE TABLE IF NOT EXISTS qc_results (
  id          bigserial PRIMARY KEY,
  department  text NOT NULL,
  sample      text NOT NULL,
  parameter   text NOT NULL,
  test_date   date NOT NULL,
  value       double precision NOT NULL,
  analyst     text NOT NULL DEFAULT '',
  notes       text NOT NULL DEFAULT '',
  source      text NOT NULL DEFAULT 'app',
  created_by  text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS qc_results_param_idx ON qc_results (department, sample, parameter, test_date);

-- ID stiker (QR/barcode) per Departemen/Sample/Parameter. Sengaja terpisah dari analysis_items: impor CSV mode
-- "ganti" menghapus dan mengisi ulang daftar parameter, sedangkan ID pada stiker yang sudah dicetak harus tetap.
CREATE TABLE IF NOT EXISTS qc_codes (
  id          serial PRIMARY KEY,
  department  text NOT NULL,
  sample      text NOT NULL,
  parameter   text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (department, sample, parameter)
);

-- Riwayat perubahan data registrasi (nama, frekuensi, batas awal): siapa, kapan, sebelum & sesudah
CREATE TABLE IF NOT EXISTS qc_item_changes (
  id          bigserial PRIMARY KEY,
  code_id     integer NOT NULL,
  changed_at  timestamptz NOT NULL DEFAULT now(),
  changed_by  text NOT NULL,
  before      jsonb NOT NULL,
  after       jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS qc_item_changes_code_idx ON qc_item_changes (code_id, id);

-- Referensi nama & tanda tangan untuk tabel pengesahan formulir PDF
CREATE TABLE IF NOT EXISTS signatories (
  id          serial PRIMARY KEY,
  kind        text NOT NULL,
  name        text NOT NULL,
  title       text NOT NULL,
  signature   text,
  is_default  boolean NOT NULL DEFAULT false,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
`;

/** Beri ID untuk setiap kombinasi yang belum punya (ID lama tidak pernah berubah). */
export async function ensureItemCodes(db: Pick<pg.Pool, 'query'> | pg.PoolClient): Promise<void> {
  await (db as pg.Pool).query(`
    INSERT INTO qc_codes (department, sample, parameter)
    SELECT department, sample, parameter FROM (
      SELECT department, sample, parameter FROM analysis_items
      UNION SELECT department, sample, parameter FROM baseline_results
      UNION SELECT department, sample, parameter FROM qc_results
    ) k
    WHERE NOT EXISTS (
      SELECT 1 FROM qc_codes c WHERE c.department = k.department AND c.sample = k.sample AND c.parameter = k.parameter
    )
    ORDER BY department, sample, parameter
    ON CONFLICT DO NOTHING`);
}

export async function initDatabase(): Promise<void> {
  if (!connectionString) {
    throw new Error('DATABASE_URL wajib diisi (PostgreSQL).');
  }
  await pool.query(SCHEMA);
  await ensureItemCodes(pool);
  console.log('[SQC DB] Skema siap.');
}

/** Jalankan fn dalam satu transaksi. */
export async function withTransaction<R>(fn: (client: pg.PoolClient) => Promise<R>): Promise<R> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const r = await fn(client);
    await client.query('COMMIT');
    return r;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    client.release();
  }
}
