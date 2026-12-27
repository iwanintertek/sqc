import React, { useEffect, useState } from 'react';
import { Bell, CheckCheck, RefreshCw, AlertCircle } from 'lucide-react';
import {
  AppNotification,
  NotificationList,
  NotificationRow,
  fetchNotifications,
  markNotificationsRead,
  timeAgo
} from '../Notifications';

interface NotificationsTabProps {
  /** Berubah setiap kali jumlah belum dibaca berubah (dari sinkron otomatis) supaya daftar ikut diperbarui. */
  unreadCount: number;
  onOpenNotification: (n: AppNotification) => void;
  onChanged: () => void;
}

type Filter = 'all' | 'unread' | 'critical' | 'warning' | 'info';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'unread', label: 'Belum dibaca' },
  { id: 'critical', label: 'Reject' },
  { id: 'warning', label: 'Warning & Terlambat' },
  { id: 'info', label: 'Pengingat Jadwal' }
];

export const NotificationsTab: React.FC<NotificationsTabProps> = ({ unreadCount, onOpenNotification, onChanged }) => {
  const [filter, setFilter] = useState<Filter>('all');
  const [limit, setLimit] = useState(50);
  const [list, setList] = useState<NotificationList | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setList(
        await fetchNotifications({
          limit,
          unread: filter === 'unread',
          level: filter === 'all' || filter === 'unread' ? undefined : filter
        })
      );
    } catch (e: any) {
      setError(e?.message || 'Gagal memuat notifikasi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filter, limit, unreadCount]);

  const open = async (n: AppNotification) => {
    if (!n.read) {
      await markNotificationsRead({ seqs: [n.seq] }).catch(() => undefined);
      onChanged();
    }
    onOpenNotification(n);
  };

  const markAll = async () => {
    await markNotificationsRead({ all: true }).catch(() => undefined);
    onChanged();
    load();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-300">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-cloud">Notifikasi</h2>
            <p className="text-xs text-navy-300">
              Pelanggaran Westgard, pengingat jadwal uji (H-3 dan H-1), dan uji terlambat, dipindai otomatis setiap ada data baru dan setiap 10 menit.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="p-2 rounded-xl text-navy-200 hover:text-cloud bg-cloud/5 hover:bg-cloud/10 border border-cloud/10 disabled:opacity-50"
            title="Muat ulang"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={markAll}
            disabled={!list || list.unread_count === 0}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-40 disabled:hover:bg-gold-500"
          >
            <CheckCheck className="w-4 h-4" />
            Tandai semua dibaca
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === f.id ? 'bg-gold-500 text-navy-950' : 'bg-cloud/5 text-navy-200 hover:text-cloud hover:bg-cloud/10'
            }`}
          >
            {f.label}
            {f.id === 'unread' && list && list.unread_count > 0 && ` (${list.unread_count})`}
          </button>
        ))}
        {list?.last_scan_at && (
          <span className="ml-auto text-[11px] text-navy-400">Pemindaian terakhir {timeAgo(list.last_scan_at)}</span>
        )}
      </div>

      {list?.last_scan_error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Pemindaian terakhir gagal: {list.last_scan_error}
        </div>
      )}

      <div className="glass-card rounded-2xl border border-cloud/10 shadow-xl p-2">
        {error ? (
          <p className="p-6 text-sm text-rose-300">{error}</p>
        ) : !list ? (
          <p className="p-6 text-sm text-navy-300">Memuat…</p>
        ) : list.items.length === 0 ? (
          <div className="p-10 text-center">
            <Bell className="w-8 h-8 mx-auto text-navy-500" />
            <p className="mt-3 text-sm text-navy-200">Tidak ada notifikasi{filter === 'unread' ? ' yang belum dibaca' : ''}.</p>
            <p className="text-xs text-navy-400 mt-1">Notifikasi muncul saat ada parameter melanggar aturan Westgard, jadwal uji mendekat, atau jadwal terlewat.</p>
          </div>
        ) : (
          <div className="divide-y divide-cloud/5">
            {list.items.map((n) => (
              <NotificationRow key={n.id} n={n} onOpen={open} />
            ))}
          </div>
        )}
        {list && list.items.length >= limit && (
          <button
            type="button"
            onClick={() => setLimit((l) => l + 50)}
            className="w-full py-3 text-xs font-semibold text-gold-300 hover:text-gold-200"
          >
            Tampilkan lebih banyak
          </button>
        )}
      </div>
    </div>
  );
};
