import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, FlaskConical, Plus, Printer, Search, Trash2, X } from 'lucide-react';
import { AnalysisItem, BaselineLimit, ItemCode, QCDataPoint } from '../../types/sqc';
import { BASELINE_MAX, BASELINE_MIN, baselineProblem, calculateQCStats } from '../../utils/statistics';
import { localToday, parseValue } from '../../utils/parse';
import { paramKey } from '../../utils/sqcAnalysis';
import { downloadSticker, downloadStickerSheet, itemQrDataUrl } from '../../utils/stickers';

interface SampleRegistrationTabProps {
  itemCodes: ItemCode[];
  analysisList: AnalysisItem[];
  baselineLimits: BaselineLimit[];
  dailyPointsByParam: Map<string, QCDataPoint[]>;
  onChanged: () => Promise<unknown>;
}

const FREQUENCIES = [
  { value: 'Weekly', label: 'Mingguan (7 hari)' },
  { value: '2 Weeks', label: 'Dua mingguan (14 hari)' },
  { value: 'Monthly', label: 'Bulanan (30 hari)' },
  { value: 'When used', label: 'Saat dipakai (maks. 60 hari)' }
];
const PAGE = 25;

interface Run {
  date: string;
  value: string;
}
const emptyRuns = (): Run[] => Array.from({ length: BASELINE_MIN }, () => ({ date: localToday(), value: '' }));
const num = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
const inputCls =
  'w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs placeholder-navy-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500';
const unique = (list: string[]) => Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block">
    <span className="block text-xs font-medium text-navy-300 mb-1.5">{label}</span>
    {children}
  </label>
);

