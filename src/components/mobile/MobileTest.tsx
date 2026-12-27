import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, PlusCircle, ScanLine } from 'lucide-react';
import { FrequencyReminderItem, QCDataPoint, QCStats, SystemStatus, WestgardRuleViolation } from '../../types/sqc';
import { localToday, parseValue } from '../../utils/parse';
import { nextDueDate } from '../../utils/schedule';
import { LeveyJenningsChart } from '../LeveyJenningsChart';

export interface SavedResult {
  value: number;
  date: string;
}

interface TestInfo {
  department: string;
  sample: string;
  parameter: string;
  code?: string;
  stats: QCStats;
}

const CHART_POINTS = 15;
const num = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
const shortDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
const signed = (z: number) => `${z > 0 ? '+' : ''}${z.toFixed(2)} SD`;

const STATUS: Record<SystemStatus, { text: string; cls: string }> = {
  IN_CONTROL: { text: 'In control', cls: 'bg-emerald-500/20 text-emerald-200' },
  WARNING: { text: 'Warning', cls: 'bg-gold-500/20 text-gold-200' },
  OUT_OF_CONTROL: { text: 'Out of control', cls: 'bg-rose-500/25 text-rose-100' }
};

const TestHeading: React.FC<TestInfo & { badge?: React.ReactNode }> = ({ department, sample, parameter, code, badge }) => (
  <div>
    <div className="flex items-start justify-between gap-3">
      <h2 className="font-display font-bold text-xl leading-tight">{parameter}</h2>
      {badge}
    </div>
    <p className="text-sm text-navy-200 mt-1">{department} · {sample}</p>
    {code && <p className="font-mono text-sm text-gold-300">{code}</p>}
  </div>
);

interface MobileTestProps extends TestInfo {
  points: QCDataPoint[];
  pointViolations: Map<number, WestgardRuleViolation[]>;
  systemStatus: SystemStatus;
  frequency?: FrequencyReminderItem;
  canChart: boolean;
  canInput: boolean;
  saved: SavedResult | null;
  onInput: () => void;
  onScanNext: () => void;
}

