import { BaselineLimit, QCDataPoint, AnalysisItem } from '../types/sqc';

/**
 * Robust CSV Line Tokenizer handling quotes and commas
 */
export function parseCSVToRows(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentToken = '';
  let inQuotes = false;

  const cleanText = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentToken += '"';
        i++; // skip escaped quote
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentToken += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        currentRow.push(currentToken.trim());
        currentToken = '';
      } else if (char === '\n') {
        currentRow.push(currentToken.trim());
        if (currentRow.some((c) => c !== '')) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentToken = '';
      } else {
        currentToken += char;
      }
    }
  }

  if (currentToken.length > 0 || currentRow.length > 0) {
    currentRow.push(currentToken.trim());
    if (currentRow.some((c) => c !== '')) {
      rows.push(currentRow);
    }
  }

  return rows;
}

/**
 * Normalizes header string to clean comparison format
 */
function normalizeHeader(h: string): string {
  return h.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Parses decimal numbers supporting both comma (12,34) and dot (12.34)
 */
export function parseFlexibleNumber(val: any): number {
  if (val === null || val === undefined) return 0;
  if (typeof val === 'number') return isNaN(val) ? 0 : val;
  const str = String(val).trim().replace(/\s+/g, '');
  if (!str) return 0;
  // Replace comma with dot if it's the decimal separator
  const normalized = str.replace(/,/g, '.');
  const num = parseFloat(normalized);
  return isNaN(num) ? 0 : num;
}

/**
 * Helper to match header column index
 */
function findColumnIndex(headers: string[], possibleKeywords: string[]): number {
  const normHeaders = headers.map(normalizeHeader);
  for (const kw of possibleKeywords) {
    const normKw = normalizeHeader(kw);
    const idx = normHeaders.findIndex((h) => h === normKw || h.includes(normKw));
    if (idx !== -1) return idx;
  }
  return -1;
}

/**
 * Parse Baseline Control Limits Sheet
 * Tab: Initial Control Limit Establishment
 */
export function parseBaselineCSV(csvText: string): BaselineLimit[] {
  const rows = parseCSVToRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0];
  const deptIdx = findColumnIndex(headers, ['departemen', 'department', 'dept', 'divisi']);
  const sampleIdx = findColumnIndex(headers, ['sample', 'sampel', 'control material', 'material']);
  const paramIdx = findColumnIndex(headers, ['parameter', 'analit', 'analyte', 'analisis']);
  const meanIdx = findColumnIndex(headers, ['mean', 'target', 'ratarata', 'baseline mean']);
  const sdIdx = findColumnIndex(headers, ['sd', 'standar deviasi', 'standard deviation', 'stddev']);
  const cvIdx = findColumnIndex(headers, ['cv', 'percent cv', 'koefisien variasi', 'rsd']);

  const results: BaselineLimit[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length === 0) continue;

    const department = deptIdx !== -1 && row[deptIdx] ? row[deptIdx] : 'General Lab';
    const sample = sampleIdx !== -1 && row[sampleIdx] ? row[sampleIdx] : 'Standard Sample';
    const parameter = paramIdx !== -1 && row[paramIdx] ? row[paramIdx] : `Parameter ${i}`;

    const mean = meanIdx !== -1 ? parseFlexibleNumber(row[meanIdx]) : 0;
    const sd = sdIdx !== -1 ? parseFlexibleNumber(row[sdIdx]) : 0;
    const cv = cvIdx !== -1 ? parseFlexibleNumber(row[cvIdx]) : (mean !== 0 ? (sd / mean) * 100 : 0);

    if (parameter && (mean !== 0 || sd !== 0)) {
      results.push({
        department,
        sample,
        parameter,
        mean,
        sd,
        cv: Number(cv.toFixed(2))
      });
    }
  }

  return results;
}

/**
 * Parse Daily Analysis Result Sheet
 * Tab: Daily Analysis Result
 */
