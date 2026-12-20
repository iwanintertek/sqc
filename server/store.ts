// Penyimpanan JSON sederhana tanpa dependensi di DATA_DIR.
// - Seluruh isi file dimuat ke memori saat start.
// - Setiap perubahan ditulis atomik: file sementara + fsync + rename, dan diserialisasi (satu per satu).
import fs from 'node:fs';
import path from 'node:path';

export const DATA_DIR = path.resolve(process.env.DATA_DIR || './data');

export function ensureDataDir(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export class JsonStore<T> {
  private data: T;
  private queue: Promise<unknown> = Promise.resolve();
  readonly file: string;

  constructor(name: string, defaults: () => T) {
    this.file = path.join(DATA_DIR, name);
    if (fs.existsSync(this.file)) {
      const raw = fs.readFileSync(this.file, 'utf8');
      try {
        this.data = JSON.parse(raw) as T;
      } catch (e) {
        // Jangan menimpa file rusak diam-diam: berhenti agar admin bisa memeriksa.
        throw new Error(`File data rusak (JSON tidak valid): ${this.file}`);
      }
    } else {
      this.data = defaults();
      this.writeSync(this.data);
    }
  }

  /** Salinan baca (jangan dimutasi langsung; gunakan update). */
  get(): T {
    return this.data;
  }

  /**
   * Ubah data secara serial. `fn` menerima salinan (deep clone) dan boleh memutasinya / mengembalikan nilai.
   * Data di memori baru diganti setelah file berhasil ditulis.
   */
  update<R>(fn: (draft: T) => R): Promise<R> {
    const run = async () => {
      const draft = structuredClone(this.data);
      const result = fn(draft);
      await this.writeAtomic(draft);
      this.data = draft;
      return result;
    };
    const p = this.queue.then(run, run);
    this.queue = p.catch(() => undefined);
    return p;
  }

  private writeSync(value: T): void {
    const tmp = `${this.file}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { mode: 0o600 });
    fs.renameSync(tmp, this.file);
  }

  private async writeAtomic(value: T): Promise<void> {
    const tmp = `${this.file}.${process.pid}.${Date.now()}.tmp`;
    const fh = await fs.promises.open(tmp, 'w', 0o600);
    try {
      await fh.writeFile(JSON.stringify(value, null, 2), 'utf8');
      await fh.sync();
    } finally {
      await fh.close();
    }
    await fs.promises.rename(tmp, this.file);
  }
}
