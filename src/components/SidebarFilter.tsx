import React from 'react';
import { Filter, Layers, TestTube2, Sliders, ExternalLink, ShieldCheck, AlertTriangle, AlertOctagon } from 'lucide-react';
import { QCStats, SystemStatus } from '../types/sqc';

interface SidebarFilterProps {
  departments: string[];
  selectedDepartment: string;
  onSelectDepartment: (dept: string) => void;

  samples: string[];
  selectedSample: string;
  onSelectSample: (sample: string) => void;

  parameters: string[];
  selectedParameter: string;
  onSelectParameter: (param: string) => void;

  stats: QCStats;
  systemStatus: SystemStatus;
  spreadsheetUrl?: string;
}

export const SidebarFilter: React.FC<SidebarFilterProps> = ({
  departments,
  selectedDepartment,
  onSelectDepartment,
  samples,
  selectedSample,
  onSelectSample,
  parameters,
  selectedParameter,
  onSelectParameter,
  stats,
  systemStatus,
  spreadsheetUrl
}) => {
  return (
    <aside className="w-full lg:w-72 shrink-0 space-y-4">
      {/* 1. Filter Bertingkat (Cascading Filter) */}
      <div className="glass-card rounded-2xl p-4 border border-white/10 shadow-lg">
        <div className="flex items-center gap-2 pb-3 mb-3 border-b border-white/10">
          <Filter className="w-4 h-4 text-amber-400" />
          <h2 className="font-display font-semibold text-sm text-white">
            Filter Parameter QC
          </h2>
        </div>

        <div className="space-y-3.5">
          {/* Departemen */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Departemen Lab</span>
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => onSelectDepartment(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900/90 border border-white/10 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept} className="bg-slate-900 text-white">
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Sampel / Control Material */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
              <TestTube2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Sampel / Control Material</span>
            </label>
            <select
              value={selectedSample}
              onChange={(e) => onSelectSample(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900/90 border border-white/10 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {samples.map((sample) => (
                <option key={sample} value={sample} className="bg-slate-900 text-white">
                  {sample}
                </option>
              ))}
            </select>
          </div>

          {/* Parameter Analisis */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Parameter Pengujian</span>
            </label>
            <select
              value={selectedParameter}
              onChange={(e) => onSelectParameter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900/90 border border-white/10 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {parameters.map((param) => (
                <option key={param} value={param} className="bg-slate-900 text-white">
                  {param}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Kartu Ringkasan Cepat (Quick Stats Card) */}
      <div className="glass-card rounded-2xl p-4 border border-white/10 shadow-lg space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Quick Stats
          </span>

          {/* Status Badge */}
          {systemStatus === 'IN_CONTROL' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              In Control
            </span>
          )}
          {systemStatus === 'WARNING' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <AlertTriangle className="w-3 h-3 text-amber-400" />
              Warning
            </span>
          )}
          {systemStatus === 'OUT_OF_CONTROL' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
              <AlertOctagon className="w-3 h-3 text-rose-400" />
              Out of Control
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] text-slate-400 block">Mean (Target)</span>
            <span className="font-mono font-bold text-sm text-white">
              {stats.mean.toFixed(2)}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] text-slate-400 block">%CV (Presisi)</span>
            <span className="font-mono font-bold text-sm text-cyan-400">
              {stats.cv.toFixed(2)}%
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <span className="text-[10px] text-rose-300 block">+3SD (UCL)</span>
            <span className="font-mono font-bold text-xs text-rose-400">
              {stats.ucl.toFixed(2)}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <span className="text-[10px] text-rose-300 block">-3SD (LCL)</span>
            <span className="font-mono font-bold text-xs text-rose-400">
              {stats.lcl.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Google Sheets Link */}
        {spreadsheetUrl && (
          <div className="pt-1">
            <a
              href={spreadsheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all group"
            >
              <span>Buka Google Sheets</span>
              <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        )}
      </div>
    </aside>
  );
};
