import React, { useEffect, useRef, useState } from 'react';
import { PlusCircle, Send, CheckCircle2, AlertCircle, Info, Sparkles, Layers, TestTube2, Sliders, Calendar, User, FileText } from 'lucide-react';
import { QCDataPoint, QCStats } from '../../types/sqc';
import { localToday } from '../../utils/parse';
import { ScanCodeInput } from '../ScanCodeInput';

interface DataInputTabProps {
  department: string;
  sample: string;
  parameter: string;
  /** ID stiker parameter yang sedang dipilih. */
  code?: string;
  /** Nama akun yang login; server juga mencatat nama ini. */
  analystName: string;
  onScan: (text: string) => string | null;
  stats: QCStats;
  onAddDataPoint: (newPoint: QCDataPoint) => Promise<boolean>;
  onNavigateToChart: () => void;
}

export const DataInputTab: React.FC<DataInputTabProps> = ({
  department,
  sample,
  parameter,
  code,
  analystName,
  onScan,
  stats,
  onAddDataPoint,
  onNavigateToChart
}) => {
  const [date, setDate] = useState(localToday);
  const [valueStr, setValueStr] = useState('');
  const valueInput = useRef<HTMLInputElement>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  // Parameter berganti (scan, filter, notifikasi): nilai yang sempat diketik milik parameter sebelumnya.
  useEffect(() => {
    setValueStr('');
    setSubmitStatus({ type: null, message: '' });
  }, [department, sample, parameter]);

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
      analyst: analystName,
      notes: notes.trim()
    };

    try {
      const ok = await onAddDataPoint(newPoint);
      if (ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Data berhasil disimpan ke database dan terplot di grafik SQC!'
        });
        setValueStr('');
        setNotes('');
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'Gagal menyimpan data ke database. Periksa koneksi lalu coba lagi.'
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

  const handleScan = (text: string): string | null => {
    const problem = onScan(text);
    if (!problem) {
      setValueStr('');
      setSubmitStatus({ type: null, message: '' });
      valueInput.current?.focus();
    }
    return problem;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <ScanCodeInput onScan={handleScan} />

      {/* Title */}
      <div className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-500 to-gold-600 flex items-center justify-center text-navy-950 shadow-lg shadow-gold-500/20">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-cloud">
              Perekaman Data Kendali Mutu (QC Entry)
            </h2>
            <p className="text-xs text-navy-400">
              Formulir input hasil pengujian laboratorium real-time
            </p>
          </div>
        </div>

        {/* Current Active Selection Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-cloud/5 border border-cloud/10 text-xs mt-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-gold-400 shrink-0" />
            <div>
              <span className="text-[10px] text-navy-400 block">Departemen</span>
              <strong className="text-cloud truncate block">{department}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TestTube2 className="w-4 h-4 text-gold-400 shrink-0" />
            <div>
              <span className="text-[10px] text-navy-400 block">Sampel / Kontrol</span>
              <strong className="text-cloud truncate block">{sample}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-navy-200 shrink-0" />
            <div>
              <span className="text-[10px] text-navy-400 block">Parameter Analisis</span>
              <strong className="text-cloud truncate block">{parameter}</strong>
              {code && <span className="font-mono text-[11px] text-gold-300">{code}</span>}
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
              <p className="mt-0.5 text-navy-300">{submitStatus.message}</p>
            </div>
          </div>
          <button
            onClick={onNavigateToChart}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-cloud font-bold text-xs shrink-0 transition-all shadow-md"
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
            <p className="mt-0.5 text-navy-300">{submitStatus.message}</p>
          </div>
        </div>
      )}

      {/* Entry Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 border border-cloud/10 shadow-xl space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Tanggal */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-navy-300 mb-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              <span>Tanggal Pengujian</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
            />
          </div>

          {/* Analis (Tested By) */}
          <div>
            <span className="flex items-center gap-1.5 text-xs font-medium text-navy-300 mb-1.5">
              <User className="w-3.5 h-3.5 text-gold-400" />
              <span>Nama Analis (Analyzed By)</span>
            </span>
            <div className="w-full px-3 py-2.5 rounded-xl bg-navy-900/50 border border-cloud/10 text-cloud text-xs">
              {analystName} <span className="text-navy-400">(akun yang login)</span>
            </div>
          </div>
        </div>

        {/* Hasil Pengukuran */}
        <div>
          <label className="flex items-center justify-between text-xs font-medium text-navy-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-navy-200" />
              <span>Hasil Pengukuran QC (Measurement Value)</span>
            </span>
            <span className="text-[11px] text-navy-400 font-mono">
              Target Mean: <strong>{stats.mean.toFixed(2)}</strong> ± {stats.sd.toFixed(2)} SD
            </span>
          </label>
          <input
            ref={valueInput}
            type="text"
            value={valueStr}
            onChange={(e) => setValueStr(e.target.value)}
            placeholder={`Masukkan nilai (e.g. ${stats.mean.toFixed(2)})`}
            required
            className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-cloud/10 text-cloud font-mono text-base font-bold placeholder-navy-600 focus:outline-none focus:border-navy-300 focus:ring-1 focus:ring-navy-300"
          />

          {/* Instant Z-Score Indicator */}
          {isValidNumber && (
            <div className="mt-2.5 p-3 rounded-xl bg-cloud/5 border border-cloud/10 flex items-center justify-between text-xs">
              <span className="text-navy-400">Penyimpangan SD yang Diprediksi:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-cloud text-sm">
                  {previewZ > 0 ? '+' : ''}{previewZ.toFixed(2)} SD
                </span>
                {Math.abs(previewZ) > 3 ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    Melebihi 3SD (Akan Terjadi Rejection)
                  </span>
                ) : Math.abs(previewZ) > 2 ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30">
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
          <label className="flex items-center gap-1.5 text-xs font-medium text-navy-300 mb-1.5">
            <FileText className="w-3.5 h-3.5 text-navy-400" />
            <span>Catatan Tambahan (Opsional)</span>
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Kondisi pengujian, nomor lot reagen, atau pemeliharaan alat..."
            className="w-full px-3 py-2 text-xs rounded-xl bg-navy-900 border border-cloud/10 text-cloud placeholder-navy-500 focus:outline-none focus:border-gold-500"
          />
        </div>

        {/* Information box regarding sync mode */}
        <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/20 text-[11px] text-gold-300 flex items-start gap-2">
          <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>
            Data tersimpan di database server SQC dan langsung dipakai untuk evaluasi Westgard semua pengguna.
          </span>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-500 hover:from-gold-300 hover:to-gold-400 shadow-lg shadow-gold-500/20 transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Menyimpan QC...' : 'Simpan & Plot Hasil QC'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