export const SampleRegistrationTab: React.FC<SampleRegistrationTabProps> = ({
  itemCodes,
  analysisList,
  baselineLimits,
  dailyPointsByParam,
  onChanged
}) => {
  const [department, setDepartment] = useState('');
  const [sample, setSample] = useState('');
  const [parameter, setParameter] = useState('');
  const [frequency, setFrequency] = useState('Monthly');
  const [units, setUnits] = useState('');
  const [testMethod, setTestMethod] = useState('');
  const [equipmentId, setEquipmentId] = useState('');
  const [runs, setRuns] = useState<Run[]>(emptyRuns);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState<ItemCode | null>(null);
  const [qr, setQr] = useState('');

  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [listError, setListError] = useState('');

  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const departments = unique(itemCodes.map((c) => c.department));
  const samples = unique(itemCodes.filter((c) => same(c.department, department)).map((c) => c.sample));
  const parameters = unique(itemCodes.map((c) => c.parameter));

  const filled = runs.filter((r) => r.value.trim());
  const parsed = filled.map((r) => parseValue(r.value));
  const values = parsed.filter((v): v is number => v !== null);
  const stats = calculateQCStats(values);
  const problem = parsed.includes(null) ? 'Ada hasil pengujian yang bukan angka.' : baselineProblem(values);

  const items = useMemo(() => {
    const baselines = new Map(baselineLimits.map((b) => [paramKey(b.department, b.sample, b.parameter), b]));
    const analysis = new Map(analysisList.map((a) => [paramKey(a.department, a.sample, a.parameter), a]));
    // ID terbaru di atas.
    return [...itemCodes].reverse().map((c) => {
      const key = paramKey(c.department, c.sample, c.parameter);
      return { ...c, baseline: baselines.get(key), analysis: analysis.get(key), hasResults: !!dailyPointsByParam.get(key)?.length };
    });
  }, [itemCodes, baselineLimits, analysisList, dailyPointsByParam]);

  const shown = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((i) => {
      const hay = `${i.code} ${i.department} ${i.sample} ${i.parameter}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, search]);

  useEffect(() => {
    let live = true;
    setQr('');
    if (created) itemQrDataUrl(created.code).then((url) => live && setQr(url));
    return () => {
      live = false;
    };
  }, [created]);

  const setRun = (i: number, patch: Partial<Run>) => setRuns((list) => list.map((r, k) => (k === i ? { ...r, ...patch } : r)));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (problem) {
      setError(problem);
      return;
    }
    setSaving(true);
    setError('');
    setCreated(null);
    try {
      const res = await fetch('/api/samples', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ department, sample, parameter, frequency, units, testMethod, equipmentId, baseline: filled })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Gagal menyimpan registrasi.');
      setCreated(json.item);
      // Departemen & sampel dibiarkan: satu sampel biasanya punya beberapa parameter.
      setDepartment(json.item.department);
      setSample(json.item.sample);
      setParameter('');
      setUnits('');
      setTestMethod('');
      setEquipmentId('');
      setRuns(emptyRuns());
      await onChanged();
    } catch (err: any) {
      setError(err?.message || 'Gagal menyimpan registrasi.');
    } finally {
      setSaving(false);
    }
  };

  const completeBaseline = (i: (typeof items)[number]) => {
    setDepartment(i.department);
    setSample(i.sample);
    setParameter(i.parameter);
    setFrequency(i.analysis?.frequency || 'Monthly');
    setUnits(i.analysis?.units || '');
    setTestMethod(i.analysis?.testMethod || '');
    setEquipmentId(i.analysis?.equipmentId || '');
    setCreated(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (i: ItemCode) => {
    if (!window.confirm(`Hapus registrasi ${i.code} (${i.sample} – ${i.parameter}) beserta data penetapan awalnya? Stikernya tidak akan berlaku lagi.`)) return;
    setListError('');
    try {
      const res = await fetch(`/api/samples/${i.code}`, { method: 'DELETE' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Gagal menghapus registrasi.');
      if (created?.code === i.code) setCreated(null);
      await onChanged();
    } catch (err: any) {
      setListError(err?.message || 'Gagal menghapus registrasi.');
    }
  };

  const limits = [
    { label: '±1 SD', low: stats.lcl1sd, high: stats.ucl1sd, cls: 'text-emerald-300' },
    { label: '±2 SD', low: stats.lwl, high: stats.uwl, cls: 'text-gold-300' },
    { label: '±3 SD', low: stats.lcl, high: stats.ucl, cls: 'text-rose-300' }
  ];
  const freqOptions = FREQUENCIES.some((f) => f.value === frequency) ? FREQUENCIES : [{ value: frequency, label: frequency }, ...FREQUENCIES];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {created && (
        <div className="glass-card rounded-2xl p-5 border border-emerald-500/40 shadow-xl flex flex-wrap items-center gap-5">
          {qr && <img src={qr} alt={`QR ${created.code}`} className="w-28 h-28 rounded-lg bg-white" />}
          <div className="flex-1 min-w-56">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" /> Terdaftar dengan ID
            </p>
            <p className="font-mono font-bold text-2xl text-cloud">{created.code}</p>
            <p className="text-xs text-navy-300 mt-1">
              {created.department} · {created.sample} · {created.parameter}
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadSticker(created)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950"
          >
            <Printer className="w-4 h-4" /> Unduh Stiker
          </button>
        </div>
      )}

      <form onSubmit={submit} className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl space-y-6">
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-display font-bold text-base text-cloud">
            <FlaskConical className="w-5 h-5 text-gold-400" /> 1. Identitas Sampel
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Field label="Departemen Lab">
              <input list="reg-dept" value={department} onChange={(e) => setDepartment(e.target.value)} required maxLength={120} placeholder="Pilih atau ketik baru" className={inputCls} />
            </Field>
            <Field label="Sampel / Control Material">
              <input list="reg-sample" value={sample} onChange={(e) => setSample(e.target.value)} required maxLength={200} placeholder="Pilih atau ketik baru" className={inputCls} />
            </Field>
            <Field label="Parameter Pengujian">
              <input list="reg-param" value={parameter} onChange={(e) => setParameter(e.target.value)} required maxLength={200} placeholder="Pilih atau ketik baru" className={inputCls} />
            </Field>
            <Field label="Frekuensi Pengujian">
              <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className={inputCls}>
                {freqOptions.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Satuan (opsional)">
              <input value={units} onChange={(e) => setUnits(e.target.value)} maxLength={40} placeholder="mg/L" className={inputCls} />
            </Field>
            <Field label="Metode Uji (opsional)">
              <input value={testMethod} onChange={(e) => setTestMethod(e.target.value)} maxLength={200} placeholder="ASTM D4294" className={inputCls} />
            </Field>
            <Field label="ID Alat (opsional)">
              <input value={equipmentId} onChange={(e) => setEquipmentId(e.target.value)} maxLength={200} className={inputCls} />
            </Field>
          </div>
          <datalist id="reg-dept">{departments.map((d) => <option key={d} value={d} />)}</datalist>
          <datalist id="reg-sample">{samples.map((d) => <option key={d} value={d} />)}</datalist>
          <datalist id="reg-param">{parameters.map((d) => <option key={d} value={d} />)}</datalist>
        </section>

        <section className="space-y-4 pt-5 border-t border-cloud/10">
          <div>
            <h2 className="font-display font-bold text-base text-cloud">2. Data Penetapan Awal</h2>
            <p className="text-xs text-navy-400 mt-0.5">
              Isi {BASELINE_MIN}–{BASELINE_MAX} hasil pengujian. Mean dan SD dari data ini menjadi batas kendali tetap.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              {runs.map((r, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 text-right text-xs font-mono text-navy-400">{i + 1}</span>
                  <input type="date" required max={localToday()} value={r.date} onChange={(e) => setRun(i, { date: e.target.value })} aria-label={`Tanggal pengujian ${i + 1}`} className={`${inputCls} !w-36`} />
                  <input inputMode="decimal" value={r.value} onChange={(e) => setRun(i, { value: e.target.value })} aria-label={`Hasil pengujian ${i + 1}`} placeholder="Hasil" className={`${inputCls} flex-1 font-mono`} />
                  <button
                    type="button"
                    disabled={runs.length <= BASELINE_MIN}
                    onClick={() => setRuns((list) => list.filter((_, k) => k !== i))}
                    aria-label={`Hapus baris ${i + 1}`}
                    className="p-1.5 rounded-lg text-navy-400 hover:text-rose-300 disabled:opacity-30"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {runs.length < BASELINE_MAX && (
                <button
                  type="button"
                  onClick={() => setRuns((list) => [...list, { date: list[list.length - 1].date, value: '' }])}
                  className="ml-7 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gold-300 hover:bg-gold-500/10"
                >
                  <Plus className="w-4 h-4" /> Tambah hasil ({runs.length}/{BASELINE_MAX})
                </button>
              )}
            </div>

            <div className="rounded-xl bg-navy-900/70 border border-cloud/10 p-4 text-xs h-fit">
              {problem ? (
                <p className="text-navy-300">
                  {values.length < BASELINE_MIN && !parsed.includes(null)
                    ? `Batas kendali dihitung setelah ${BASELINE_MIN} hasil terisi (baru ${values.length}).`
                    : problem}
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-2 pb-3 mb-3 border-b border-cloud/10">
                    {[['Mean', num(stats.mean)], ['SD', num(stats.sd)], ['CV', `${num(stats.cv)}%`]].map(([l, v]) => (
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
                          <td className="py-1">{l.label}</td><td className="text-right">{num(l.low)}</td><td className="text-right">{num(l.high)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          </div>
        </section>

        {error && (
          <p role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </p>
        )}
        <div className="flex justify-end">
          <button type="submit" disabled={saving || !!problem} className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-40">
            {saving ? 'Menyimpan…' : 'Daftarkan & Buat ID'}
          </button>
        </div>
      </form>

      <div className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display font-bold text-base text-cloud flex-1">Daftar ID QC ({shown.length})</h2>
          <div className="relative">
            <Search className="w-4 h-4 text-navy-400 absolute left-3 top-2" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setLimit(PAGE); }} placeholder="Cari ID, sampel, parameter" aria-label="Cari ID QC" className={`${inputCls} !pl-9 !w-64`} />
          </div>
          <button
            type="button"
            disabled={!shown.length}
            onClick={() => downloadStickerSheet(shown)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-cloud/5 hover:bg-cloud/10 text-cloud border border-cloud/10 disabled:opacity-40"
          >
            <Printer className="w-4 h-4" /> Stiker A4 ({shown.length})
          </button>
        </div>
        {listError && <p role="alert" className="text-xs text-rose-300">{listError}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-navy-400 border-b border-cloud/10">
              <tr>{['ID', 'Departemen', 'Sampel', 'Parameter', 'Frekuensi', 'Mean', 'SD', ''].map((h, i) => <th key={i} className="font-medium py-2 pr-3">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-cloud/5">
              {shown.slice(0, limit).map((i) => (
                <tr key={i.code}>
                  <td className="py-2 pr-3 font-mono font-semibold text-gold-300 whitespace-nowrap">{i.code}</td>
                  <td className="pr-3 text-navy-200">{i.department}</td>
                  <td className="pr-3 text-navy-200">{i.sample}</td>
                  <td className="pr-3 text-cloud">{i.parameter}{i.analysis?.units && <span className="text-navy-400"> ({i.analysis.units})</span>}</td>
                  <td className="pr-3 text-navy-200 whitespace-nowrap">{i.analysis?.frequency || '-'}</td>
                  {i.baseline ? (
                    <>
                      <td className="pr-3 font-mono text-navy-200">{num(i.baseline.mean)}</td>
                      <td className="pr-3 font-mono text-navy-200">{num(i.baseline.sd)}</td>
                    </>
                  ) : (
                    <td colSpan={2} className="pr-3">
                      <button type="button" onClick={() => completeBaseline(i)} className="text-gold-300 hover:underline whitespace-nowrap">Isi data awal</button>
                    </td>
                  )}
                  <td className="text-right whitespace-nowrap">
                    <button type="button" onClick={() => downloadSticker(i)} title="Unduh stiker" aria-label={`Unduh stiker ${i.code}`} className="p-1.5 rounded-lg text-navy-300 hover:text-cloud hover:bg-cloud/10">
                      <Printer className="w-4 h-4" />
                    </button>
                    {!i.hasResults && (
                      <button type="button" onClick={() => remove(i)} title="Hapus registrasi" aria-label={`Hapus registrasi ${i.code}`} className="p-1.5 rounded-lg text-navy-300 hover:text-rose-300 hover:bg-rose-500/10">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {shown.length > limit && (
          <button type="button" onClick={() => setLimit((l) => l + 100)} className="w-full py-2 rounded-xl text-xs text-navy-200 bg-cloud/5 hover:bg-cloud/10">
            Tampilkan lebih banyak ({shown.length - limit} lagi)
          </button>
        )}
      </div>
    </div>
  );
};
