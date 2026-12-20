// Konfigurasi Google Sheets (disimpan di server) + pengambilan data untuk perhitungan statistik di server.
import { JsonStore } from './store';
import { parseBaselineCSV, parseDailyCSV, parseAnalysisListCSV } from '../src/utils/csvParser';
import { SQCDataset } from '../src/utils/sqcAnalysis';
import { INITIAL_BASELINE_LIMITS, INITIAL_DAILY_POINTS, INITIAL_ANALYSIS_LIST } from '../src/data/mockData';

export interface SheetConfig {
  spreadsheetUrl: string;
  appsScriptUrl: string;
  baselineSheetName: string;
  dailySheetName: string;
  analysisListSheetName: string;
}

export interface SettingsFile {
  sheet: SheetConfig;
  updated_at: string | null;
  updated_by: string | null;
}

// Sama dengan default front-end sebelumnya (App.tsx): tanpa URL → data bawaan (mode demo lokal).
export const DEFAULT_SHEET_CONFIG: SheetConfig = {
  spreadsheetUrl: '',
  appsScriptUrl: '',
  baselineSheetName: 'Initial Control Limit Establishment',
  dailySheetName: 'Daily Analysis Result',
  analysisListSheetName: 'Analysis List'
};

export const defaultSettings = (): SettingsFile => ({
  sheet: { ...DEFAULT_SHEET_CONFIG },
  updated_at: null,
  updated_by: null
});

/** Validasi & normalisasi input konfigurasi dari admin. Mengembalikan pesan error (Indonesia) bila tidak valid. */
export function normalizeSheetConfig(body: any): { config?: SheetConfig; error?: string } {
  const str = (v: unknown, max = 500) => String(v ?? '').trim().slice(0, max);
  const cfg: SheetConfig = {
    spreadsheetUrl: str(body?.spreadsheetUrl),
    appsScriptUrl: str(body?.appsScriptUrl),
    baselineSheetName: str(body?.baselineSheetName, 120) || DEFAULT_SHEET_CONFIG.baselineSheetName,
    dailySheetName: str(body?.dailySheetName, 120) || DEFAULT_SHEET_CONFIG.dailySheetName,
    analysisListSheetName: str(body?.analysisListSheetName, 120) || DEFAULT_SHEET_CONFIG.analysisListSheetName
  };
  if (cfg.spreadsheetUrl && !extractSpreadsheetId(cfg.spreadsheetUrl)) {
    return { error: 'URL Google Sheets tidak valid. Pastikan format mengandung /d/<SPREADSHEET_ID>/' };
  }
  if (cfg.appsScriptUrl && !/^https:\/\//i.test(cfg.appsScriptUrl)) {
    return { error: 'URL Apps Script harus diawali https://' };
  }
  return { config: cfg };
}

export function extractSpreadsheetId(url: string): string | null {
  const m = String(url || '').match(/\/d\/([a-zA-Z0-9-_]+)/);
  return m && m[1] ? m[1] : null;
}

export type SheetFetchResult =
  | { ok: true; spreadsheetId: string; csv: string; targetUrl: string }
  | { ok: false; status: number; error: string; targetUrl?: string };

