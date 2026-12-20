// Dokumen JSON kecil (pengguna, pengaturan, jurnal notifikasi) yang disimpan di tabel PostgreSQL app_documents.
// - Isi dokumen dimuat ke memori saat start; get() membaca dari memori.
// - update() diserialisasi (satu per satu) dan baru mengganti data di memori setelah tersimpan di database.
// - Migrasi satu kali: jika dokumen belum ada di database tetapi file lama DATA_DIR/<key>.json ada, isinya diimpor.
import fs from 'node:fs';
import path from 'node:path';
import { pool } from './db';

export const DATA_DIR = path.resolve(process.env.DATA_DIR || './data');

export class DocStore<T> {
  private queue: Promise<unknown> = Promise.resolve();

  private constructor(readonly key: string, private data: T) {}

  static async open<T>(key: string, defaults: () => T): Promise<DocStore<T>> {
    const { rows } = await pool.query('SELECT data FROM app_documents WHERE key = $1', [key]);
    if (rows.length) return new DocStore<T>(key, rows[0].data as T);

    let initial = defaults();
    const legacyFile = path.join(DATA_DIR, `${key}.json`);
    if (fs.existsSync(legacyFile)) {
      try {
        initial = JSON.parse(fs.readFileSync(legacyFile, 'utf8')) as T;
        console.log(`[SQC Store] Mengimpor ${legacyFile} ke database (dokumen "${key}").`);
      } catch {
        throw new Error(`File data lama rusak (JSON tidak valid): ${legacyFile}`);
      }
    }
    // ON CONFLICT: bila dua proses start bersamaan, yang pertama menang lalu dibaca ulang.
    await pool.query(
      'INSERT INTO app_documents (key, data) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING',
      [key, JSON.stringify(initial)]
    );
    const again = await pool.query('SELECT data FROM app_documents WHERE key = $1', [key]);
    return new DocStore<T>(key, again.rows[0].data as T);
  }

  /** Salinan baca (jangan dimutasi langsung; gunakan update). */
  get(): T {
    return this.data;
  }

  /**
   * Ubah data secara serial. `fn` menerima salinan (deep clone) dan boleh memutasinya / mengembalikan nilai.
   * Data di memori baru diganti setelah database berhasil ditulis.
   */
  update<R>(fn: (draft: T) => R): Promise<R> {
    const run = async () => {
      const draft = structuredClone(this.data);
      const result = fn(draft);
      await pool.query(
        `INSERT INTO app_documents (key, data, updated_at) VALUES ($1, $2, now())
         ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
        [this.key, JSON.stringify(draft)]
      );
      this.data = draft;
      return result;
    };
    const p = this.queue.then(run, run);
    this.queue = p.catch(() => undefined);
    return p;
  }
}
