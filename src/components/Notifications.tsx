import React, { useEffect, useRef, useState } from 'react';
import { Bell, AlertOctagon, AlertTriangle, Info, CheckCheck, ArrowRight } from 'lucide-react';

export interface AppNotification {
  id: string;
  seq: number;
  level: 'critical' | 'warning' | 'info';
  kind: string;
  title: string;
  message: string;
  created_at: string;
  read: boolean;
  department: string | null;
  sample: string | null;
  parameter: string | null;
}

export interface NotificationList {
  items: AppNotification[];
  unread_count: number;
  total: number;
  last_scan_at: string | null;
  last_scan_error: string | null;
}

export async function fetchNotifications(params: { limit?: number; unread?: boolean; level?: string } = {}): Promise<NotificationList> {
  const q = new URLSearchParams();
  q.set('limit', String(params.limit ?? 50));
  if (params.unread) q.set('unread', '1');
  if (params.level) q.set('level', params.level);
  const res = await fetch(`/api/notifications?${q}`);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json.error || `HTTP ${res.status}`), { status: res.status });
  return json;
}

export async function markNotificationsRead(body: { all: true } | { seqs: number[] }): Promise<void> {
  const res = await fetch('/api/notifications/read', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error('Gagal menandai notifikasi.');
}

export function timeAgo(iso: string): string {
  const diff = Math.max(0, Date.now() - Date.parse(iso));
  const m = Math.floor(diff / 60_000);
  if (m < 1) return 'baru saja';
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d} hari lalu`;
  return new Date(iso).toLocaleDateString('id-ID', { dateStyle: 'medium' });
}

/** Notifikasi jadwal (akan jatuh tempo / terlambat) ditindaklanjuti dengan menginput hasil uji. */
export const isScheduleNotification = (n: AppNotification) => n.kind === 'qc_due_soon' || n.kind === 'qc_overdue';

const LEVEL_STYLE = {
  critical: { icon: AlertOctagon, color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30' },
  warning: { icon: AlertTriangle, color: 'text-gold-300', bg: 'bg-gold-500/15 border-gold-500/30' },
  info: { icon: Info, color: 'text-navy-200', bg: 'bg-cloud/10 border-cloud/20' }
} as const;

export const NotificationRow: React.FC<{
  n: AppNotification;
  compact?: boolean;
  onOpen: (n: AppNotification) => void;
}> = ({ n, compact, onOpen }) => {
  const st = LEVEL_STYLE[n.level] || LEVEL_STYLE.info;
  const Icon = st.icon;
  return (
    <button
      type="button"
      onClick={() => onOpen(n)}
      className={`w-full text-left flex gap-3 rounded-xl transition-colors hover:bg-cloud/5 ${compact ? 'p-2.5' : 'p-3.5'} ${
        n.read ? 'opacity-70' : ''
      }`}
    >
      <span className={`shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center ${st.bg}`}>
        <Icon className={`w-4 h-4 ${st.color}`} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start gap-2">
          <span className={`text-xs font-semibold text-cloud ${compact ? 'line-clamp-1' : ''}`}>{n.title}</span>
          {!n.read && <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-gold-400" aria-label="Belum dibaca" />}
        </span>
        <span className={`block text-[11px] text-navy-300 mt-0.5 ${compact ? 'line-clamp-2' : ''}`}>{n.message}</span>
        <span className="flex items-center gap-2 text-[10px] text-navy-400 mt-1">
          {timeAgo(n.created_at)}
          {n.parameter && (
            <span className="ml-auto flex items-center gap-1 font-semibold text-gold-300">
              {isScheduleNotification(n) ? 'Buka pengujian' : 'Buka bagan'}
              <ArrowRight className="w-3 h-3" />
            </span>
          )}
        </span>
      </span>
    </button>
  );
};

/** Lonceng di bilah atas: jumlah belum dibaca + daftar singkat. */
export const NotificationBell: React.FC<{
  unreadCount: number;
  onOpenNotification: (n: AppNotification) => void;
  onViewAll: () => void;
  onChanged: () => void;
}> = ({ unreadCount, onOpenNotification, onViewAll, onChanged }) => {
  const [open, setOpen] = useState(false);
  const [list, setList] = useState<NotificationList | null>(null);
  const [error, setError] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetchNotifications({ limit: 8 })
      .then((l) => !cancelled && setList(l))
      .catch((e) => !cancelled && setError(e.message));
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, unreadCount]);

  const openItem = async (n: AppNotification) => {
    setOpen(false);
    if (!n.read) {
      await markNotificationsRead({ seqs: [n.seq] }).catch(() => undefined);
      onChanged();
    }
    onOpenNotification(n);
  };

  const markAll = async () => {
    await markNotificationsRead({ all: true }).catch(() => undefined);
    setList((l) => (l ? { ...l, unread_count: 0, items: l.items.map((i) => ({ ...i, read: true })) } : l));
    onChanged();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-xl text-navy-200 hover:text-cloud hover:bg-cloud/10 border border-transparent hover:border-cloud/10 transition-colors"
        aria-label={`Notifikasi${unreadCount ? ` (${unreadCount} belum dibaca)` : ''}`}
        aria-expanded={open}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-cloud text-[10px] font-bold flex items-center justify-center ring-2 ring-navy-900">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl bg-navy-800 border border-cloud/10 shadow-2xl shadow-navy-950/60 z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-cloud/10">
            <span className="font-display font-semibold text-sm text-cloud">Notifikasi</span>
            {unreadCount > 0 && (
              <button type="button" onClick={markAll} className="flex items-center gap-1 text-[11px] font-semibold text-gold-300 hover:text-gold-200">
                <CheckCheck className="w-3.5 h-3.5" />
                Tandai semua dibaca
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto p-1.5">
            {error ? (
              <p className="p-4 text-xs text-rose-300">{error}</p>
            ) : !list ? (
              <p className="p-4 text-xs text-navy-300">Memuat…</p>
            ) : list.items.length === 0 ? (
              <p className="p-6 text-center text-xs text-navy-300">Belum ada notifikasi.</p>
            ) : (
              list.items.map((n) => <NotificationRow key={n.id} n={n} compact onOpen={openItem} />)
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onViewAll();
            }}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-gold-300 hover:text-gold-200 hover:bg-cloud/5 border-t border-cloud/10"
          >
            Lihat semua notifikasi
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
