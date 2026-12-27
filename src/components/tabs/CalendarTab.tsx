import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileSpreadsheet, FileText, LineChart, PlusCircle } from 'lucide-react';
import { FrequencyReminderItem, ItemCode, QCDataPoint } from '../../types/sqc';
import { localToday } from '../../utils/parse';
import { buildSchedule, longDate, monthLabel, monthRange, monthWeeks, SCHEDULE_LABELS, ScheduleEntry, ScheduleStatus, WEEKDAYS } from '../../utils/schedule';
import { exportScheduleExcel, exportSchedulePDF } from '../../utils/scheduleExport';

interface CalendarTabProps {
  frequencyItems: FrequencyReminderItem[];
  dailyPointsByParam: Map<string, QCDataPoint[]>;
  itemCodes: ItemCode[];
  departments: string[];
  canExport: boolean;
  onNavigateToInput?: (department: string, sample: string, parameter: string) => void;
  /** Tampilan HP: buka layar pengujian (grafik + tombol input). */
  onOpenTest?: (department: string, sample: string, parameter: string) => void;
}

const STATUSES: ScheduleStatus[] = ['OVERDUE', 'PLANNED', 'DONE'];
const STYLE: Record<ScheduleStatus, { dot: string; chip: string }> = {
  OVERDUE: { dot: 'bg-rose-500', chip: 'bg-rose-500/20 text-rose-200' },
  PLANNED: { dot: 'bg-gold-500', chip: 'bg-gold-500/15 text-gold-200' },
  DONE: { dot: 'bg-emerald-500', chip: 'bg-emerald-500/15 text-emerald-200' }
};
const MAX_CHIPS = 3;
const btn = 'whitespace-nowrap flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-cloud/5 hover:bg-cloud/10 text-cloud border border-cloud/10 disabled:opacity-40';

