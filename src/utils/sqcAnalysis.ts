import {
  QCDataPoint,
  BaselineLimit,
  AnalysisItem,
  ItemCode,
  QCStats,
  SystemStatus,
  WestgardRuleViolation,
  FrequencyReminderItem
} from '../types/sqc';
import { calculateQCStats, checkWestgardRules, evaluateSystemStatus } from './statistics';

/**
 * Logika analisis SQC bersama: dipakai oleh front-end (App.tsx) dan server (server.ts → hub-api)
 * supaya status Westgard & OVERDUE dihitung dengan rumus yang sama persis.
 */

export interface ParameterCombination {
  department: string;
  sample: string;
  parameter: string;
}

export interface SQCDataset {
  baselineLimits: BaselineLimit[];
  dailyPoints: QCDataPoint[];
  analysisList: AnalysisItem[];
  itemCodes: ItemCode[];
}

export const paramKey = (department: string, sample: string, parameter: string) =>
  `${department}__${sample}__${parameter}`;

/** Semua kombinasi Departemen/Sample/Parameter dari Analysis List + Daily + Baseline */
export function buildParameterCombinations(
  analysisList: AnalysisItem[],
  dailyPoints: QCDataPoint[],
  baselineLimits: BaselineLimit[]
): ParameterCombination[] {
  const map = new Map<string, ParameterCombination>();
  const add = (c: ParameterCombination) => {
    const key = paramKey(c.department, c.sample, c.parameter);
    if (!map.has(key)) map.set(key, { department: c.department, sample: c.sample, parameter: c.parameter });
  };
  analysisList.forEach(add);
  dailyPoints.forEach(add);
  baselineLimits.forEach(add);
  return Array.from(map.values());
}

/** Statistik untuk satu parameter: pakai baseline (mean/SD) jika ada, jika tidak hitung dari data harian */
export function getStatsForParam(
  baselineLimits: BaselineLimit[],
  dailyPoints: QCDataPoint[],
  dept: string,
  sample: string,
  param: string
): QCStats {
  const baseline = baselineLimits.find(
    (b) => b.department === dept && b.sample === sample && b.parameter === param
  );

  const points = dailyPoints.filter(
    (d) => d.department === dept && d.sample === sample && d.parameter === param
  );
  const pointValues = points.map((p) => p.value);

  if (baseline && baseline.mean !== 0 && baseline.sd !== 0) {
    const mean = baseline.mean;
    const sd = baseline.sd;
    const cv = baseline.cv || (mean !== 0 ? (sd / mean) * 100 : 0);
    const min = pointValues.length > 0 ? Math.min(...pointValues) : mean - 2 * sd;
    const max = pointValues.length > 0 ? Math.max(...pointValues) : mean + 2 * sd;

    return {
      count: pointValues.length,
      mean: Number(mean.toFixed(4)),
      sd: Number(sd.toFixed(4)),
      cv: Number(cv.toFixed(2)),
      ucl: Number((mean + 3 * sd).toFixed(4)),
      uwl: Number((mean + 2 * sd).toFixed(4)),
      ucl1sd: Number((mean + 1 * sd).toFixed(4)),
      cl: Number(mean.toFixed(4)),
      lcl1sd: Number((mean - 1 * sd).toFixed(4)),
      lwl: Number((mean - 2 * sd).toFixed(4)),
      lcl: Number((mean - 3 * sd).toFixed(4)),
      min: Number(min.toFixed(4)),
      max: Number(max.toFixed(4))
    };
  }

  return calculateQCStats(pointValues);
}

/** Interval hari dari teks frekuensi (Weekly / 2 Weeks / Monthly / When used) */
export function frequencyToIntervalDays(freqStr: string): number {
  let intervalDays = 30; // default Monthly
  const lowerFreq = freqStr.toLowerCase();
  if (lowerFreq.includes('week') && !lowerFreq.includes('2')) {
    intervalDays = 7;
  } else if (lowerFreq.includes('2 week') || lowerFreq.includes('bi-week')) {
    intervalDays = 14;
  } else if (lowerFreq.includes('month')) {
    intervalDays = 30;
  } else if (lowerFreq.includes('when used') || lowerFreq.includes('setiap')) {
    intervalDays = 60;
  }
  return intervalDays;
}

