import React, { useState } from 'react';
import {
  Download,
  FileText,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Calendar,
  Layers,
  TestTube2,
  Sliders,
  Trash2
} from 'lucide-react';
import { QCDataPoint, QCStats, WestgardRuleViolation } from '../../types/sqc';

interface RawDataAuditTabProps {
  department: string;
  sample: string;
  parameter: string;
  dataPoints: QCDataPoint[];
  stats: QCStats;
  pointViolations: Map<number, WestgardRuleViolation[]>;
  onOpenPdfModal: () => void;
  /** Hanya untuk admin: hapus satu hasil QC dari database. */
  onDeletePoint?: (point: QCDataPoint) => void;
}

export const RawDataAuditTab: React.FC<RawDataAuditTabProps> = ({
  department,
  sample,
  parameter,
  dataPoints,
  stats,
  pointViolations,
  onOpenPdfModal,
  onDeletePoint
}) => {
  const [searchAnalyst, setSearchAnalyst] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PASSED' | 'WARNING' | 'REJECTION'>('ALL');

  // Filter points
  const filteredPoints = dataPoints.filter((pt, idx) => {
    // Filter analyst name
    if (searchAnalyst.trim() !== '') {
      const q = searchAnalyst.toLowerCase();
      const match =
        (pt.analyst && pt.analyst.toLowerCase().includes(q)) ||
        (pt.notes && pt.notes.toLowerCase().includes(q)) ||
        pt.date.includes(q);
      if (!match) return false;
    }

    // Filter status
    const violations = pointViolations.get(idx) || [];
    const hasRejection = violations.some((v) => v.severity === 'REJECTION');
    const hasWarning = violations.some((v) => v.severity === 'WARNING');

    if (statusFilter === 'PASSED' && (hasRejection || hasWarning)) return false;
    if (statusFilter === 'WARNING' && !hasWarning) return false;
    if (statusFilter === 'REJECTION' && !hasRejection) return false;

    return true;
  });

  // Export to CSV functionality
  const handleExportCSV = () => {
    if (dataPoints.length === 0) return;

    const headers = ['Run #', 'Tanggal', 'Departemen', 'Sampel', 'Parameter', 'Hasil Analisis', 'Z-Score (SD)', 'Status Mutu', 'Analis (Tested By)', 'Pelanggaran Westgard', 'Catatan'];

    const rows = dataPoints.map((pt, idx) => {
      const z = stats.sd > 0 ? (pt.value - stats.mean) / stats.sd : 0;
      const violations = pointViolations.get(idx) || [];
      const hasRejection = violations.some((v) => v.severity === 'REJECTION');
      const hasWarning = violations.some((v) => v.severity === 'WARNING');

      const status = hasRejection ? 'REJECTED' : hasWarning ? 'WARNING' : 'PASSED';
      const rules = violations.map((v) => v.rule).join('; ');

      return [
        pt.runNumber,
        `"${pt.date}"`,
        `"${pt.department}"`,
        `"${pt.sample}"`,
        `"${pt.parameter}"`,
        pt.value,
        z.toFixed(2),
        `"${status}"`,
        `"${pt.analyst || ''}"`,
        `"${rules}"`,
        `"${pt.notes || ''}"`
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `Audit_QC_${parameter.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="glass-card rounded-2xl p-5 border border-white/10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              Log Audit Data Mentah QC
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Tabel riwayat run pengujian, deviasi SD, dan jejak audit verifikasi analis
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Unduh CSV</span>
            </button>

            <button
              onClick={onOpenPdfModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md shadow-amber-500/20 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Unduh Form PDF</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 mt-4 border-t border-white/10">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchAnalyst}
              onChange={(e) => setSearchAnalyst(e.target.value)}
              placeholder="Cari berdasarkan nama analis atau tanggal..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-xs self-center">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1 rounded-lg transition-all ${statusFilter === 'ALL' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Semua ({dataPoints.length})
            </button>
            <button
              onClick={() => setStatusFilter('PASSED')}
              className={`px-3 py-1 rounded-lg transition-all ${statusFilter === 'PASSED' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Passed
            </button>
            <button
              onClick={() => setStatusFilter('WARNING')}
              className={`px-3 py-1 rounded-lg transition-all ${statusFilter === 'WARNING' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              Warning
            </button>
            <button
              onClick={() => setStatusFilter('REJECTION')}
              className={`px-3 py-1 rounded-lg transition-all ${statusFilter === 'REJECTION' ? 'bg-rose-500 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Rejection
            </button>
          </div>
        </div>
      </div>

      {/* Audit Data Table */}
      <div className="glass-card rounded-2xl border border-white/10 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 border-b border-white/10 text-slate-400 uppercase tracking-wider text-[11px] font-semibold">
              <tr>
                <th className="px-4 py-3.5 text-center">Run #</th>
                <th className="px-4 py-3.5">Tanggal</th>
                <th className="px-4 py-3.5 text-right">Hasil Pengukuran</th>
                <th className="px-4 py-3.5 text-center">Z-Score (SD)</th>
                <th className="px-4 py-3.5 text-center">Status Mutu</th>
                <th className="px-4 py-3.5">Nama Analis</th>
                <th className="px-4 py-3.5">Evaluasi Westgard & Catatan</th>
                {onDeletePoint && <th className="px-4 py-3.5 text-center">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPoints.length === 0 ? (
                <tr>
                  <td colSpan={onDeletePoint ? 8 : 7} className="px-4 py-8 text-center text-slate-400">
                    Tidak ada baris data yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredPoints.map((pt) => {
                  const idx = dataPoints.indexOf(pt);
                  const z = stats.sd > 0 ? (pt.value - stats.mean) / stats.sd : 0;
                  const violations = pointViolations.get(idx) || [];
                  const hasRejection = violations.some((v) => v.severity === 'REJECTION');
                  const hasWarning = violations.some((v) => v.severity === 'WARNING');

                  return (
                    <tr
                      key={pt.id}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-4 py-3 text-center font-mono font-bold text-white">
                        #{pt.runNumber}
                      </td>

                      <td className="px-4 py-3 text-slate-300 font-mono">
                        {pt.date}
                      </td>

                      <td className="px-4 py-3 text-right font-mono font-bold text-white">
                        {pt.value.toFixed(2)}
                      </td>

                      <td className="px-4 py-3 text-center font-mono">
                        <span
                          className={`px-2 py-0.5 rounded ${
                            Math.abs(z) > 3
                              ? 'bg-rose-500/20 text-rose-300 font-bold'
                              : Math.abs(z) > 2
                              ? 'bg-amber-500/20 text-amber-300 font-bold'
                              : 'text-slate-300'
                          }`}
                        >
                          {z > 0 ? '+' : ''}{z.toFixed(2)} SD
                        </span>
                      </td>

                      <td className="px-4 py-3 text-center">
                        {hasRejection ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            <AlertOctagon className="w-3 h-3 text-rose-400" />
                            REJECTED
                          </span>
                        ) : hasWarning ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            <AlertTriangle className="w-3 h-3 text-amber-400" />
                            WARNING
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            PASSED
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-slate-200 font-medium">
                        {pt.analyst || '-'}
                      </td>

                      <td className="px-4 py-3 text-slate-300 text-[11px]">
                        {violations.length > 0 ? (
                          <div className="space-y-0.5">
                            {violations.map((v, vi) => (
                              <div key={vi} className="text-rose-300">
                                <strong className="font-mono">[{v.rule}]</strong>: {v.description}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-500 italic">
                            {pt.notes || 'Dalam batas kendali mutu'}
                          </span>
                        )}
                      </td>
                      {onDeletePoint && (
                        <td className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => onDeletePoint(pt)}
                            title="Hapus hasil ini dari database"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
