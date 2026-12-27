import type { FrequencyReminderItem, ItemCode, QCDataPoint } from '../types/sqc';
import { addDays, diffDays } from './parse';
import { paramKey } from './sqcAnalysis';

/**
 * Kalender pengujian QC. Jatuh tempo = uji terakhir + interval frekuensi (rumus yang sama dengan status OVERDUE).
 * - DONE: hasil QC yang sudah tercatat pada tanggal itu.
 * - OVERDUE: sudah lewat jatuh tempo; ditaruh di HARI INI karena harus segera dikerjakan.
 * - PLANNED: jatuh tempo hari ini atau nanti, diulang tiap interval dengan anggapan uji sebelumnya tepat waktu.
 */
export type ScheduleStatus = 'DONE' | 'OVERDUE' | 'PLANNED';

export const SCHEDULE_LABELS: Record<ScheduleStatus, string> = {
  DONE: 'Selesai',
  OVERDUE: 'Terlambat',
  PLANNED: 'Terjadwal'
};

export interface ScheduleEntry {
  date: string;
  status: ScheduleStatus;
  code: string;
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  /** Jatuh tempo asli untuk OVERDUE; null bila belum pernah diuji sama sekali. */
  dueDate: string | null;
  lastTestDate: string | null;
}

/** Jatuh tempo uji berikutnya; null bila belum pernah diuji sama sekali. */
export function nextDueDate(f: Pick<FrequencyReminderItem, 'lastTestDate' | 'baselineDate' | 'intervalDays'>): string | null {
  const reference = f.lastTestDate || f.baselineDate;
  return reference ? addDays(reference, f.intervalDays) : null;
}

/**
 * Tahap pengingat: 3 = H-3 (3 atau 2 hari lagi), 1 = H-1 (besok atau hari ini), null = belum waktunya / sudah lewat.
 * Memakai rentang, bukan hari persis, supaya pengingat tetap terkirim bila server sempat mati pada harinya.
 */
export function reminderStage(due: string | null, today: string): 3 | 1 | null {
  if (!due) return null;
  const left = diffDays(today, due);
  if (left < 0 || left > 3) return null;
  return left > 1 ? 3 : 1;
}

const ORDER: Record<ScheduleStatus, number> = { OVERDUE: 0, PLANNED: 1, DONE: 2 };

/** month: 0–11 */
export function monthRange(year: number, month: number): { from: string; to: string } {
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return { from: iso(new Date(Date.UTC(year, month, 1))), to: iso(new Date(Date.UTC(year, month + 1, 0))) };
}

export function buildSchedule(
  items: FrequencyReminderItem[],
  pointsByParam: Map<string, QCDataPoint[]>,
  itemCodes: ItemCode[],
  range: { from: string; to: string },
  today: string
): ScheduleEntry[] {
  const codes = new Map(itemCodes.map((c) => [paramKey(c.department, c.sample, c.parameter), c.code]));
  const out: ScheduleEntry[] = [];
  const inRange = (d: string) => d >= range.from && d <= range.to;

  for (const it of items) {
    const key = paramKey(it.department, it.sample, it.parameter);
    const push = (date: string, status: ScheduleStatus, dueDate: string | null) => {
      if (!inRange(date)) return;
      out.push({
        date,
        status,
        dueDate,
        code: codes.get(key) || '',
        department: it.department,
        sample: it.sample,
        parameter: it.parameter,
        frequency: it.frequency,
        lastTestDate: it.lastTestDate
      });
    };

    new Set((pointsByParam.get(key) || []).map((p) => p.date)).forEach((d) => push(d, 'DONE', null));

    const due = nextDueDate(it);
    let next: string;
    if (!due || due < today) {
      push(today, 'OVERDUE', due);
      next = addDays(today, it.intervalDays);
    } else {
      next = due;
    }
    // Lompat langsung ke rentang yang ditampilkan, lalu ulangi tiap interval.
    const gap = diffDays(next, range.from);
    if (gap > 0) next = addDays(next, Math.ceil(gap / it.intervalDays) * it.intervalDays);
    for (; next <= range.to; next = addDays(next, it.intervalDays)) push(next, 'PLANNED', next);
  }

  return out.sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      ORDER[a.status] - ORDER[b.status] ||
      a.department.localeCompare(b.department) ||
      a.sample.localeCompare(b.sample) ||
      a.parameter.localeCompare(b.parameter)
  );
}

export const WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

/** Minggu-minggu (Senin–Minggu) dalam satu bulan; null = sel di luar bulan. */
export function monthWeeks(year: number, month: number): (string | null)[][] {
  const { from, to } = monthRange(year, month);
  const lead = (new Date(`${from}T00:00:00Z`).getUTCDay() + 6) % 7;
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = from; d <= to; d = addDays(d, 1)) cells.push(d);
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

export const monthLabel = (year: number, month: number) =>
  new Date(year, month, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