export function parseDailyCSV(csvText: string): QCDataPoint[] {
  const rows = parseCSVToRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0];
  const dateIdx = findColumnIndex(headers, ['tanggal', 'date', 'tgl', 'timestamp', 'waktu']);
  const deptIdx = findColumnIndex(headers, ['departemen', 'department', 'dept']);
  const sampleIdx = findColumnIndex(headers, ['sample', 'sampel', 'control material', 'bahan kontrol']);
  const paramIdx = findColumnIndex(headers, ['parameter', 'analit', 'analyte', 'uji']);
  const resultIdx = findColumnIndex(headers, ['hasil', 'result', 'value', 'nilai', 'pengukuran', 'hasil analisis']);
  const analystIdx = findColumnIndex(headers, ['analis', 'analyst', 'tested by', 'diuji oleh', 'operator']);
  const notesIdx = findColumnIndex(headers, ['notes', 'catatan', 'keterangan']);

  const points: QCDataPoint[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length === 0) continue;

    const dateVal = dateIdx !== -1 && row[dateIdx] ? row[dateIdx].trim() : new Date().toISOString().split('T')[0];
    const deptVal = deptIdx !== -1 && row[deptIdx] ? row[deptIdx].trim() : 'Petroleum Chemistry';
    const sampleVal = sampleIdx !== -1 && row[sampleIdx] ? row[sampleIdx].trim() : 'Standard Sample';
    const paramVal = paramIdx !== -1 && row[paramIdx] ? row[paramIdx].trim() : '';
    const rawResult = resultIdx !== -1 ? row[resultIdx] : '';
    const analystVal = analystIdx !== -1 && row[analystIdx] ? row[analystIdx].trim() : 'Analis Lab';
    const notesVal = notesIdx !== -1 && row[notesIdx] ? row[notesIdx].trim() : '';

    if (paramVal && rawResult !== '') {
      const numValue = parseFlexibleNumber(rawResult);
      points.push({
        id: `qc-${i}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        runNumber: i,
        date: dateVal,
        department: deptVal,
        sample: sampleVal,
        parameter: paramVal,
        value: numValue,
        analyst: analystVal,
        notes: notesVal
      });
    }
  }

  // Sort chronologically by date
  points.sort((a, b) => {
    const da = new Date(a.date).getTime() || 0;
    const db = new Date(b.date).getTime() || 0;
    return da - db;
  });

  // Re-assign runNumber chronologically
  return points.map((p, idx) => ({
    ...p,
    runNumber: idx + 1
  }));
}

/**
 * Parse Analysis List Sheet
 * Tab: Analysis List
 * Columns: Department, Sample, Parameter, Frequency (or column 10/J)
 */
export function parseAnalysisListCSV(csvText: string): AnalysisItem[] {
  const rows = parseCSVToRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0];
  const deptIdx = findColumnIndex(headers, ['departemen', 'department', 'dept']);
  const sampleIdx = findColumnIndex(headers, ['sample', 'sampel', 'control material']);
  const paramIdx = findColumnIndex(headers, ['parameter', 'analit', 'analyte']);
  let freqIdx = findColumnIndex(headers, ['frequency', 'frekuensi', 'jadwal', 'periode']);

  // If frequency header was not matched, check column 9 (0-indexed 10th column / Column J)
  if (freqIdx === -1 && headers.length >= 10) {
    freqIdx = 9;
  }

  const items: AnalysisItem[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length === 0) continue;

    const deptVal = deptIdx !== -1 && row[deptIdx] ? row[deptIdx].trim() : 'Petroleum Chemistry';
    const sampleVal = sampleIdx !== -1 && row[sampleIdx] ? row[sampleIdx].trim() : 'QC Sample';
    const paramVal = paramIdx !== -1 && row[paramIdx] ? row[paramIdx].trim() : '';
    let freqVal = 'Monthly';

    if (freqIdx !== -1 && row[freqIdx] && row[freqIdx].trim() !== '') {
      freqVal = row[freqIdx].trim();
    }

    if (paramVal) {
      items.push({
        department: deptVal,
        sample: sampleVal,
        parameter: paramVal,
        frequency: freqVal
      });
    }
  }

  return items;
}
