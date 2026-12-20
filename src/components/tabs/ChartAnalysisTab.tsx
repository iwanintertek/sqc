import React from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  BarChart3,
  TrendingUp,
  Percent,
  Hash,
  FileText,
  Sliders
} from 'lucide-react';
import { QCDataPoint, QCStats, SystemStatus, WestgardRuleViolation } from '../../types/sqc';
import { LeveyJenningsChart } from '../LeveyJenningsChart';
import { WestgardReport } from '../WestgardReport';

interface ChartAnalysisTabProps {
  department: string;
  sample: string;
  parameter: string;
  stats: QCStats;
  dataPoints: QCDataPoint[];
  pointViolations: Map<number, WestgardRuleViolation[]>;
  allViolations: WestgardRuleViolation[];
  systemStatus: SystemStatus;
  /** Tidak diisi jika pengguna tidak berhak mengunduh laporan. */
  onOpenPdfModal?: () => void;
}

export const ChartAnalysisTab: React.FC<ChartAnalysisTabProps> = ({
  department,
  sample,
  parameter,
  stats,
  dataPoints,
  pointViolations,
  allViolations,
  systemStatus,
  onOpenPdfModal
}) => {
  return (
    <div className="space-y-6">
      {/* 1. Header Banner & Status Evaluasi 3 Titik Terakhir */}
      <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30">
                PETA KENDALI KUALITAS MUTU (SQC)
              </span>
              <span className="text-xs text-navy-400">
                {department} • {sample}
              </span>
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-cloud">
              {parameter}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Status Sistem Badge */}
            {systemStatus === 'IN_CONTROL' && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 shadow-md shadow-emerald-500/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="font-bold text-xs uppercase tracking-wider">IN CONTROL</div>
                  <div className="text-[10px] text-emerald-400/80">3 Titik Terakhir Terkendali</div>
                </div>
              </div>
            )}

            {systemStatus === 'WARNING' && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-300 shadow-md shadow-gold-500/10">
                <AlertTriangle className="w-5 h-5 text-gold-400" />
                <div>
                  <div className="font-bold text-xs uppercase tracking-wider">WARNING</div>
                  <div className="text-[10px] text-gold-400/80">Perlu Pengawasan Ketat</div>
                </div>
              </div>
            )}

            {systemStatus === 'OUT_OF_CONTROL' && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 shadow-md shadow-rose-500/10">
                <AlertOctagon className="w-5 h-5 text-rose-400" />
                <div>
                  <div className="font-bold text-xs uppercase tracking-wider">OUT OF CONTROL</div>
                  <div className="text-[10px] text-rose-400/80">Tolak Batch & Investigasi</div>
                </div>
              </div>
            )}

            {/* Print PDF Button */}
            {onOpenPdfModal && (
              <button
                onClick={onOpenPdfModal}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 shadow-md shadow-gold-500/20 transition-all shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Cetak Formulir PDF</span>
              </button>
            )}
          </div>
        </div>

        {/* 2. 4 Kartu Statistik */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-5 mt-5 border-t border-cloud/10">
          {/* Mean */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/5 space-y-1">
            <div className="flex items-center justify-between text-navy-400 text-xs">
              <span>Mean Target (x̄)</span>
              <BarChart3 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-mono font-bold text-xl text-cloud">
              {stats.mean.toFixed(2)}
            </div>
            <div className="text-[10px] text-emerald-400">Garis Tengah (Center Line)</div>
          </div>

          {/* SD */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/5 space-y-1">
            <div className="flex items-center justify-between text-navy-400 text-xs">
              <span>Standar Deviasi (s)</span>
              <TrendingUp className="w-4 h-4 text-gold-400" />
            </div>
            <div className="font-mono font-bold text-xl text-cloud">
              {stats.sd.toFixed(2)}
            </div>
            <div className="text-[10px] text-navy-400">Pembagi Sample (n - 1)</div>
          </div>

          {/* %CV */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/5 space-y-1">
            <div className="flex items-center justify-between text-navy-400 text-xs">
              <span>Presisi (%CV)</span>
              <Percent className="w-4 h-4 text-navy-200" />
            </div>
            <div className="font-mono font-bold text-xl text-navy-200">
              {stats.cv.toFixed(2)}%
            </div>
            <div className="text-[10px] text-navy-400">Koefisien Variasi Mutu</div>
          </div>

          {/* N & Min/Max */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/5 space-y-1">
            <div className="flex items-center justify-between text-navy-400 text-xs">
              <span>Jumlah Run (N)</span>
              <Hash className="w-4 h-4 text-gold-400" />
            </div>
            <div className="font-mono font-bold text-xl text-cloud">
              {dataPoints.length} <span className="text-xs font-normal text-navy-400">run</span>
            </div>
            <div className="text-[10px] text-navy-400 font-mono">
              Min: {stats.min.toFixed(2)} | Max: {stats.max.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bagan Levey-Jennings Interaktif */}
      <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-cloud/10">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-navy-200" />
            <h3 className="font-display font-semibold text-cloud text-sm">
              Grafik Kendali Levey-Jennings (Interactive Plot)
            </h3>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-navy-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-cloud border border-gold-500"></span> Normal
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-gold-500"></span> Warning (±2SD)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Rejection (±3SD)
            </span>
          </div>
        </div>

        <LeveyJenningsChart
          dataPoints={dataPoints}
          stats={stats}
          pointViolations={pointViolations}
          parameter={parameter}
        />
      </div>

      {/* 4. Rincian Pelanggaran Westgard & Panduan */}
      <WestgardReport
        violations={allViolations}
        parameter={parameter}
      />
    </div>
  );
};
