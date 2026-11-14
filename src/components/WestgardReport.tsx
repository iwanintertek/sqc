import React from 'react';
import { WestgardRuleViolation } from '../types/sqc';
import { AlertOctagon, AlertTriangle, BookOpen, CheckCircle, Info } from 'lucide-react';

interface WestgardReportProps {
  violations: WestgardRuleViolation[];
  parameter: string;
}

export const WestgardReport: React.FC<WestgardReportProps> = ({
  violations,
  parameter
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Daftar Pelanggaran Terdeteksi */}
      <div className="glass-card rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-amber-400" />
            <h3 className="font-display font-semibold text-white text-sm">
              Riwayat Evaluasi Multi-Aturan Westgard
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Total Temuan: <strong className="text-white">{violations.length}</strong>
          </span>
        </div>

        {violations.length === 0 ? (
          <div className="py-8 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-emerald-300">
              Sistem Analisis Terkendali Sempurna (In Control)
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Tidak ada pelanggaran aturan Westgard (1-3s, 2-2s, R-4s, 4-1s, 10-x) yang terdeteksi pada parameter ini.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {violations.map((v, idx) => {
              const isRejection = v.severity === 'REJECTION';
              return (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border text-xs transition-all ${
                    isRejection
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase font-mono ${
                          isRejection
                            ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/50'
                            : 'bg-amber-500 text-slate-950 font-bold'
                        }`}
                      >
                        Aturan {v.rule}
                      </span>
                      <span className="font-semibold text-white">
                        Run #{v.runNumber} ({v.date})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-300">
                        Hasil: <strong>{v.value.toFixed(2)}</strong> ({v.zScore > 0 ? '+' : ''}{v.zScore} SD)
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isRejection
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {v.severity}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 mb-2 leading-relaxed">
                    {v.description}
                  </p>

                  <div className="p-2 rounded-lg bg-black/30 border border-white/5 text-[11px] flex items-start gap-1.5">
                    <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300">
                      <strong className="text-amber-300">Tindakan Korektif Lab:</strong> {v.recommendation}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Panduan Referensi Aturan Westgard */}
      <div className="glass-card rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center gap-2 pb-3 mb-3 border-b border-white/10">
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <h4 className="font-display font-semibold text-sm text-white">
            Pedoman Standar Multi-Aturan Westgard (SQC)
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-rose-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-rose-400 font-mono">1-3s (Rejection)</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300">Tolak Batch</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              1 titik berada di luar batas Mean ± 3SD. Mengindikasikan terjadinya <em>Random Error</em> parah atau pergeseran instrumen mendadak.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-rose-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-rose-400 font-mono">2-2s (Rejection)</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300">Tolak Batch</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              2 titik berturut-turut sama-sama melebihi +2SD atau -2SD. Mengindikasikan <em>Systematic Error</em> (bias kalibrasi / standar).
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-rose-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-rose-400 font-mono">R-4s (Rejection)</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300">Tolak Batch</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Selisih nilai antara 2 titik berurutan &gt; 4SD (satu titik &gt; +2SD dan titik lainnya &lt; -2SD). Mengindikasikan <em>Random Error</em> ekstrem.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-amber-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-amber-400 font-mono">4-1s (Warning)</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">Peringatan</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              4 titik berurutan berada di satu sisi yang sama melebihi ±1SD. Menunjukkan pergeseran sistematis awal (Systematic Shift).
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-amber-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-amber-400 font-mono">10-x (Warning)</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">Peringatan</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              10 titik berurutan berada di sisi yang sama terhadap garis Mean. Mengindikasikan drift/pergeseran jangka panjang pada instrumen atau reagen.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-indigo-500/20">
            <div className="flex items-center justify-between mb-1">
              <strong className="text-indigo-300 font-mono">Tindakan Lanjutan</strong>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300">SOP Lab</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Jika aturan Rejection terlanggar: tahan pelaporan data analit sampel, periksa reagen/standar baru, lakukan kalibrasi ulang, dan jalankan kontrol baru.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