/** Pengingat frekuensi pengujian (OVERDUE / ON_SCHEDULE) */
export function buildFrequencyItems(
  combos: ParameterCombination[],
  analysisList: AnalysisItem[],
  dailyPointsByParam: Map<string, QCDataPoint[]>,
  baselineLimits: BaselineLimit[],
  now: number = Date.now()
): FrequencyReminderItem[] {
  const baselineDates = new Map(
    baselineLimits.map((b) => [paramKey(b.department, b.sample, b.parameter), b.lastDate || null])
  );
  return combos.map((c) => {
    const foundFreq = analysisList.find(
      (a) => a.department === c.department && a.sample === c.sample && a.parameter === c.parameter
    );
    const freqStr = foundFreq ? foundFreq.frequency : 'Monthly';
    const intervalDays = frequencyToIntervalDays(freqStr);

    const pts = dailyPointsByParam.get(paramKey(c.department, c.sample, c.parameter)) || [];

    const baselineDate = baselineDates.get(paramKey(c.department, c.sample, c.parameter)) || null;
    let lastTestDate: string | null = null;
    let daysSinceLastTest: number | null = null;
    let isOverdue = false;
    let status: FrequencyReminderItem['status'] = 'NO_DATA';

    if (pts.length > 0) {
      const sorted = [...pts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      lastTestDate = sorted[0].date;
      const testTime = new Date(lastTestDate).getTime();
      daysSinceLastTest = Math.max(0, Math.floor((now - testTime) / (1000 * 60 * 60 * 24)));
      if (daysSinceLastTest > intervalDays) {
        isOverdue = true;
        status = 'OVERDUE';
      } else {
        isOverdue = false;
        status = 'ON_SCHEDULE';
      }
    } else {
      // Belum ada hasil harian: sampel yang baru didaftarkan dihitung dari tanggal penetapan batas awalnya.
      const age = baselineDate ? Math.floor((now - new Date(baselineDate).getTime()) / (1000 * 60 * 60 * 24)) : Infinity;
      isOverdue = age > intervalDays;
      status = isOverdue ? 'OVERDUE' : 'ON_SCHEDULE';
    }

    return {
      department: c.department,
      sample: c.sample,
      parameter: c.parameter,
      frequency: freqStr,
      intervalDays,
      lastTestDate,
      baselineDate,
      daysSinceLastTest,
      isOverdue,
      status
    };
  });
}

export interface ParameterAnalysis extends ParameterCombination {
  key: string;
  stats: QCStats;
  points: QCDataPoint[];
  allViolations: WestgardRuleViolation[];
  pointViolations: Map<number, WestgardRuleViolation[]>;
  /** Status berdasarkan 3 titik terakhir (sama dengan panel samping aplikasi) */
  systemStatus: SystemStatus;
  frequency: FrequencyReminderItem;
}

/** Analisis lengkap seluruh parameter (dipakai server untuk notifikasi & ringkasan) */
export function analyzeDataset(dataset: SQCDataset, now: number = Date.now()): ParameterAnalysis[] {
  const { baselineLimits, dailyPoints, analysisList } = dataset;
  const combos = buildParameterCombinations(analysisList, dailyPoints, baselineLimits);
  const byParam = new Map<string, QCDataPoint[]>();
  combos.forEach((c) => byParam.set(paramKey(c.department, c.sample, c.parameter), []));
  dailyPoints.forEach((d) => byParam.get(paramKey(d.department, d.sample, d.parameter))?.push(d));
  const freqItems = buildFrequencyItems(combos, analysisList, byParam, baselineLimits, now);

  return combos.map((c, i) => {
    const key = paramKey(c.department, c.sample, c.parameter);
    const points = byParam.get(key) || [];
    const stats = getStatsForParam(baselineLimits, dailyPoints, c.department, c.sample, c.parameter);
    const { pointViolations, allViolations } = checkWestgardRules(points, stats);
    return {
      ...c,
      key,
      stats,
      points,
      allViolations,
      pointViolations,
      systemStatus: evaluateSystemStatus(points.length, pointViolations),
      frequency: freqItems[i]
    };
  });
}
