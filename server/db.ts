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
`;

export async function initDatabase(): Promise<void> {
  if (!connectionString) {
    throw new Error('DATABASE_URL wajib diisi (PostgreSQL).');
  }
  await pool.query(SCHEMA);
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