export const MobileTest: React.FC<MobileTestProps> = ({ points, pointViolations, systemStatus, frequency, canChart, canInput, saved, onInput, onScanNext, ...info }) => {
  const { stats } = info;
  // Layar sempit: tampilkan run terakhir saja; indeks pelanggaran digeser mengikuti potongan.
  const start = Math.max(0, points.length - CHART_POINTS);
  const shownViolations = new Map<number, WestgardRuleViolation[]>();
  pointViolations.forEach((v, i) => i >= start && shownViolations.set(i - start, v));
  const due = frequency ? nextDueDate(frequency) : null;

  // Hasil yang baru disimpan = ID database terbesar (bisa bukan titik terakhir bila tanggalnya mundur).
  let savedIndex = -1;
  if (saved) points.forEach((p, i) => (savedIndex < 0 || Number(p.id.slice(2)) > Number(points[savedIndex].id.slice(2))) && (savedIndex = i));
  const savedViolations = pointViolations.get(savedIndex) || [];

  return (
    <div className="space-y-4">
      {saved && (
        <div role="status" className={`p-4 rounded-2xl space-y-3 ${savedViolations.length ? 'bg-rose-500/20' : 'bg-emerald-500/15'}`}>
          <p className="flex items-start gap-2 text-base font-semibold">
            {savedViolations.length ? <AlertTriangle className="w-6 h-6 text-rose-300 shrink-0" /> : <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />}
            <span>Hasil {num(saved.value)} tersimpan ({shortDate(saved.date)})</span>
          </p>
          {savedViolations.map((v) => (
            <p key={v.rule} className="text-sm text-rose-50"><strong>{v.severity === 'REJECTION' ? 'Reject' : 'Warning'} {v.rule}.</strong> {v.recommendation}</p>
          ))}
          <button type="button" onClick={onScanNext} className="w-full h-12 rounded-xl bg-cloud text-navy-950 font-bold flex items-center justify-center gap-2">
            <ScanLine className="w-5 h-5" /> Scan berikutnya
          </button>
        </div>
      )}

      <TestHeading
        {...info}
        badge={points.length > 0 && <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${STATUS[systemStatus].cls}`}>{STATUS[systemStatus].text}</span>}
      />

      {canInput && (
        <button type="button" onClick={onInput} className="w-full h-14 rounded-2xl bg-gold-500 active:bg-gold-400 text-navy-950 font-display font-bold text-lg flex items-center justify-center gap-2">
          <PlusCircle className="w-6 h-6" /> Input Hasil QC
        </button>
      )}

      {canChart &&
        (points.length ? (
          <section className="rounded-2xl bg-navy-800 pt-3 pb-1 px-1">
            <p className="px-3 text-sm text-navy-200">
              {points.length > CHART_POINTS ? `${CHART_POINTS} run terakhir dari ${points.length}` : `${points.length} run`}
            </p>
            <LeveyJenningsChart compact dataPoints={points.slice(start)} stats={stats} pointViolations={shownViolations} parameter={info.parameter} />
          </section>
        ) : (
          <p className="p-6 rounded-2xl bg-navy-800 text-center text-sm text-navy-200">Belum ada hasil QC. Grafik muncul setelah hasil pertama diinput.</p>
        ))}

      <dl className="grid grid-cols-2 gap-px rounded-2xl overflow-hidden bg-cloud/10">
        {[
          ['Mean', num(stats.mean)],
          ['SD', num(stats.sd)],
          ['Batas ±2SD', `${num(stats.lwl)} – ${num(stats.uwl)}`],
          ['Batas ±3SD', `${num(stats.lcl)} – ${num(stats.ucl)}`],
          ['Frekuensi', frequency?.frequency || '-'],
          ['Jatuh tempo', due ? shortDate(due) : 'Belum pernah diuji']
        ].map(([k, v]) => (
          <div key={k} className="bg-navy-800 px-4 py-3">
            <dt className="text-xs text-navy-300">{k}</dt>
            <dd className="text-sm font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      {canChart && points.length > 0 && (
        <section>
          <h3 className="font-display font-bold text-base mb-2">Hasil terakhir</h3>
          <ul className="rounded-2xl bg-navy-800 divide-y divide-cloud/10">
            {points.map((p, i) => ({ p, v: pointViolations.get(i) || [] })).slice(-5).reverse().map(({ p, v }) => (
              <li key={p.id} className="px-4 py-3 flex items-center gap-3">
                <span className="flex-1 min-w-0">
                  <span className="block font-mono font-bold text-base">{num(p.value)}</span>
                  <span className="block text-xs text-navy-300 truncate">{shortDate(p.date)} · {p.analyst || '-'}</span>
                </span>
                <span className={`text-sm font-semibold ${v.some((x) => x.severity === 'REJECTION') ? 'text-rose-300' : v.length ? 'text-gold-300' : 'text-navy-200'}`}>
                  {v.length ? v.map((x) => x.rule).join(', ') : stats.sd > 0 ? signed((p.value - stats.mean) / stats.sd) : '-'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

interface MobileInputProps extends TestInfo {
  analystName: string;
  onSave: (p: QCDataPoint) => Promise<boolean>;
  onSaved: (r: SavedResult) => void;
}

export const MobileInput: React.FC<MobileInputProps> = ({ analystName, onSave, onSaved, ...info }) => {
  const { stats } = info;
  const [text, setText] = useState('');
  const [date, setDate] = useState(localToday);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const value = parseValue(text);
  const z = value !== null && stats.sd > 0 ? (value - stats.mean) / stats.sd : null;
  const level = z === null ? 0 : Math.abs(z) > 3 ? 3 : Math.abs(z) > 2 ? 2 : 1;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (value === null) {
      setError('Isi hasil pengukuran dengan angka.');
      return;
    }
    setSaving(true);
    setError('');
    const ok = await onSave({
      id: '',
      runNumber: 0,
      date,
      department: info.department,
      sample: info.sample,
      parameter: info.parameter,
      value,
      analyst: analystName,
      notes: notes.trim()
    });
    setSaving(false);
    if (ok) onSaved({ value, date });
    else setError('Belum tersimpan. Periksa sinyal, lalu tekan Simpan lagi.');
  };

  const field = 'w-full h-12 px-4 rounded-xl bg-navy-800 border border-cloud/15 text-base focus:outline-none focus:border-gold-500';

  return (
    <form onSubmit={submit} className="space-y-4">
      <TestHeading {...info} />
      <div>
        <div className="flex items-baseline justify-between mb-1.5 text-sm">
          <label htmlFor="mobile-value" className="font-semibold">Hasil pengukuran</label>
          {stats.sd > 0 && <span className="text-navy-200">Target {num(stats.mean)} ± {num(stats.sd)}</span>}
        </div>
        <div className="flex gap-2">
          {/* Papan angka iPhone tidak punya tanda minus (mis. pour point -12). */}
          <button
            type="button"
            onClick={() => setText((t) => (t.trim().startsWith('-') ? t.trim().slice(1) : `-${t.trim()}`))}
            aria-label="Ganti tanda plus atau minus"
            className="w-14 h-16 rounded-xl bg-navy-800 border border-cloud/15 text-xl font-bold active:bg-cloud/10"
          >
            ±
          </button>
          <input
            id="mobile-value"
            autoFocus
            inputMode="decimal"
            autoComplete="off"
            enterKeyHint="done"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError('');
            }}
            className="flex-1 min-w-0 h-16 px-4 rounded-xl bg-navy-800 border-2 border-gold-500/60 text-3xl font-mono font-bold focus:outline-none focus:border-gold-500"
          />
        </div>
        <p aria-live="polite" className={`min-h-6 mt-2 text-sm font-semibold ${['text-navy-300', 'text-emerald-300', 'text-gold-300', 'text-rose-300'][level]}`}>
          {text.trim() && value === null && text.trim() !== '-' && <span className="text-rose-300">Bukan angka yang valid.</span>}
          {z !== null && `${signed(z)} · ${['', 'dalam batas', 'di luar 2SD, periksa lagi', 'di luar 3SD, periksa lagi angkanya'][level]}`}
        </p>
      </div>
      <button type="submit" disabled={saving || value === null} className="w-full h-14 rounded-2xl bg-gold-500 active:bg-gold-400 text-navy-950 font-display font-bold text-lg disabled:opacity-40">
        {saving ? 'Menyimpan…' : 'Simpan Hasil'}
      </button>
      {error && <p role="alert" className="p-3 rounded-xl bg-rose-500/15 text-sm text-rose-100">{error}</p>}
      <label className="block">
        <span className="block text-sm mb-1.5">Tanggal pengujian</span>
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={field} />
      </label>
      <label className="block">
        <span className="block text-sm mb-1.5">Catatan (opsional)</span>
        <input value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} placeholder="Lot reagen, kondisi alat" className={field} />
      </label>
      <p className="text-sm text-navy-200">Analis: <strong className="text-cloud">{analystName}</strong></p>
    </form>
  );
};
