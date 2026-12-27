// Referensi pengesahan formulir PDF: nama, jabatan, dan gambar tanda tangan per kolom.
import express, { NextFunction, Request, Response, Router } from 'express';
import { pool, withTransaction } from './db';
import { SIGNATORY_KINDS, Signatory, SignatoryKind } from '../src/types/sqc';

/** Batas data URL; di bawah limit body JSON 256 KB. Browser sudah mengecilkan gambar sebelum dikirim. */
const MAX_SIGNATURE = 200_000;
const PNG_PREFIX = 'data:image/png;base64,';
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const COLUMNS = 'id, kind, name, title, signature, is_default, updated_at, updated_by';

type Input = Pick<Signatory, 'kind' | 'name' | 'title' | 'signature' | 'is_default'>;

function parseInput(body: any): Input | string {
  const kind = body?.kind as SignatoryKind;
  const name = String(body?.name ?? '').trim();
  const title = String(body?.title ?? '').trim();
  const signature = body?.signature ?? null;
  if (!SIGNATORY_KINDS.includes(kind)) return 'Kolom pengesahan tidak valid.';
  if (!name || name.length > 120) return 'Nama wajib diisi (maks. 120 karakter).';
  if (!title || title.length > 120) return 'Jabatan wajib diisi (maks. 120 karakter).';
  if (signature !== null) {
    if (typeof signature !== 'string' || !signature.startsWith(PNG_PREFIX)) return 'Tanda tangan harus berupa gambar PNG.';
    if (signature.length > MAX_SIGNATURE) return 'Gambar tanda tangan terlalu besar.';
    if (!Buffer.from(signature.slice(PNG_PREFIX.length), 'base64').subarray(0, 8).equals(PNG_MAGIC)) {
      return 'Gambar tanda tangan rusak atau bukan PNG.';
    }
  }
  return { kind, name, title, signature, is_default: body?.is_default === true };
}

async function save(input: Input, username: string, id?: number): Promise<Signatory | null> {
  return withTransaction(async (c) => {
    // Satu orang utama per kolom.
    if (input.is_default) await c.query('UPDATE signatories SET is_default = false WHERE kind = $1 AND is_default', [input.kind]);
    const values = [input.kind, input.name, input.title, input.signature, input.is_default, username];
    const { rows } = id
      ? await c.query(
          `UPDATE signatories SET kind=$1, name=$2, title=$3, signature=$4, is_default=$5, updated_by=$6, updated_at=now()
           WHERE id=$7 RETURNING ${COLUMNS}`,
          [...values, id]
        )
      : await c.query(
          `INSERT INTO signatories (kind, name, title, signature, is_default, updated_by) VALUES ($1,$2,$3,$4,$5,$6) RETURNING ${COLUMNS}`,
          values
        );
    if (!rows[0]) throw Object.assign(new Error('Data tidak ditemukan.'), { status: 404 });
    return rows[0];
  });
}

export function createSignatoryRouter(deps: {
  canRead: (req: Request, res: Response, next: NextFunction) => void;
  canManage: (req: Request, res: Response, next: NextFunction) => void;
}): Router {
  const router = express.Router();
  const handle = (what: string, fn: (req: Request, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
    try {
      await fn(req, res);
    } catch (e: any) {
      if (e?.status) {
        res.status(e.status).json({ error: e.message });
        return;
      }
      console.error(`[SQC Pengesahan] ${what}:`, e?.message || e);
      res.status(500).json({ error: `${what}.` });
    }
  };
  const idOf = (req: Request) => (/^\d{1,9}$/.test(String(req.params.id)) ? Number(req.params.id) : -1);

  router.get('/', deps.canRead, handle('Gagal membaca data pengesahan', async (_req, res) => {
    const { rows } = await pool.query(`SELECT ${COLUMNS} FROM signatories ORDER BY kind, is_default DESC, name`);
    res.json({ signatories: rows });
  }));

  const write = async (req: Request, res: Response, id?: number) => {
    const input = parseInput(req.body);
    if (typeof input === 'string') {
      res.status(400).json({ error: input });
      return;
    }
    res.status(id ? 200 : 201).json(await save(input, req.user!.username, id));
  };
  router.post('/', deps.canManage, handle('Gagal menyimpan data pengesahan', (req, res) => write(req, res)));
  router.put('/:id', deps.canManage, handle('Gagal menyimpan data pengesahan', (req, res) => write(req, res, idOf(req))));
  router.delete('/:id', deps.canManage, handle('Gagal menghapus data pengesahan', async (req, res) => {
    const r = await pool.query('DELETE FROM signatories WHERE id = $1', [idOf(req)]);
    if (!r.rowCount) {
      res.status(404).json({ error: 'Data tidak ditemukan.' });
      return;
    }
    res.json({ ok: true });
  }));
  return router;
}
