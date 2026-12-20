// Notifikasi di aplikasi: membaca jurnal notifikasi (diisi pemindai di hub-api) + status "sudah dibaca" per pengguna.
// Notifikasi yang dibuat sebelum akun pengguna dibuat tidak dihitung sebagai belum dibaca.
import express, { Request, Response, Router } from 'express';
import { DocStore } from './store';
import type { HubJournalFile, StoredNotification } from './hub-api';

interface ReadState {
  /** Semua notifikasi dengan seq <= upto dianggap sudah dibaca. */
  upto: number;
  /** Notifikasi yang dibaca satu per satu (seq > upto). */
  seqs: number[];
}
export interface NotificationReadsFile {
  users: Record<string, ReadState>;
}
export const defaultNotificationReads = (): NotificationReadsFile => ({ users: {} });

export function createNotificationRouter(deps: {
  journal: DocStore<HubJournalFile>;
  reads: DocStore<NotificationReadsFile>;
}): Router {
  const { journal, reads } = deps;

  const stateFor = (userId: string): ReadState => reads.get().users[userId] || { upto: 0, seqs: [] };
  const isRead = (n: StoredNotification, st: ReadState, since: string | null) =>
    n.seq <= st.upto || st.seqs.includes(n.seq) || (!!since && n.created_at < since);

  const router = express.Router();

  router.get('/', (req: Request, res: Response) => {
    const u = req.user!;
    const st = stateFor(u.id);
    const all = journal.get().notifications;
    const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 500));
    const onlyUnread = req.query.unread === '1';
    const level = String(req.query.level || '');

    let unread = 0;
    const items: (Omit<StoredNotification, 'read'> & { read: boolean })[] = [];
    for (let i = all.length - 1; i >= 0; i--) {
      const n = all[i];
      const read = isRead(n, st, u.created_at);
      if (!read) unread++;
      if (items.length >= limit) continue;
      if (onlyUnread && read) continue;
      if (level && n.level !== level) continue;
      items.push({ ...n, read });
    }
    res.json({
      items: items.map((n) => ({
        id: n.id,
        seq: n.seq,
        level: n.level,
        kind: n.kind,
        title: n.title,
        message: n.message,
        created_at: n.created_at,
        read: n.read,
        department: n.department || null,
        sample: n.sample || null,
        parameter: n.parameter || null
      })),
      unread_count: unread,
      total: all.length,
      last_scan_at: journal.get().last_scan_at,
      last_scan_error: journal.get().last_scan_error
    });
  });

  // Tandai dibaca: { all: true } atau { seqs: number[] }
  router.post('/read', express.json({ limit: '64kb' }), async (req: Request, res: Response) => {
    const u = req.user!;
    const latest = journal.get().seq;
    const markAll = req.body?.all === true;
    const seqs: number[] = Array.isArray(req.body?.seqs)
      ? req.body.seqs.map(Number).filter((n: number) => Number.isInteger(n) && n > 0 && n <= latest).slice(0, 500)
      : [];
    if (!markAll && !seqs.length) {
      res.status(400).json({ error: 'Kirim { all: true } atau { seqs: [...] }.' });
      return;
    }
    try {
      await reads.update((d) => {
        const st = d.users[u.id] || { upto: 0, seqs: [] };
        if (markAll) {
          st.upto = latest;
          st.seqs = [];
        } else {
          st.seqs = Array.from(new Set([...st.seqs, ...seqs])).filter((s) => s > st.upto).sort((a, b) => a - b);
          // Rapikan: naikkan upto selama seq berikutnya sudah dibaca.
          while (st.seqs[0] === st.upto + 1) {
            st.upto = st.seqs.shift()!;
          }
          st.seqs = st.seqs.slice(-2000);
        }
        d.users[u.id] = st;
      });
      res.json({ ok: true });
    } catch (e: any) {
      console.error('[SQC Notif] gagal menyimpan status baca:', e?.message || e);
      res.status(500).json({ error: 'Gagal menyimpan status notifikasi.' });
    }
  });

  return router;
}

/** Jumlah notifikasi belum dibaca (untuk /api/sync). */
export function unreadCount(journal: DocStore<HubJournalFile>, reads: DocStore<NotificationReadsFile>, userId: string, since: string | null): number {
  const st = reads.get().users[userId] || { upto: 0, seqs: [] };
  let n = 0;
  for (const x of journal.get().notifications) {
    if (x.seq > st.upto && !st.seqs.includes(x.seq) && !(since && x.created_at < since)) n++;
  }
  return n;
}
