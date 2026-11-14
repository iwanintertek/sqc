const fs = require('fs');
const path = require('path');

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        cur += c;
      }
    } else {
      if (c === '"') {
        inQuotes = true;
      } else if (c === ',') {
        result.push(cur.trim());
        cur = '';
      } else {
        cur += c;
      }
    }
  }
  result.push(cur.trim());
  return result;
}

// 1. Read Analysis List
const listPath = path.join(__dirname, '../raw_input_2.csv');
const listLines = fs.readFileSync(listPath, 'utf8').split('\n');
const analysisItemsMap = new Map();

for (let i = 1; i < listLines.length; i++) {
  const line = listLines[i].trim();
  if (!line || line.startsWith('ID')) continue;
  const parts = parseCSVLine(line);
  if (parts.length >= 4) {
    const dept = parts[1] || '';
    const sample = parts[2] || '';
    const param = parts[3] || '';
    let freq = parts[9] || 'Monthly';
    if (!freq || freq.trim() === '') freq = 'Monthly';

    if (dept && sample && param) {
      const key = `${dept}__${sample}__${param}`;
      analysisItemsMap.set(key, {
        department: dept,
        sample: sample,
        parameter: param,
        frequency: freq
      });
    }
  }
}

// 2. Read Daily QC Points
const dailyPath = path.join(__dirname, '../raw_input_1.csv');
const dailyLines = fs.readFileSync(dailyPath, 'utf8').split('\n');

const rawPoints = [];
const seenPointKeys = new Set();

for (let i = 1; i < dailyLines.length; i++) {
  const line = dailyLines[i].trim();
  if (!line || line.startsWith('ID') || line.startsWith(',,,,,,')) continue;
  const parts = parseCSVLine(line);
  if (parts.length >= 6) {
    const dept = parts[1] || '';
    const sample = parts[2] || '';
    const param = parts[3] || '';
    const date = parts[4] || '';
    const rawVal = parts[5] || '';
    const analyst = parts[6] || '';

    if (!dept || !sample || !param || !rawVal || !date) continue;

    // Parse numeric value
    const cleanNumStr = rawVal.replace(/,/g, '.').replace(/\s+/g, '');
    const num = parseFloat(cleanNumStr);
    if (isNaN(num)) continue;

    // Deduplicate identical points if needed or key by date+value+analyst
    const dedupKey = `${dept}__${sample}__${param}__${date}__${num}__${analyst}`;
    if (seenPointKeys.has(dedupKey)) continue;
    seenPointKeys.add(dedupKey);

    rawPoints.push({
      department: dept,
      sample: sample,
      parameter: param,
      date: date,
      value: num,
      analyst: analyst || 'Analis Lab'
    });

    // Also register in analysisItemsMap if not present
    const paramKey = `${dept}__${sample}__${param}`;
    if (!analysisItemsMap.has(paramKey)) {
      analysisItemsMap.set(paramKey, {
        department: dept,
        sample: sample,
        parameter: param,
        frequency: 'Monthly'
      });
    }
  }
}

console.log(`Parsed ${rawPoints.length} valid unique daily points.`);
console.log(`Parsed ${analysisItemsMap.size} unique parameters.`);

// 3. Group daily points by parameter, sort chronologically, assign run numbers
const groupedPoints = new Map();
rawPoints.forEach((pt) => {
  const key = `${pt.department}__${pt.sample}__${pt.parameter}`;
  if (!groupedPoints.has(key)) {
    groupedPoints.set(key, []);
  }
  groupedPoints.get(key).push(pt);
});

const finalDailyPoints = [];
const baselineLimits = [];

let globalPtId = 1;

for (const [key, points] of groupedPoints.entries()) {
  // Sort chronologically
  points.sort((a, b) => {
    const da = new Date(a.date).getTime() || 0;
    const db = new Date(b.date).getTime() || 0;
    return da - db;
  });

  const values = points.map((p) => p.value);
  const n = values.length;
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;

  let sd = 0;
  if (n > 1) {
    const variance = values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1);
    sd = Math.sqrt(variance);
  } else {
    sd = mean * 0.01 || 0.1;
  }

  const cv = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;
  const firstPt = points[0];

  baselineLimits.push({
    department: firstPt.department,
    sample: firstPt.sample,
    parameter: firstPt.parameter,
    mean: Number(mean.toFixed(4)),
    sd: Number(sd.toFixed(4)),
    cv: Number(cv.toFixed(2)),
    count: n
  });

  points.forEach((p, idx) => {
    finalDailyPoints.push({
      id: `qc-${globalPtId++}`,
      runNumber: idx + 1,
      date: p.date,
      department: p.department,
      sample: p.sample,
      parameter: p.parameter,
      value: p.value,
      analyst: p.analyst
    });
  });
}

// Sort finalDailyPoints by department, sample, parameter, runNumber
finalDailyPoints.sort((a, b) => {
  if (a.department !== b.department) return a.department.localeCompare(b.department);
  if (a.sample !== b.sample) return a.sample.localeCompare(b.sample);
  if (a.parameter !== b.parameter) return a.parameter.localeCompare(b.parameter);
  return a.runNumber - b.runNumber;
});

const analysisListArray = Array.from(analysisItemsMap.values()).sort((a, b) => {
  if (a.department !== b.department) return a.department.localeCompare(b.department);
  if (a.sample !== b.sample) return a.sample.localeCompare(b.sample);
  return a.parameter.localeCompare(b.parameter);
});

// Format mockData.ts
const fileContent = `import { BaselineLimit, QCDataPoint, AnalysisItem } from '../types/sqc';

export const INITIAL_BASELINE_LIMITS: BaselineLimit[] = ${JSON.stringify(baselineLimits, null, 2)};

export const INITIAL_ANALYSIS_LIST: AnalysisItem[] = ${JSON.stringify(analysisListArray, null, 2)};

export const INITIAL_DAILY_POINTS: QCDataPoint[] = ${JSON.stringify(finalDailyPoints, null, 2)};
`;

const outputPath = path.join(__dirname, '../src/data/mockData.ts');
fs.writeFileSync(outputPath, fileContent, 'utf8');
console.log(`Successfully generated ${outputPath}!`);
console.log(`Baseline limits count: ${baselineLimits.length}`);
console.log(`Daily points count: ${finalDailyPoints.length}`);