/** Ambil satu sheet sebagai CSV (logika yang sebelumnya ada langsung di /api/fetch-sheet). */
export async function fetchSheetCsv(rawUrl: string, sheetName?: string): Promise<SheetFetchResult> {
  const spreadsheetId = extractSpreadsheetId(rawUrl);
  if (!spreadsheetId) {
    return { ok: false, status: 400, error: 'URL Google Sheets tidak valid. Pastikan format mengandung /d/<SPREADSHEET_ID>/' };
  }
  const targetUrl =
    sheetName && sheetName.trim() !== ''
      ? `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName.trim())}`
      : `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv`;

  const response = await fetch(targetUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/csv, text/plain, */*'
    },
    signal: AbortSignal.timeout(20_000)
  });

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: `Gagal mengambil data dari Google Sheets (HTTP ${response.status}): ${response.statusText}`,
      targetUrl
    };
  }
  const csv = await response.text();
  if (csv.trim().startsWith('<!DOCTYPE html>') || csv.includes('<html')) {
    return {
      ok: false,
      status: 403,
      error:
        'Google Sheets mengembalikan halaman login/HTML. Pastikan akses Google Sheets telah diatur ke "Siapa saja yang memiliki link dapat melihat" (Anyone with the link can view).',
      targetUrl
    };
  }
  return { ok: true, spreadsheetId, csv, targetUrl };
}

export interface LoadedDataset {
  dataset: SQCDataset;
  source: 'sheet' | 'embedded';
  /** Identitas sumber data; jika berubah, jurnal notifikasi di-seed ulang tanpa notifikasi. */
  sourceId: string;
  fetchedAt: string;
}

const CACHE_MS = 5 * 60 * 1000;

export function createDataService(settings: JsonStore<SettingsFile>) {
  let cache: { value: LoadedDataset; at: number; cfgSig: string } | null = null;
  let inflight: Promise<LoadedDataset> | null = null;
  let lastError: string | null = null;

  const embedded = (): SQCDataset => ({
    baselineLimits: INITIAL_BASELINE_LIMITS,
    dailyPoints: INITIAL_DAILY_POINTS,
    analysisList: INITIAL_ANALYSIS_LIST
  });

  async function loadFresh(cfg: SheetConfig): Promise<LoadedDataset> {
    const fetchedAt = new Date().toISOString();
    if (!cfg.spreadsheetUrl) {
      return { dataset: embedded(), source: 'embedded', sourceId: 'embedded', fetchedAt };
    }
    // Sama dengan perilaku browser: sheet yang kosong/tidak terbaca memakai data bawaan.
    // Bedanya: kegagalan jaringan/izin dianggap gagal total supaya status notifikasi tidak "berkedip".
    const get = async (name: string) => {
      const r = await fetchSheetCsv(cfg.spreadsheetUrl, name);
      if (!r.ok) throw new Error(r.error);
      return r.csv;
    };
    const [b, d, a] = await Promise.all([
      get(cfg.baselineSheetName),
      get(cfg.dailySheetName),
      get(cfg.analysisListSheetName)
    ]);
    const base = embedded();
    const baselineLimits = parseBaselineCSV(b);
    const dailyPoints = parseDailyCSV(d);
    const analysisList = parseAnalysisListCSV(a);
    return {
      dataset: {
        baselineLimits: baselineLimits.length ? baselineLimits : base.baselineLimits,
        dailyPoints: dailyPoints.length ? dailyPoints : base.dailyPoints,
        analysisList: analysisList.length ? analysisList : base.analysisList
      },
      source: 'sheet',
      sourceId: `sheet:${extractSpreadsheetId(cfg.spreadsheetUrl)}`,
      fetchedAt
    };
  }

  /**
   * Dataset dengan cache 5 menit. Jika pengambilan gagal dan ada cache lama untuk konfigurasi yang sama,
   * cache lama dipakai (stale=true). Jika tidak ada sama sekali, melempar error.
   */
  async function getDataset(opts: { force?: boolean } = {}): Promise<LoadedDataset & { stale: boolean }> {
    const cfg = settings.get().sheet;
    const cfgSig = JSON.stringify([cfg.spreadsheetUrl, cfg.baselineSheetName, cfg.dailySheetName, cfg.analysisListSheetName]);
    if (!opts.force && cache && cache.cfgSig === cfgSig && Date.now() - cache.at < CACHE_MS) {
      return { ...cache.value, stale: false };
    }
    if (!inflight) {
      inflight = loadFresh(cfg).finally(() => {
        inflight = null;
      });
    }
    try {
      const value = await inflight;
      cache = { value, at: Date.now(), cfgSig };
      lastError = null;
      return { ...value, stale: false };
    } catch (e: any) {
      lastError = e?.message || String(e);
      console.warn('[SQC Data] Gagal mengambil Google Sheets:', lastError);
      if (cache && cache.cfgSig === cfgSig) return { ...cache.value, stale: true };
      throw e;
    }
  }

  return { getDataset, lastError: () => lastError, invalidate: () => (cache = null) };
}
export type DataService = ReturnType<typeof createDataService>;
