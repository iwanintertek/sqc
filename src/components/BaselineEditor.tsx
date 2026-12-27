import React from 'react';
import { Plus, X } from 'lucide-react';
import { BASELINE_MAX, BASELINE_MIN, baselineProblem, calculateQCStats } from '../utils/statistics';
import { localToday, parseValue } from '../utils/parse';

export interface Run {
  /** ID database untuk data yang sudah tersimpan. */
  id?: number;
  date: string;
  value: string;
}

export const inputCls =
  'w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs placeholder-navy-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500';
export const formatNumber = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });

/** Baris yang terisi, statistiknya, dan alasan bila belum layak dipakai. */
export function evaluateRuns(runs: Run[], max = BASELINE_MAX) {
  const filled = runs.filter((r) => r.value.trim());
  const parsed = filled.map((r) => parseValue(r.value));
  const values = parsed.filter((v): v is number => v !== null);
  const invalid = parsed.includes(null);
  return {
    filled,
    count: values.length,
    invalid,
    stats: calculateQCStats(values),
    problem: invalid ? 'Ada hasil pengujian yang bukan angka.' : baselineProblem(values, max)
  };
}

/** Daftar hasil uji penetapan awal beserta Mean, SD, dan batas ±1/2/3 SD yang dihasilkan. */
export const BaselineEditor: React.FC<{
  runs: Run[];
  onChange: (runs: Run[]) => void;
  /** Data lama hasil impor bisa lebih dari 10 baris. */
  max?: number;
}> = ({ runs, onChange, max = BASELINE_MAX }) => {
  const { stats, problem, count, invalid } = evaluateRuns(runs, max);
  const setRun = (i: number, patch: Partial<Run>) => onChange(runs.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  const limits = [
    { label: '±1 SD', low: stats.lcl1sd, high: stats.ucl1sd, cls: 'text-emerald-300' },
    { label: '±2 SD', low: stats.lwl, high: stats.uwl, cls: 'text-gold-300' },
    { label: '±3 SD', low: stats.lcl, high: stats.ucl, cls: 'text-rose-300' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-2">
        {runs.map((r, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-5 text-right text-xs font-mono text-navy-400">{i + 1}</span>
            <input type="date" required max={localToday()} value={r.date} onChange={(e) => setRun(i, { date: e.target.value })} aria-label={`Tanggal pengujian ${i + 1}`} className={`${inputCls} !w-36`} />
            <input inputMode="decimal" value={r.value} onChange={(e) => setRun(i, { value: e.target.value })} aria-label={`Hasil pengujian ${i + 1}`} placeholder="Hasil" className={`${inputCls} flex-1 min-w-0 font-mono`} />
            <button
              type="button"
              disabled={runs.length <= BASELINE_MIN}
              onClick={() => onChange(runs.filter((_, k) => k !== i))}
              aria-label={`Hapus baris ${i + 1}`}
              className="p-1.5 rounded-lg text-navy-400 hover:text-rose-300 disabled:opacity-30"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        {runs.length < max && (
          <button
            type="button"
            onClick={() => onChange([...runs, { date: runs[runs.length - 1]?.date || localToday(), value: '' }])}
            className="ml-7 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gold-300 hover:bg-gold-500/10"
          >
            <Plus className="w-4 h-4" /> Tambah hasil ({runs.length}/{max})
          </button>
        )}
      </div>

      <div className="rounded-xl bg-navy-900/70 border border-cloud/10 p-4 text-xs h-fit">
        {problem ? (
          <p className="text-navy-300">
            {count < BASELINE_MIN && !invalid ? `Batas kendali dihitung setelah ${BASELINE_MIN} hasil terisi (baru ${count}).` : problem}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2 pb-3 mb-3 border-b border-cloud/10">
              {[['Mean', formatNumber(stats.mean)], ['SD', formatNumber(stats.sd)], ['CV', `${formatNumber(stats.cv)}%`]].map(([l, v]) => (
                <div key={l}>
                  <span className="block text-navy-400">{l}</span>
                  <strong className="font-mono text-base text-cloud">{v}</strong>
                </div>
              ))}
            </div>
            <table className="w-full">
              <thead className="text-navy-400 text-left">
                <tr><th className="font-medium pb-1">Batas</th><th className="font-medium pb-1 text-right">Bawah</th><th className="font-medium pb-1 text-right">Atas</th></tr>
              </thead>
              <tbody className="font-mono">
                {limits.map((l) => (
                  <tr key={l.label} className={l.cls}>
                    <td className="py-1">{l.label}</td><td className="text-right">{formatNumber(l.low)}</td><td className="text-right">{formatNumber(l.high)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};
