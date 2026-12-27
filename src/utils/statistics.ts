import { QCStats, WestgardRuleViolation, SystemStatus } from '../types/sqc';

/**
 * Menghitung parameter statistik kendali mutu (SQC)
 * Menggunakan sample standard deviation (pembagi n - 1)
 */
export function calculateQCStats(values: number[]): QCStats {
  const count = values.length;

  if (count === 0) {
    return {
      count: 0,
      mean: 0,
      sd: 0,
      cv: 0,
      ucl: 0,
      uwl: 0,
      ucl1sd: 0,
      cl: 0,
      lcl1sd: 0,
      lwl: 0,
      lcl: 0,
      min: 0,
      max: 0
    };
  }

  const sum = values.reduce((acc, val) => acc + val, 0);
  const mean = sum / count;

  let sd = 0;
  if (count > 1) {
    const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (count - 1);
    sd = Math.sqrt(variance);
  }

  const cv = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;
  const min = Math.min(...values);
  const max = Math.max(...values);

  return {
    count,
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

/** Jumlah pengujian untuk menetapkan batas kendali awal. */
export const BASELINE_MIN = 3;
export const BASELINE_MAX = 10;

/** Alasan data penetapan awal belum bisa dipakai, atau null bila sudah layak. */
export function baselineProblem(values: number[], max = BASELINE_MAX): string | null {
  if (values.length < BASELINE_MIN || values.length > max) {
    return `Data penetapan awal harus ${BASELINE_MIN}–${max} hasil pengujian.`;
  }
  // Mean/SD disimpan 4 desimal dan nilai 0 dianggap "belum ada batas" oleh getStatsForParam.
  const { mean, sd } = calculateQCStats(values);
  if (sd === 0) return 'SD bernilai 0 (semua hasil sama atau selisihnya < 0,0001), sehingga batas 1SD–3SD tidak dapat dibuat.';
  if (mean === 0) return 'Mean bernilai 0, sehingga batas kendali tidak dapat dibuat.';
  return null;
}

/**
 * Menghitung nilai Z-Score penyimpangan SD
 */
export function calculateZScore(value: number, mean: number, sd: number): number {
  if (sd === 0) return 0;
  return Number(((value - mean) / sd).toFixed(2));
}

/**
 * Mesin Evaluasi Multi-Aturan Westgard
 * 1. 1-3s (Rejection): 1 titik melebihi Mean ± 3SD
 * 2. 2-2s (Rejection): 2 titik berurutan sama-sama > +2SD atau < -2SD
 * 3. R-4s (Rejection): Selisih 2 titik berurutan > 4SD (satu > +2SD, satu < -2SD)
 * 4. 4-1s (Warning): 4 titik berurutan pada sisi yang sama melebihi ±1SD
 * 5. 10-x (Warning): 10 titik berurutan berada di satu sisi garis Mean
 */
export function checkWestgardRules(
  dataPoints: { value: number; date: string; runNumber?: number; analyst?: string }[],
  stats: QCStats
): {
  pointViolations: Map<number, WestgardRuleViolation[]>;
  allViolations: WestgardRuleViolation[];
} {
  const pointViolations = new Map<number, WestgardRuleViolation[]>();
  const allViolations: WestgardRuleViolation[] = [];

  if (!stats || stats.sd === 0 || dataPoints.length === 0) {
    return { pointViolations, allViolations };
  }

  const zScores = dataPoints.map((dp) => (dp.value - stats.mean) / stats.sd);

  for (let i = 0; i < dataPoints.length; i++) {
    const currentZ = zScores[i];
    const currentPoint = dataPoints[i];
    const runNum = currentPoint.runNumber ?? i + 1;
    const violationsForPoint: WestgardRuleViolation[] = [];

    // Helper untuk mencatat pelanggaran
    const addViolation = (
      rule: WestgardRuleViolation['rule'],
      severity: WestgardRuleViolation['severity'],
      description: string,
      recommendation: string
    ) => {
      const violation: WestgardRuleViolation = {
        rule,
        severity,
        pointIndex: i,
        runNumber: runNum,
        value: currentPoint.value,
        date: currentPoint.date,
        zScore: Number(currentZ.toFixed(2)),
        description,
        recommendation
      };
      violationsForPoint.push(violation);
      allViolations.push(violation);
    };

    // 1. Aturan 1-3s (Rejection)
    if (Math.abs(currentZ) > 3) {
      addViolation(
        '1-3s',
        'REJECTION',
        `Nilai penyimpangan (${currentZ > 0 ? '+' : ''}${currentZ.toFixed(2)} SD) melampaui batas kendali 3SD. Terindikasi kesalahan acak besar (Random Error) atau pergeseran sistematis mendadak.`,
        'Tolak batch analisis. Hentikan pengujian, periksa instrumen, reagen, dan lakukan uji ulang QC.'
      );
    }

    // 2. Aturan 2-2s (Rejection)
    if (i >= 1) {
      const prevZ = zScores[i - 1];
      const bothHigh = currentZ > 2 && prevZ > 2;
      const bothLow = currentZ < -2 && prevZ < -2;
      if (bothHigh || bothLow) {
        addViolation(
          '2-2s',
          'REJECTION',
          `2 titik berurutan (Run #${runNum - 1} & #${runNum}) sama-sama berada di luar batas 2SD pada sisi yang sama (${bothHigh ? '> +2SD' : '< -2SD'}). Terindikasi Kesalahan Sistematis (Systematic Error).`,
          'Tolak hasil pengujian. Lakukan kalibrasi ulang alat atau ganti batch reagen sebelum melanjutkan.'
        );
      }
    }

    // 3. Aturan R-4s (Rejection)
    if (i >= 1) {
      const prevZ = zScores[i - 1];
      const range = Math.abs(currentZ - prevZ);
      const isCrossTwoSD = (currentZ > 2 && prevZ < -2) || (currentZ < -2 && prevZ > 2);
      if (range > 4 && isCrossTwoSD) {
        addViolation(
          'R-4s',
          'REJECTION',
          `Rentang selisih antara 2 titik berurutan (${range.toFixed(2)} SD) melampaui 4SD dengan satu titik > +2SD dan titik lainnya < -2SD. Terindikasi Kesalahan Acak Parah (Random Error).`,
          'Tolak batch analisis. Periksa presisi instrumen, pipetting, kontaminasi kuvet, atau stabilitas standar.'
        );
      }
    }

    // 4. Aturan 4-1s (Warning)
    if (i >= 3) {
      const slice = zScores.slice(i - 3, i + 1);
      const allHigh1s = slice.every((z) => z > 1);
      const allLow1s = slice.every((z) => z < -1);
      if (allHigh1s || allLow1s) {
        addViolation(
          '4-1s',
          'WARNING',
          `4 titik berurutan (Run #${runNum - 3} s/d #${runNum}) berada di sisi yang sama melebihi batas 1SD (${allHigh1s ? '> +1SD' : '< -1SD'}). Menandakan kecenderungan bias sistematis (Systematic Shift/Trend).`,
          'Peringatan (Warning): Lakukan pemeliharaan instrumen pencegahan, monitor run berikutnya dengan teliti.'
        );
      }
    }

    // 5. Aturan 10-x (Warning)
    if (i >= 9) {
      const slice = zScores.slice(i - 9, i + 1);
      const allAboveMean = slice.every((z) => z > 0);
      const allBelowMean = slice.every((z) => z < 0);
      if (allAboveMean || allBelowMean) {
        addViolation(
          '10-x',
          'WARNING',
          `10 titik berurutan (Run #${runNum - 9} s/d #${runNum}) berada di satu sisi garis Mean (${allAboveMean ? 'di atas Mean' : 'di bawah Mean'}). Terjadi pergeseran rata-rata sistematis jangka panjang (Mean Shift).`,
          'Peringatan (Warning): Periksa drift instrumen, usia reagen, atau suhu ruang laboratorium.'
        );
      }
    }

    if (violationsForPoint.length > 0) {
      pointViolations.set(i, violationsForPoint);
    }
  }

  return { pointViolations, allViolations };
}

/**
 * Evaluasi status sistem QC berdasarkan 3 titik pengujian terakhir
 */
export function evaluateSystemStatus(
  dataPointsCount: number,
  pointViolations: Map<number, WestgardRuleViolation[]>
): SystemStatus {
  if (dataPointsCount === 0) return 'IN_CONTROL';

  const checkCount = Math.min(3, dataPointsCount);
  let hasRejection = false;
  let hasWarning = false;

  for (let i = dataPointsCount - checkCount; i < dataPointsCount; i++) {
    const violations = pointViolations.get(i);
    if (violations && violations.length > 0) {
      for (const v of violations) {
        if (v.severity === 'REJECTION') {
          hasRejection = true;
        } else if (v.severity === 'WARNING') {
          hasWarning = true;
        }
      }
    }
  }

  if (hasRejection) return 'OUT_OF_CONTROL';
  if (hasWarning) return 'WARNING';
  return 'IN_CONTROL';
}
