import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Modal } from './tabs/UsersTab';

const inputCls =
  'w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-sm focus:outline-none focus:border-gold-500';

export const ChangePasswordModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (next.length < 8) return setError('Password baru minimal 8 karakter.');
    if (next !== confirm) return setError('Konfirmasi password tidak sama.');
    setBusy(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current_password: current, new_password: next })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Ganti Password" onClose={onClose}>
      {done ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-emerald-300">
            <CheckCircle2 className="w-5 h-5" />
            Password berhasil diganti.
          </div>
          <p className="text-[11px] text-navy-300">Sesi login di perangkat lain otomatis berakhir.</p>
          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950">
              Selesai
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-300 mb-1">Password lama</span>
            <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} className={inputCls} autoComplete="current-password" required />
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-300 mb-1">Password baru (min. 8 karakter)</span>
            <input type="password" value={next} onChange={(e) => setNext(e.target.value)} className={inputCls} autoComplete="new-password" required />
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-300 mb-1">Ulangi password baru</span>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} autoComplete="new-password" required />
          </label>
          {error && (
            <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold text-navy-200 hover:text-cloud hover:bg-cloud/10">
              Batal
            </button>
            <button type="submit" disabled={busy} className="px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-50">
              {busy ? 'Menyimpan…' : 'Ganti Password'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
