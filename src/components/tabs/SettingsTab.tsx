import React, { useEffect, useState } from 'react';
import {
  Database,
  HardDrive,
  Upload,
  Download,
  RefreshCw,
  Archive,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface SettingsTabProps {
  /** Dipanggil setelah impor berhasil supaya tampilan memuat ulang data. */
  onDataChanged: () => void | Promise<unknown>;
}

interface StorageStatus {
  database: {
    ok: boolean;
    analysis_items: number;
    baseline_results: number;
    qc_results: number;
    last_qc_date: string | null;
  };
  storage: { enabled: boolean; bucket: string | null; error: string | null };
  backups: { key: string; size: number; last_modified: string | null }[];
}

interface ImportReport {
  kind: string;
  mode: string;
  total_rows: number;
  imported: number;
  skipped: number;
  skipped_rows: { row: number; reason: string }[];
  duplicate_rows: number;
  archive_key: string | null;
}

const KIND_LABEL: Record<string, string> = {
  analysis: 'Daftar Parameter (Analysis List)',
  baseline: 'Penetapan Batas Kendali Awal (Baseline)',
  daily: 'Hasil QC Harian (Daily Analysis Result)'
};

const formatSize = (n: number) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

const formatTime = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '-';

export const SettingsTab: React.FC<SettingsTabProps> = ({ onDataChanged }) => {
  const [status, setStatus] = useState<StorageStatus | null>(null);
  const [statusError, setStatusError] = useState('');
  const [loading, setLoading] = useState(false);

  const [kind, setKind] = useState<'analysis' | 'baseline' | 'daily'>('daily');
  const [mode, setMode] = useState<'append' | 'replace'>('append');
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [report, setReport] = useState<ImportReport | null>(null);
  const [importError, setImportError] = useState('');

  const [backingUp, setBackingUp] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const loadStatus = async () => {
    setLoading(true);
    setStatusError('');
    try {
      const res = await fetch('/api/admin/storage');
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      setStatus(json);
    } catch (e: any) {
      setStatusError(e?.message || 'Gagal membaca status penyimpanan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setReport(null);
    setImportError('');
    if (!file) {
      setImportError('Pilih file CSV terlebih dahulu.');
      return;
    }
    if (
      mode === 'replace' &&
      !window.confirm(
        `Mode GANTI akan menghapus SEMUA data "${KIND_LABEL[kind]}" di database lalu menggantinya dengan isi file ini. Lanjutkan?`
      )
    ) {
      return;
    }
    setImporting(true);
    try {
      const csv = await file.text();
      const res = await fetch(`/api/admin/import?kind=${kind}&mode=${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/csv' },
        body: csv
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      setReport(json);
      setFile(null);
      await Promise.all([loadStatus(), onDataChanged()]);
    } catch (e: any) {
      setImportError(e?.message || 'Gagal mengimpor CSV.');
    } finally {
      setImporting(false);
    }
  };

  const handleBackup = async () => {
    setBackingUp(true);
    setBackupMsg(null);
    try {
      const res = await fetch('/api/admin/backup', { method: 'POST' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      setBackupMsg({ ok: true, text: `Cadangan dibuat: ${json.key} (${formatSize(json.size)}).` });
      await loadStatus();
    } catch (e: any) {
      setBackupMsg({ ok: false, text: e?.message || 'Gagal membuat cadangan.' });
    } finally {
      setBackingUp(false);
    }
  };

  const db = status?.database;
  const st = status?.storage;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white">Database & Penyimpanan</h2>
            <p className="text-xs text-slate-400">
              Data QC tersimpan di PostgreSQL server; arsip impor dan cadangan tersimpan di RustFS.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadStatus}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Muat Ulang</span>
        </button>
      </div>

      {statusError && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400" />
          <span>{statusError}</span>
        </div>
      )}

      {/* Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-white/10 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Database className="w-4 h-4 text-amber-400" />
            <span>PostgreSQL</span>
            {db && <span className="ml-auto text-[11px] font-medium text-emerald-400">Terhubung</span>}
          </div>
          <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
            <dt className="text-slate-400">Parameter terdaftar</dt>
            <dd className="text-right font-mono text-white">{db?.analysis_items ?? '-'}</dd>
            <dt className="text-slate-400">Data baseline</dt>
            <dd className="text-right font-mono text-white">{db?.baseline_results ?? '-'}</dd>
            <dt className="text-slate-400">Hasil QC harian</dt>
            <dd className="text-right font-mono text-white">{db?.qc_results ?? '-'}</dd>
            <dt className="text-slate-400">Tanggal QC terakhir</dt>
            <dd className="text-right font-mono text-white">{db?.last_qc_date ?? '-'}</dd>
          </dl>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/10 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <HardDrive className="w-4 h-4 text-cyan-400" />
            <span>RustFS (S3)</span>
            {st && (
              <span
                className={`ml-auto text-[11px] font-medium ${
                  st.enabled && !st.error ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {!st.enabled ? 'Belum dikonfigurasi' : st.error ? 'Gangguan' : 'Terhubung'}
              </span>
            )}
          </div>
          <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
            <dt className="text-slate-400">Bucket</dt>
            <dd className="text-right font-mono text-white">{st?.bucket ?? '-'}</dd>
            <dt className="text-slate-400">Jumlah cadangan</dt>
            <dd className="text-right font-mono text-white">{status ? status.backups.length : '-'}</dd>
            <dt className="text-slate-400">Cadangan terakhir</dt>
            <dd className="text-right font-mono text-white">{formatTime(status?.backups[0]?.last_modified ?? null)}</dd>
          </dl>
          {st?.error && <p className="text-[11px] text-amber-300 break-words">{st.error}</p>}
        </div>
      </div>

      {/* Import CSV */}
      <form onSubmit={handleImport} className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Upload className="w-5 h-5 text-amber-400" />
          <h3 className="font-display font-semibold text-white text-sm">Impor Data dari CSV</h3>
        </div>
        <p className="text-[11px] text-slate-400">
          Header yang dikenali: <span className="font-mono">Departemen, Sample, Parameter, Date, Result, Tested by, Catatan</span>{' '}
          (baseline & harian) atau <span className="font-mono">Departemen, Sample, Parameter, Frequency, …</span> (daftar parameter).
          Tanggal boleh <span className="font-mono">YYYY-MM-DD</span> atau <span className="font-mono">M/D/YYYY</span>. File asli
          diarsipkan ke RustFS.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="block">
            <span className="block text-[11px] font-medium text-slate-400 mb-1">Jenis data</span>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as typeof kind)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="daily">{KIND_LABEL.daily}</option>
              <option value="baseline">{KIND_LABEL.baseline}</option>
              <option value="analysis">{KIND_LABEL.analysis}</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-slate-400 mb-1">Mode</span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as typeof mode)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="append">Tambahkan ke data yang ada</option>
              <option value="replace">Ganti seluruh data jenis ini</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-slate-400 mb-1">File CSV</span>
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-300 file:mr-2 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:bg-white/10 file:text-white"
            />
          </label>
        </div>

        {importError && (
          <div className="p-3 rounded-xl border bg-rose-500/10 border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{importError}</span>
          </div>
        )}
        {report && (
          <div className="p-3 rounded-xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-200 text-xs space-y-1">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                {KIND_LABEL[report.kind]}: {report.imported} dari {report.total_rows} baris diimpor ({report.mode === 'replace' ? 'mengganti data lama' : 'ditambahkan'}).
              </span>
            </div>
            {report.duplicate_rows > 0 && (
              <div className="text-amber-300">
                {report.kind === 'analysis'
                  ? `${report.duplicate_rows} parameter muncul lebih dari sekali di file (digabung, baris terakhir dipakai).`
                  : `${report.duplicate_rows} baris identik dengan baris lain di file (tetap diimpor).`}
              </div>
            )}
            {report.skipped > 0 && (
              <details>
                <summary className="cursor-pointer text-amber-300">{report.skipped} baris dilewati</summary>
                <ul className="mt-1 max-h-40 overflow-y-auto font-mono text-[11px] text-slate-300">
                  {report.skipped_rows.map((s) => (
                    <li key={s.row}>
                      Baris {s.row}: {s.reason}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {report.archive_key && <div className="text-slate-400 font-mono text-[11px]">Arsip: {report.archive_key}</div>}
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-white/10">
          <button
            type="submit"
            disabled={importing}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-500/20 transition-all disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            <span>{importing ? 'Mengimpor...' : 'Impor CSV'}</span>
          </button>
        </div>
      </form>

      {/* Backups */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-cyan-400" />
            <h3 className="font-display font-semibold text-white text-sm">Cadangan Database (RustFS)</h3>
          </div>
          <button
            type="button"
            onClick={handleBackup}
            disabled={backingUp || !st?.enabled}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 disabled:opacity-50"
          >
            <Archive className="w-3.5 h-3.5" />
            <span>{backingUp ? 'Mencadangkan...' : 'Cadangkan Sekarang'}</span>
          </button>
        </div>
        <p className="text-[11px] text-slate-400">
          Cadangan otomatis dibuat setiap hari (30 terakhir disimpan). Isinya seluruh tabel database dalam format JSON terkompresi.
        </p>
        {backupMsg && (
          <div className={`text-xs ${backupMsg.ok ? 'text-emerald-300' : 'text-rose-300'}`}>{backupMsg.text}</div>
        )}
        {status && status.backups.length > 0 ? (
          <ul className="divide-y divide-white/5 text-xs">
            {status.backups.map((b) => (
              <li key={b.key} className="flex items-center gap-3 py-2">
                <span className="font-mono text-slate-200 truncate">{b.key.replace(/^backups\//, '')}</span>
                <span className="ml-auto text-slate-400 whitespace-nowrap">{formatTime(b.last_modified)}</span>
                <span className="text-slate-500 font-mono w-16 text-right">{formatSize(b.size)}</span>
                <a
                  href={`/api/admin/backups/download?key=${encodeURIComponent(b.key)}`}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
                  title="Unduh cadangan"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500 italic">Belum ada cadangan.</p>
        )}
      </div>
    </div>
  );
};
