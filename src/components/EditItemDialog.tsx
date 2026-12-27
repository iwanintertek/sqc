import React, { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, X } from 'lucide-react';
import { ItemCode, RegisteredItem } from '../types/sqc';
import { parseValue } from '../utils/parse';
import { BASELINE_MAX } from '../utils/statistics';
import { BaselineEditor, evaluateRuns, inputCls, Run } from './BaselineEditor';

interface EditItemDialogProps {
  code: string;
  itemCodes: ItemCode[];
  frequencies: { value: string; label: string }[];
  onClose: () => void;
  onSaved: () => void;
}

type Fields = Pick<RegisteredItem, 'department' | 'sample' | 'parameter' | 'frequency' | 'units' | 'testMethod' | 'equipmentId'>;
const unique = (list: string[]) => Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));

export const EditItemDialog: React.FC<EditItemDialogProps> = ({ code, itemCodes, frequencies, onClose, onSaved }) => {
  const [item, setItem] = useState<RegisteredItem | null>(null);
  const [form, setForm] = useState<Fields | null>(null);
  const [runs, setRuns] = useState<Run[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    fetch(`/api/samples/${code}`)
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || 'Gagal memuat data.');
        if (!live) return;
        const it: RegisteredItem = json.item;
        setItem(it);
        setForm({ department: it.department, sample: it.sample, parameter: it.parameter, frequency: it.frequency, units: it.units, testMethod: it.testMethod, equipmentId: it.equipmentId });
        setRuns(it.baseline.map((b) => ({ id: b.id, date: b.date, value: String(b.value).replace('.', ',') })));
      })
      .catch((e) => live && setError(e.message));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      live = false;
      document.removeEventListener('keydown', onKey);
    };
  }, [code]);

  const max = Math.max(BASELINE_MAX, item?.baseline.length || 0);
  const { filled, problem } = evaluateRuns(runs, max);
  const limitsChanged =
    !!item &&
    (runs.length !== item.baseline.length ||
      runs.some((r, i) => r.id !== item.baseline[i].id || r.date !== item.baseline[i].date || parseValue(r.value) !== item.baseline[i].value));
  const renamed = !!item && !!form && (['department', 'sample', 'parameter'] as const).some((k) => form[k].trim() !== item[k]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (limitsChanged && problem) {
      setError(problem);
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await fetch(`/api/samples/${code}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        // Data awal hanya dikirim bila diubah.
        body: JSON.stringify({ ...form, ...(limitsChanged ? { baseline: filled } : {}) })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Gagal menyimpan perubahan.');
      onSaved();
    } catch (err: any) {
      setError(err?.message || 'Gagal menyimpan perubahan.');
      setSaving(false);
    }
  };

  const field = (key: keyof Fields, label: string, opts: { required?: boolean; max: number; list?: string[] }) => (
    <label className="block">
      <span className="block text-xs font-medium text-navy-300 mb-1.5">{label}</span>
      <input
        value={form![key]}
        onChange={(e) => setForm({ ...form!, [key]: e.target.value })}
        required={opts.required}
        maxLength={opts.max}
        list={opts.list && `edit-${key}`}
        className={inputCls}
      />
      {opts.list && <datalist id={`edit-${key}`}>{opts.list.map((v) => <option key={v} value={v} />)}</datalist>}
    </label>
  );
  const freqOptions = !form || frequencies.some((f) => f.value === form.frequency) ? frequencies : [{ value: form.frequency, label: form.frequency }, ...frequencies];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/80 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-label={`Edit ${code}`}>
      <form onSubmit={save} className="w-full max-w-4xl mx-auto my-4 rounded-2xl bg-navy-800 border border-cloud/10 shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display font-bold text-lg text-cloud">Edit <span className="font-mono text-gold-300">{code}</span></h3>
          <button type="button" onClick={onClose} aria-label="Tutup" className="p-1.5 rounded-lg text-navy-300 hover:text-cloud"><X className="w-5 h-5" /></button>
        </div>

        {!form || !item ? (
          !error && <p className="py-10 text-center text-sm text-navy-300">Memuat data…</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {field('department', 'Departemen Lab', { required: true, max: 120, list: unique(itemCodes.map((c) => c.department)) })}
              {field('sample', 'Sampel / Control Material', { required: true, max: 200, list: unique(itemCodes.filter((c) => c.department === form.department.trim()).map((c) => c.sample)) })}
              {field('parameter', 'Parameter Pengujian', { required: true, max: 200 })}
              <label className="block">
                <span className="block text-xs font-medium text-navy-300 mb-1.5">Frekuensi Pengujian</span>
                <select value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })} className={inputCls}>
                  {freqOptions.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
              </label>
              {field('units', 'Satuan', { max: 40 })}
              {field('testMethod', 'Metode Uji', { max: 200 })}
              {field('equipmentId', 'ID Alat', { max: 200 })}
            </div>
            {renamed && (
              <p className="text-xs text-gold-300">
                ID {code} tetap berlaku{item.resultCount > 0 && `, dan ${item.resultCount} hasil QC ikut pindah ke nama baru`}. Nama yang tercetak di stiker lama tidak berubah; cetak ulang bila perlu.
              </p>
            )}

            <section className="pt-5 border-t border-cloud/10 space-y-3">
              <h4 className="font-display font-bold text-sm text-cloud">Data Penetapan Awal</h4>
              {item.baseline.length ? (
                <BaselineEditor runs={runs} onChange={setRuns} max={max} />
              ) : (
                <p className="text-xs text-navy-300">Belum ada. Tutup jendela ini, lalu klik "Isi data awal" pada daftar.</p>
              )}
              {limitsChanged && item.resultCount > 0 && (
                <p className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/30 text-xs text-gold-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Mean dan SD berubah, sehingga {item.resultCount} hasil QC yang sudah ada dievaluasi ulang. Status Westgard lama bisa ikut berubah.
                </p>
              )}
            </section>
            {item.lastChange && (
              <p className="text-xs text-navy-400">Terakhir diubah oleh {item.lastChange.by}, {new Date(item.lastChange.at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</p>
            )}
          </>
        )}

        {error && (
          <p role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl text-xs text-navy-200 hover:bg-cloud/5">Batal</button>
          <button type="submit" disabled={saving || !form || (limitsChanged && !!problem)} className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-40">
            {saving ? 'Menyimpan…' : 'Simpan Perubahan'}
          </button>
        </div>
      </form>
    </div>
  );
};
