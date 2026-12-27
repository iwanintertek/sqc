import React, { useMemo, useState } from 'react';
import { ChevronRight, ScanLine, Search } from 'lucide-react';
import { FrequencyReminderItem, ItemCode } from '../../types/sqc';
import { addDays, diffDays, localToday } from '../../utils/parse';
import { buildSchedule } from '../../utils/schedule';

interface MobileHomeProps {
  userName: string;
  loaded: boolean;
  itemCodes: ItemCode[];
  departments: string[];
  frequencyItems: FrequencyReminderItem[];
  onScan: () => void;
  onOpen: (department: string, sample: string, parameter: string) => void;
}

const PAGE = 20;
const DEPT_KEY = 'sqc_mobile_dept';

export const MobileHome: React.FC<MobileHomeProps> = ({ userName, loaded, itemCodes, departments, frequencyItems, onScan, onOpen }) => {
  const [search, setSearch] = useState('');
  const [storedDept, setStoredDept] = useState(() => localStorage.getItem(DEPT_KEY) || '');
  const [limit, setLimit] = useState(PAGE);
  const today = localToday();
  const department = departments.includes(storedDept) ? storedDept : '';

  const chooseDept = (d: string) => {
    localStorage.setItem(DEPT_KEY, d);
    setStoredDept(d);
    setLimit(PAGE);
  };

  // Perlu diuji: terlambat, hari ini, dan 3 hari ke depan.
  const due = useMemo(
    () =>
      buildSchedule(frequencyItems.filter((f) => !department || f.department === department), new Map(), itemCodes, { from: today, to: addDays(today, 3) }, today),
    [frequencyItems, itemCodes, department, today]
  );
  const found = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return itemCodes.filter((c) => {
      const hay = `${c.code} ${c.department} ${c.sample} ${c.parameter}`.toLowerCase();
      return words.every((w) => hay.includes(w)) && (!department || c.department === department);
    });
  }, [search, itemCodes, department]);

  const when = (e: (typeof due)[number]) => {
    if (e.status === 'OVERDUE') return { text: e.dueDate ? `Terlambat ${diffDays(e.dueDate, today)} hari` : 'Belum pernah diuji', cls: 'text-rose-300' };
    const n = diffDays(today, e.date);
    return { text: n === 0 ? 'Hari ini' : n === 1 ? 'Besok' : `${n} hari lagi`, cls: n === 0 ? 'text-gold-300' : 'text-navy-200' };
  };

  const searching = search.trim() !== '';
  const total = searching ? found.length : due.length;

  return (
    <div className="space-y-5">
      <p className="text-sm text-navy-200">Halo, <strong className="text-cloud">{userName}</strong></p>

      <button type="button" onClick={onScan} className="w-full p-5 rounded-2xl bg-gold-500 text-navy-950 flex items-center gap-4 text-left active:bg-gold-400">
        <ScanLine className="w-10 h-10 shrink-0" />
        <span>
          <span className="block font-display font-bold text-xl">Scan Stiker QC</span>
          <span className="block text-sm">Buka grafik dan input hasil</span>
        </span>
      </button>

      <div className="relative">
        <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-navy-300" />
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(PAGE);
          }}
          aria-label="Cari pengujian"
          placeholder="Cari ID, sampel, atau parameter"
          className="w-full h-12 pl-11 pr-3 rounded-xl bg-navy-800 border border-cloud/10 text-base placeholder-navy-400 focus:outline-none focus:border-gold-500"
        />
      </div>

      {departments.length > 1 && (
        <div className="flex gap-2 overflow-x-auto -mx-4 px-4" role="group" aria-label="Filter departemen">
          {['', ...departments].map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={department === d}
              onClick={() => chooseDept(d)}
              className={`h-10 px-4 rounded-full text-sm whitespace-nowrap border ${department === d ? 'bg-cloud text-navy-950 border-cloud font-semibold' : 'border-cloud/20 text-navy-200'}`}
            >
              {d || 'Semua'}
            </button>
          ))}
        </div>
      )}

      <section>
        <h2 className="font-display font-bold text-base mb-2">{searching ? `Hasil pencarian (${total})` : `Perlu diuji (${total})`}</h2>
        {!loaded ? (
          <p className="py-6 text-center text-sm text-navy-300">Memuat data…</p>
        ) : total === 0 ? (
          <p className="py-6 text-center text-sm text-navy-300">
            {searching ? 'Tidak ada pengujian yang cocok.' : 'Tidak ada uji yang jatuh tempo sampai 3 hari ke depan.'}
          </p>
        ) : (
          <ul className="rounded-2xl bg-navy-800 divide-y divide-cloud/10 overflow-hidden">
            {(searching ? found.map((c) => ({ item: c, note: null })) : due.map((e) => ({ item: e, note: when(e) }))).slice(0, limit).map(({ item, note }) => (
              <li key={item.code}>
                <button type="button" onClick={() => onOpen(item.department, item.sample, item.parameter)} className="w-full px-4 py-3 flex items-center gap-3 text-left active:bg-cloud/5">
                  <span className="flex-1 min-w-0">
                    <span className="block text-base font-semibold leading-snug">{item.parameter}</span>
                    <span className="block text-sm text-navy-300">{item.department} · {item.sample}</span>
                    <span className="block text-xs text-navy-300 mt-0.5">
                      <span className="font-mono">{item.code}</span>
                      {note && <span className={`font-semibold ${note.cls}`}> · {note.text}</span>}
                    </span>
                  </span>
                  <ChevronRight className="w-5 h-5 text-navy-400 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {total > limit && (
          <button type="button" onClick={() => setLimit((l) => l + 40)} className="w-full h-12 mt-2 rounded-xl text-sm font-semibold text-gold-300 active:bg-cloud/5">
            Tampilkan {total - limit} lainnya
          </button>
        )}
      </section>
    </div>
  );
};