export const CalendarTab: React.FC<CalendarTabProps> = ({ frequencyItems, dailyPointsByParam, itemCodes, departments, canExport, onNavigateToInput, onOpenTest }) => {
  const today = localToday();
  const [view, setView] = useState(() => ({ year: Number(today.slice(0, 4)), month: Number(today.slice(5, 7)) - 1 }));
  const [selected, setSelected] = useState(today);
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState<ScheduleStatus | ''>('');
  const [exporting, setExporting] = useState(false);

  const all = useMemo(
    () =>
      buildSchedule(
        frequencyItems.filter((f) => !department || f.department === department),
        dailyPointsByParam,
        itemCodes,
        monthRange(view.year, view.month),
        today
      ),
    [frequencyItems, dailyPointsByParam, itemCodes, department, view, today]
  );
  const entries = useMemo(() => all.filter((e) => !status || e.status === status), [all, status]);
  const byDay = useMemo(() => {
    const map = new Map<string, ScheduleEntry[]>();
    entries.forEach((e) => {
      const list = map.get(e.date);
      if (list) list.push(e);
      else map.set(e.date, [e]);
    });
    return map;
  }, [entries]);

  const goTo = (year: number, month: number) => {
    const d = new Date(year, month, 1);
    const next = { year: d.getFullYear(), month: d.getMonth() };
    const { from, to } = monthRange(next.year, next.month);
    setView(next);
    setSelected(today >= from && today <= to ? today : from);
  };

  const download = async (kind: 'pdf' | 'excel') => {
    setExporting(true);
    try {
      const input = {
        ...view,
        entries,
        filterLabel: `${department || 'Semua departemen'}${status ? `, ${SCHEDULE_LABELS[status]}` : ''}`
      };
      if (kind === 'pdf') exportSchedulePDF(input);
      else await exportScheduleExcel(input);
    } catch (e) {
      console.error('Gagal mengunduh kalender:', e);
      alert('Gagal membuat file kalender. Coba lagi.');
    } finally {
      setExporting(false);
    }
  };

  const dayList = useRef<HTMLElement>(null);
  const selectDay = (date: string) => {
    setSelected(date);
    // Di HP daftar harian ada di bawah kalender; gulir supaya terlihat.
    if (window.innerWidth < 640) dayList.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const dayEntries = byDay.get(selected) || [];

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-4 border border-cloud/10 shadow-xl flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => goTo(view.year, view.month - 1)} aria-label="Bulan sebelumnya" className="p-2 rounded-lg text-navy-200 hover:bg-cloud/10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="w-44 text-center font-display font-bold text-lg text-cloud">{monthLabel(view.year, view.month)}</h2>
          <button type="button" onClick={() => goTo(view.year, view.month + 1)} aria-label="Bulan berikutnya" className="p-2 rounded-lg text-navy-200 hover:bg-cloud/10">
            <ChevronRight className="w-5 h-5" />
          </button>
          <button type="button" onClick={() => goTo(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1)} className={btn}>Hari ini</button>
        </div>
        <select value={department} onChange={(e) => setDepartment(e.target.value)} aria-label="Filter departemen" className="px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs">
          <option value="">Semua departemen</option>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={status === s}
              onClick={() => setStatus(status === s ? '' : s)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border ${status === s ? 'border-gold-500 bg-gold-500/15 text-cloud' : 'border-cloud/10 text-navy-200 hover:bg-cloud/5'}`}
            >
              <span className={`w-2 h-2 rounded-full ${STYLE[s].dot}`} />
              {SCHEDULE_LABELS[s]} {all.filter((e) => e.status === s).length}
            </button>
          ))}
        </div>
        {canExport && (
          <div className="flex gap-2 ml-auto">
            <button type="button" disabled={exporting} onClick={() => download('pdf')} className={btn}><FileText className="w-4 h-4" /> Unduh PDF</button>
            <button type="button" disabled={exporting} onClick={() => download('excel')} className={btn}><FileSpreadsheet className="w-4 h-4" /> Unduh Excel</button>
          </div>
        )}
      </div>

      <div className="flex flex-col xl:flex-row gap-5 items-start">
        <div className="glass-card rounded-2xl p-2 sm:p-3 border border-cloud/10 shadow-xl flex-1 w-full min-w-0">
          <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-navy-300 pb-2">
            {WEEKDAYS.map((d) => <div key={d}><span className="sm:hidden">{d.slice(0, 3)}</span><span className="hidden sm:inline">{d}</span></div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {monthWeeks(view.year, view.month).flat().map((date, i) => {
              if (!date) return <div key={i} />;
              const list = byDay.get(date) || [];
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => selectDay(date)}
                  aria-label={`${longDate(date)}, ${list.length} pengujian`}
                  aria-pressed={selected === date}
                  className={`min-h-16 sm:min-h-28 p-1 sm:p-1.5 rounded-lg border text-left flex flex-col gap-0.5 min-w-0 transition-colors
                    ${selected === date ? 'border-gold-500 bg-gold-500/10' : 'border-cloud/5 bg-navy-900/50 hover:border-cloud/25'}`}
                >
                  <span className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full ${date === today ? 'bg-gold-500 text-navy-950' : 'text-navy-200'}`}>
                    {Number(date.slice(8))}
                  </span>
                  {/* Layar kecil: titik + jumlah; layar lebar: nama parameter */}
                  <span className="sm:hidden flex flex-wrap gap-x-1.5 text-[10px] text-navy-200">
                    {STATUSES.map((s) => {
                      const n = list.filter((e) => e.status === s).length;
                      return n ? <span key={s} className="flex items-center gap-0.5"><span className={`w-1.5 h-1.5 rounded-full ${STYLE[s].dot}`} />{n}</span> : null;
                    })}
                  </span>
                  <span className="hidden sm:flex flex-col gap-0.5 min-w-0 w-full">
                    {list.slice(0, MAX_CHIPS).map((e, k) => (
                      <span key={k} className={`block truncate px-1 py-0.5 rounded text-[10px] ${STYLE[e.status].chip}`}>{e.parameter}</span>
                    ))}
                    {list.length > MAX_CHIPS && <span className="text-[10px] text-navy-300 px-1">+{list.length - MAX_CHIPS} lainnya</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside ref={dayList} className="scroll-mt-20 glass-card rounded-2xl p-4 border border-cloud/10 shadow-xl w-full xl:w-80 shrink-0">
          <h3 className="font-display font-semibold text-sm text-cloud">{longDate(selected)}</h3>
          <p className="text-xs text-navy-400 mb-3">{dayEntries.length ? `${dayEntries.length} pengujian` : 'Tidak ada pengujian.'}</p>
          <ul className="space-y-2 max-h-[34rem] overflow-y-auto">
            {dayEntries.map((e) => (
              <li key={`${e.status}-${e.code}`} className="p-3 rounded-xl bg-navy-900/60 border border-cloud/5 text-xs space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <strong className="text-cloud">{e.parameter}</strong>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${STYLE[e.status].chip}`}>{SCHEDULE_LABELS[e.status]}</span>
                </div>
                <p className="text-navy-300">{e.department} · {e.sample}</p>
                <p className="text-navy-400"><span className="font-mono">{e.code}</span> · {e.frequency}</p>
                {e.status === 'OVERDUE' && <p className="text-rose-300">{e.dueDate ? `Jatuh tempo ${e.dueDate}` : 'Belum pernah diuji'}</p>}
                {onOpenTest && (
                  <button type="button" onClick={() => onOpenTest(e.department, e.sample, e.parameter)} className="w-full h-11 mt-1 flex items-center justify-center gap-1.5 rounded-lg text-sm font-semibold text-gold-300 bg-gold-500/10">
                    <LineChart className="w-4 h-4" /> Buka pengujian
                  </button>
                )}
                {e.status !== 'DONE' && onNavigateToInput && (
                  <button type="button" onClick={() => onNavigateToInput(e.department, e.sample, e.parameter)} className="flex items-center gap-1 pt-1 font-semibold text-gold-300 hover:underline">
                    <PlusCircle className="w-3.5 h-3.5" /> Input hasil
                  </button>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
};
