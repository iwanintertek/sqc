import React, { useEffect, useState } from 'react';
import {
  Database,
  Upload,
  Download,
  Archive,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface DataManagementTabProps {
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

export const DataManagementTab: React.FC<DataManagementTabProps> = ({ onDataChanged }) => {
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
      <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-300">
          <Database className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h2 className="font-display font-bold text-xl text-cloud">Impor & Cadangan Data</h2>
          <p className="text-xs text-navy-300">
            {db
              ? `${db.analysis_items} parameter · ${db.baseline_results} data baseline · ${db.qc_results} hasil QC harian${
                  db.last_qc_date ? ` · QC terakhir ${db.last_qc_date}` : ''
                }`
              : 'Memuat ringkasan data…'}
          </p>
        </div>
      </div>

      {statusError && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400" />
          <span>{statusError}</span>
        </div>
      )}

      {/* Import CSV */}
      <form onSubmit={handleImport} className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-cloud/10">
          <Upload className="w-5 h-5 text-gold-400" />
          <h3 className="font-display font-semibold text-cloud text-sm">Impor Data dari CSV</h3>
        </div>
        <p className="text-[11px] text-navy-400">
          Header yang dikenali: <span className="font-mono">Departemen, Sample, Parameter, Date, Result, Tested by, Catatan</span>{' '}
          (baseline & harian) atau <span className="font-mono">Departemen, Sample, Parameter, Frequency, …</span> (daftar parameter).
          Tanggal boleh <span className="font-mono">YYYY-MM-DD</span> atau <span className="font-mono">M/D/YYYY</span>. File asli
          diarsipkan ke RustFS.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-400 mb-1">Jenis data</span>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as typeof kind)}
              className="w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs focus:outline-none focus:border-gold-500"
            >
              <option value="daily">{KIND_LABEL.daily}</option>
              <option value="baseline">{KIND_LABEL.baseline}</option>
              <option value="analysis">{KIND_LABEL.analysis}</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-400 mb-1">Mode</span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as typeof mode)}
              className="w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs focus:outline-none focus:border-gold-500"
            >
              <option value="append">Tambahkan ke data yang ada</option>
              <option value="replace">Ganti seluruh data jenis ini</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-[11px] font-medium text-navy-400 mb-1">File CSV</span>
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-navy-300 file:mr-2 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:bg-cloud/10 file:text-cloud"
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
              <div className="text-gold-300">
                {report.kind === 'analysis'
                  ? `${report.duplicate_rows} parameter muncul lebih dari sekali di file (digabung, baris terakhir dipakai).`
                  : `${report.duplicate_rows} baris identik dengan baris lain di file (tetap diimpor).`}
              </div>
            )}
            {report.skipped > 0 && (
              <details>
                <summary className="cursor-pointer text-gold-300">{report.skipped} baris dilewati</summary>
                <ul className="mt-1 max-h-40 overflow-y-auto font-mono text-[11px] text-navy-300">
                  {report.skipped_rows.map((s) => (
                    <li key={s.row}>
                      Baris {s.row}: {s.reason}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {report.archive_key && <div className="text-navy-400 font-mono text-[11px]">Arsip: {report.archive_key}</div>}
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-cloud/10">
          <button
            type="submit"
            disabled={importing}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-navy-950 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 shadow-md shadow-gold-500/20 transition-all disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            <span>{importing ? 'Mengimpor...' : 'Impor CSV'}</span>
          </button>
        </div>
      </form>

      {/* Backups */}
      <div className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cloud/10">
          <div className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-navy-200" />
            <h3 className="font-display font-semibold text-cloud text-sm">Cadangan Database (RustFS)</h3>
          </div>
          <button
            type="button"
            onClick={handleBackup}
            disabled={backingUp || !st?.enabled}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cloud/5 hover:bg-cloud/10 text-cloud border border-cloud/10 disabled:opacity-50"
          >
            <Archive className="w-3.5 h-3.5" />
            <span>{backingUp ? 'Mencadangkan...' : 'Cadangkan Sekarang'}</span>
          </button>
        </div>
        <p className="text-[11px] text-navy-400">
          Cadangan otomatis dibuat setiap hari ke penyimpanan RustFS (30 terakhir disimpan). Isinya seluruh tabel database dalam format JSON terkompresi.
        </p>
        {st?.error && <p className="text-[11px] text-rose-300 break-words">Penyimpanan cadangan bermasalah: {st.error}</p>}
        {backupMsg && (
          <div className={`text-xs ${backupMsg.ok ? 'text-emerald-300' : 'text-rose-300'}`}>{backupMsg.text}</div>
        )}
        {status && status.backups.length > 0 ? (
          <ul className="divide-y divide-cloud/5 text-xs">
            {status.backups.map((b) => (
              <li key={b.key} className="flex items-center gap-3 py-2">
                <span className="font-mono text-navy-200 truncate">{b.key.replace(/^backups\//, '')}</span>
                <span className="ml-auto text-navy-400 whitespace-nowrap">{formatTime(b.last_modified)}</span>
                <span className="text-navy-500 font-mono w-16 text-right">{formatSize(b.size)}</span>
                <a
                  href={`/api/admin/backups/download?key=${encodeURIComponent(b.key)}`}
                  className="p-1.5 rounded-lg text-navy-400 hover:text-cloud hover:bg-cloud/10"
                  title="Unduh cadangan"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-navy-500 italic">Belum ada cadangan.</p>
        )}
      </div>
    </div>
  );
};
