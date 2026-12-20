import React, { useState } from 'react';
import {
  Database,
  Link,
  Code2,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  HelpCircle,
  Save,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { SheetConnectionConfig } from '../../types/sqc';

interface SettingsTabProps {
  config: SheetConnectionConfig;
  onSaveConfig: (newConfig: SheetConnectionConfig) => Promise<boolean> | void;
  onTestConnection: (url: string, baselineSheet: string, dailySheet: string) => Promise<boolean>;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  config,
  onSaveConfig,
  onTestConnection
}) => {
  const [spreadsheetUrl, setSpreadsheetUrl] = useState(config.spreadsheetUrl || '');
  const [appsScriptUrl, setAppsScriptUrl] = useState(config.appsScriptUrl || '');
  const [baselineSheetName, setBaselineSheetName] = useState(
    config.baselineSheetName || 'Initial Control Limit Establishment'
  );
  const [dailySheetName, setDailySheetName] = useState(
    config.dailySheetName || 'Daily Analysis Result'
  );
  const [analysisListSheetName, setAnalysisListSheetName] = useState(
    config.analysisListSheetName || 'Analysis List'
  );

  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean | null;
    message: string;
  }>({ success: null, message: '' });

  const [copiedCode, setCopiedCode] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onSaveConfig({
      spreadsheetUrl: spreadsheetUrl.trim(),
      appsScriptUrl: appsScriptUrl.trim(),
      baselineSheetName: baselineSheetName.trim(),
      dailySheetName: dailySheetName.trim(),
      analysisListSheetName: analysisListSheetName.trim(),
      lastSyncTime: config.lastSyncTime
    });
    if (ok === false) return;
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleTest = async () => {
    if (!spreadsheetUrl.trim()) {
      setTestResult({
        success: false,
        message: 'Masukkan URL Google Sheets terlebih dahulu.'
      });
      return;
    }

    setIsTesting(true);
    setTestResult({ success: null, message: '' });

    try {
      const ok = await onTestConnection(
        spreadsheetUrl.trim(),
        baselineSheetName.trim(),
        dailySheetName.trim()
      );
      if (ok) {
        setTestResult({
          success: true,
          message: 'Koneksi berhasil! Data sheet Google Sheets dapat diakses secara real-time.'
        });
      } else {
        setTestResult({
          success: false,
          message: 'Gagal menghubungkan. Pastikan Google Sheets memiliki izin "Siapa saja yang memiliki link dapat melihat" (Anyone with the link can view).'
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err?.message || 'Terjadi kesalahan saat menguji koneksi.'
      });
    } finally {
      setIsTesting(false);
    }
  };

  const appsScriptCode = `/**
 * Google Apps Script Webhook untuk Lab Control Chart (SQC)
 * Pasang di: Google Sheets -> Extensions -> Apps Script
 * Deploy sebagai: Web App (Who has access: Anyone)
 */

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ok",
    message: "Lab Control Chart SQC Webhook is active"
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Daily Analysis Result");
    if (!sheet) {
      sheet = ss.insertSheet("Daily Analysis Result");
      sheet.appendRow(["Tanggal", "Departemen", "Sample", "Parameter", "Hasil", "Tested By", "Catatan"]);
    }

    var data = JSON.parse(e.postData.contents);
    
    // Tambahkan baris baru
    sheet.appendRow([
      data.date || new Date().toISOString().split("T")[0],
      data.department || "",
      data.sample || "",
      data.parameter || "",
      data.value !== undefined ? data.value : "",
      data.analyst || "",
      data.notes || ""
    ]);

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data QC berhasil ditambahkan"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              Koneksi Database & Webhook QC
            </h2>
            <p className="text-xs text-slate-400">
              Integrasi sinkronisasi Google Sheets 3-Tab dan Google Apps Script
            </p>
          </div>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Pengaturan database berhasil disimpan di server (berlaku untuk semua pengguna).</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl space-y-5">
        <div className="space-y-4">
          {/* Google Sheets URL */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
              <Link className="w-3.5 h-3.5 text-amber-400" />
              <span>URL Google Sheets (View / Public Link)</span>
            </label>
            <input
              type="url"
              value={spreadsheetUrl}
              onChange={(e) => setSpreadsheetUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-xs placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Pastikan akses di Google Sheets telah diatur ke: <strong>"Siapa saja yang memiliki link dapat melihat"</strong> (Anyone with the link can view).
            </p>
          </div>

          {/* Apps Script Web App URL */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>URL Google Apps Script Web App (Untuk Fitur Tulis / Input Data)</span>
            </label>
            <input
              type="url"
              value={appsScriptUrl}
              onChange={(e) => setAppsScriptUrl(e.target.value)}
              placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-xs placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Opsional. Digunakan jika Anda ingin form input di Tab 3 langsung menulis baris baru ke Google Sheets.
            </p>
          </div>

          {/* 3 Tab Names */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Tab Baseline (Control Limit)
              </label>
              <input
                type="text"
                value={baselineSheetName}
                onChange={(e) => setBaselineSheetName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Tab Data Harian (Daily QC)
              </label>
              <input
                type="text"
                value={dailySheetName}
                onChange={(e) => setDailySheetName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Tab Daftar Parameter
              </label>
              <input
                type="text"
                value={analysisListSheetName}
                onChange={(e) => setAnalysisListSheetName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Test Connection Result Box */}
        {testResult.success !== null && (
          <div
            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
              testResult.success
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {testResult.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{testResult.message}</span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={handleTest}
            disabled={isTesting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin text-amber-400' : ''}`} />
            <span>{isTesting ? 'Menguji Koneksi...' : 'Uji Koneksi Sheet'}</span>
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-500/20 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Konfigurasi</span>
          </button>
        </div>
      </form>

      {/* Google Apps Script Integration Guide & Code Copy */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-amber-400" />
            <h3 className="font-display font-semibold text-white text-sm">
              Panduan Template Google Apps Script
            </h3>
          </div>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copiedCode ? 'Tersalin ke Clipboard!' : 'Salin Kode Script'}</span>
          </button>
        </div>

        <div className="text-xs text-slate-300 space-y-2">
          <p>
            Untuk mengaktifkan pengiriman data langsung dari aplikasi ini ke Google Sheets:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-slate-400 pl-1 text-[11px]">
            <li>Buka spreadsheet Google Sheets Anda.</li>
            <li>Klik menu <strong>Extensions (Ekstensi)</strong> &rarr; <strong>Apps Script</strong>.</li>
            <li>Hapus semua kode lama, lalu tempelkan kode di bawah ini.</li>
            <li>Klik tombol <strong>Deploy (Terapkan)</strong> &rarr; <strong>New deployment (Penerapan baru)</strong>.</li>
            <li>Pilih jenis <strong>Web App</strong>, lalu atur <em>Who has access</em> ke <strong>Anyone (Siapa saja)</strong>.</li>
            <li>Salin URL Web App yang dihasilkan, lalu tempelkan ke kolom URL Web App di atas.</li>
          </ol>
        </div>

        {/* Code block */}
        <div className="relative">
          <pre className="p-4 rounded-xl bg-slate-950/90 border border-white/10 text-[11px] font-mono text-cyan-300 overflow-x-auto max-h-64">
            <code>{appsScriptCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
