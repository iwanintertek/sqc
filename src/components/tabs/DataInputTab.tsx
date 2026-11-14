import React, { useState, useEffect } from 'react';
import { PlusCircle, Send, CheckCircle2, AlertCircle, Info, Sparkles, Layers, TestTube2, Sliders, Calendar, User, FileText } from 'lucide-react';
import { QCDataPoint, QCStats } from '../../types/sqc';

interface DataInputTabProps {
  department: string;
  sample: string;
  parameter: string;
  stats: QCStats;
  appsScriptUrl?: string;
  onAddDataPoint: (newPoint: QCDataPoint) => Promise<boolean>;
  onNavigateToChart: () => void;
}

export const DataInputTab: React.FC<DataInputTabProps> = ({
  department,
  sample,
  parameter,
  stats,
  appsScriptUrl,
  onAddDataPoint,
  onNavigateToChart
}) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [valueStr, setValueStr] = useState('');
  const [analyst, setAnalyst] = useState('Budi Santoso');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  // Preview Z-score calculation
  const numVal = parseFloat(valueStr.replace(/,/g, '.'));
  const isValidNumber = !isNaN(numVal) && valueStr.trim() !== '';
  const previewZ = isValidNumber && stats.sd > 0 ? (numVal - stats.mean) / stats.sd : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidNumber) {
      setSubmitStatus({
        type: 'error',
        message: 'Masukkan nilai hasil pengukuran yang valid.'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    const newPoint: QCDataPoint = {
      id: `qc-manual-${Date.now()}`,
      runNumber: stats.count + 1,
      date,
      department,
      sample,
      parameter,
      value: numVal,
      analyst: analyst.trim() || 'Analis Laboratorium',
      notes: notes.trim()
    };

    try {
      const ok = await onAddDataPoint(newPoint);
      if (ok) {
        setSubmitStatus({
          type: 'success',
          message: appsScriptUrl
            ? 'Data berhasil dikirim ke Google Sheets dan terplot di grafik SQC!'
            : 'Data berhasil disimulasikan secara lokal dan langsung terplot di grafik!'
        });
        setValueStr('');
        setNotes('');
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'Gagal menambahkan data. Periksa koneksi internet atau server proxy.'
        });
      }
    } catch (err: any) {
      setSubmitStatus({
        type: 'error',
        message: err?.message || 'Terjadi kesalahan saat memproses data.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Title */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              Perekaman Data Kendali Mutu (QC Entry)
            </h2>
            <p className="text-xs text-slate-400">
              Formulir input hasil pengujian laboratorium real-time
            </p>
          </div>
        </div>

        {/* Current Active Selection Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs mt-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block">Departemen</span>
              <strong className="text-white truncate block">{department}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TestTube2 className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block">Sampel / Kontrol</span>
              <strong className="text-white truncate block">{sample}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block">Parameter Analisis</span>
              <strong className="text-white truncate block">{parameter}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {submitStatus.type === 'success' && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start justify-between gap-3 text-xs text-emerald-300 shadow-lg shadow-emerald-500/10">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block text-sm">Perekaman Berhasil!</strong>
              <p className="mt-0.5 text-slate-300">{submitStatus.message}</p>
            </div>
          </div>
          <button
            onClick={onNavigateToChart}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0 transition-all shadow-md"
          >
            Lihat di Bagan
          </button>
        </div>
      )}

      {submitStatus.type === 'error' && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300 shadow-lg shadow-rose-500/10">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold block text-sm">Gagal Menyimpan Data</strong>
            <p className="mt-0.5 text-slate-300">{submitStatus.message}</p>
          </div>
        </div>
      )}

      {/* Entry Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Tanggal */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Tanggal Pengujian</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Analis (Tested By) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
              <User className="w-3.5 h-3.5 text-indigo-400" />
              <span>Nama Analis (Tested By)</span>
            </label>
            <input
              type="text"
              value={analyst}
              onChange={(e) => setAnalyst(e.target.value)}
              placeholder="e.g. Budi Santoso, S.Si"
              required
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Hasil Pengukuran */}
        <div>
          <label className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Hasil Pengukuran QC (Measurement Value)</span>
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              Target Mean: <strong>{stats.mean.toFixed(2)}</strong> ± {stats.sd.toFixed(2)} SD
            </span>
          </label>
          <input
            type="text"
            value={valueStr}
            onChange={(e) => setValueStr(e.target.value)}
            placeholder={`Masukkan nilai (e.g. ${stats.mean.toFixed(2)})`}
            required
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-base font-bold placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />

          {/* Instant Z-Score Indicator */}
          {isValidNumber && (
            <div className="mt-2.5 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400">Penyimpangan SD yang Diprediksi:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white text-sm">
                  {previewZ > 0 ? '+' : ''}{previewZ.toFixed(2)} SD
                </span>
                {Math.abs(previewZ) > 3 ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    Melebihi 3SD (Akan Terjadi Rejection)
                  </span>
                ) : Math.abs(previewZ) > 2 ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Melebihi 2SD (Zona Peringatan)
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Normal (Dalam Batas 1SD / 2SD)
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Catatan / Keterangan */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <span>Catatan Tambahan (Opsional)</span>
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Kondisi pengujian, nomor lot reagen, atau pemeliharaan alat..."
            className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Information box regarding sync mode */}
        <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[11px] text-indigo-300 flex items-start gap-2">
          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>
            {appsScriptUrl ? (
              <>
                Koneksi Google Apps Script Webhook aktif. Data akan langsung terkirim dan tersimpan ke Google Sheets.
              </>
            ) : (
              <>
                <strong>Mode Simulasi Lokal:</strong> Apps Script Webhook belum dikonfigurasi di Pengaturan. Data akan langsung terplot di grafik sesi ini tanpa mengubah Google Sheets.
              </>
            )}
          </span>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-500 hover:from-amber-300 hover:to-indigo-400 shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Menyimpan QC...' : 'Simpan & Plot Hasil QC'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
