import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Clock,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Search,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Sliders,
  Layers,
  TestTube2,
  PlusCircle
} from 'lucide-react';
import { AnalysisItem, FrequencyReminderItem, QCDataPoint, QCStats, WestgardRuleViolation } from '../../types/sqc';
import { LeveyJenningsChart } from '../LeveyJenningsChart';

interface DashboardTabProps {
  allParameters: { department: string; sample: string; parameter: string }[];
  allViolationsByParam: Map<string, WestgardRuleViolation[]>;
  statsByParam: Map<string, QCStats>;
  dailyPointsByParam: Map<string, QCDataPoint[]>;
  frequencyItems: FrequencyReminderItem[];
  lastSyncTime: string | null;
  onSelectAndNavigateToChart: (dept: string, sample: string, param: string) => void;
  /** Tidak diisi jika pengguna tidak berhak menginput hasil QC. */
  onNavigateToInput?: (dept: string, sample: string, param: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  allParameters,
  allViolationsByParam,
  statsByParam,
  dailyPointsByParam,
  frequencyItems,
  lastSyncTime,
  onSelectAndNavigateToChart,
  onNavigateToInput
}) => {
  // ==========================================
  // Auto Slide SQC Carousel State
  // ==========================================
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto rotate every 5 seconds
  useEffect(() => {
    if (!isPlaying || allParameters.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % allParameters.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying, allParameters.length]);

  const activeSlide = allParameters[currentSlideIndex] || allParameters[0];
  const activeSlideKey = activeSlide ? `${activeSlide.department}__${activeSlide.sample}__${activeSlide.parameter}` : '';
  const activeSlideStats = (activeSlideKey && statsByParam.get(activeSlideKey)) || {
    count: 0, mean: 0, sd: 0, cv: 0, ucl: 0, uwl: 0, ucl1sd: 0, cl: 0, lcl1sd: 0, lwl: 0, lcl: 0, min: 0, max: 0
  };
  const activeSlidePoints = (activeSlideKey && dailyPointsByParam.get(activeSlideKey)) || [];
  const activeSlideViolationsMap = new Map<number, WestgardRuleViolation[]>();
  const activeSlideViolations = (activeSlideKey && allViolationsByParam.get(activeSlideKey)) || [];
  activeSlideViolations.forEach((v) => {
    const existing = activeSlideViolationsMap.get(v.pointIndex) || [];
    existing.push(v);
    activeSlideViolationsMap.set(v.pointIndex, existing);
  });

  // ==========================================
  // Left Bento Grid: Westgard Violations Across All Parameters
  // ==========================================
  const [westgardSearch, setWestgardSearch] = useState('');
  const [westgardFilter, setWestgardFilter] = useState<'ALL' | 'REJECTION' | 'WARNING'>('ALL');
  const [westgardSort, setWestgardSort] = useState<'MOST' | 'LEAST' | 'NAME' | 'LATEST'>('MOST');

  // Aggregated list of parameters with violations
  const paramViolationSummary = allParameters.map((p) => {
    const key = `${p.department}__${p.sample}__${p.parameter}`;
    const vList = allViolationsByParam.get(key) || [];
    const rejections = vList.filter((v) => v.severity === 'REJECTION').length;
    const warnings = vList.filter((v) => v.severity === 'WARNING').length;
    const latestViolation = vList.length > 0 ? vList[vList.length - 1] : null;

    return {
      ...p,
      key,
      total: vList.length,
      rejections,
      warnings,
      vList,
      latestViolation
    };
  });

  const filteredViolations = paramViolationSummary
    .filter((item) => {
      // Filter text
      const q = westgardSearch.toLowerCase();
      const matchText =
        item.parameter.toLowerCase().includes(q) ||
        item.sample.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q);
      if (!matchText) return false;

      // Filter severity
      if (westgardFilter === 'REJECTION') return item.rejections > 0;
      if (westgardFilter === 'WARNING') return item.warnings > 0;
      return item.total > 0;
    })
    .sort((a, b) => {
      if (westgardSort === 'MOST') return b.total - a.total;
      if (westgardSort === 'LEAST') return a.total - b.total;
      if (westgardSort === 'NAME') return a.parameter.localeCompare(b.parameter);
      if (westgardSort === 'LATEST') {
        const da = a.latestViolation ? new Date(a.latestViolation.date).getTime() : 0;
        const db = b.latestViolation ? new Date(b.latestViolation.date).getTime() : 0;
        return db - da;
      }
      return 0;
    });

  // ==========================================
  // Right Bento Grid: Testing Frequency Reminders
  // ==========================================
  const [freqSearch, setFreqSearch] = useState('');
  const [freqStatusFilter, setFreqStatusFilter] = useState<'ALL' | 'OVERDUE' | 'ON_SCHEDULE'>('ALL');
  const [freqIntervalFilter, setFreqIntervalFilter] = useState<string>('ALL');
  const [freqSort, setFreqSort] = useState<'DAYS_DESC' | 'DAYS_ASC' | 'NAME'>('DAYS_DESC');

  const filteredFrequencyItems = frequencyItems
    .filter((item) => {
      const q = freqSearch.toLowerCase();
      const matchText =
        item.parameter.toLowerCase().includes(q) ||
        item.sample.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q);
      if (!matchText) return false;

      if (freqStatusFilter === 'OVERDUE' && !item.isOverdue) return false;
      if (freqStatusFilter === 'ON_SCHEDULE' && item.isOverdue) return false;

      if (freqIntervalFilter !== 'ALL') {
        if (!item.frequency.toLowerCase().includes(freqIntervalFilter.toLowerCase())) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (freqSort === 'DAYS_DESC') {
        return (b.daysSinceLastTest ?? 999) - (a.daysSinceLastTest ?? 999);
      }
      if (freqSort === 'DAYS_ASC') {
        return (a.daysSinceLastTest ?? 0) - (b.daysSinceLastTest ?? 0);
      }
      return a.parameter.localeCompare(b.parameter);
    });

  // Counts for Top 4 KPI Summary Cards
  const totalParamCount = allParameters.length;
  const violatingParamCount = paramViolationSummary.filter((p) => p.total > 0).length;
  const overdueCount = frequencyItems.filter((f) => f.isOverdue).length;

  return (
    <div className="space-y-6">
      {/* ========================================== */}
      {/* 1. 4 KARTU RINGKASAN ATAS */}
      {/* ========================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Parameter */}
        <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">
              Total Parameter SQC
            </span>
            <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Sliders className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-3xl text-cloud">
              {totalParamCount}
            </span>
            <span className="text-xs text-navy-400">parameter termonitor</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gold-300">
            <span className="inline-block w-2 h-2 rounded-full bg-gold-400"></span>
            <span>Semua Departemen Aktif</span>
          </div>
        </div>

        {/* Melanggar Westgard */}
        <div className="glass-card rounded-2xl p-5 border border-rose-500/20 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider">
              Melanggar Westgard
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-3xl text-rose-400">
              {violatingParamCount}
            </span>
            <span className="text-xs text-rose-300/70">dari {totalParamCount} parameter</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-rose-400 font-semibold">
            <span>Perlu Tindakan Korektif Lab</span>
          </div>
        </div>

        {/* Input Terlambat (Overdue) */}
        <div className="glass-card rounded-2xl p-5 border border-gold-500/20 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gold-300 uppercase tracking-wider">
              Jadwal Uji Terlambat
            </span>
            <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-3xl text-gold-400">
              {overdueCount}
            </span>
            <span className="text-xs text-gold-300/70">pengujian overdue</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gold-300">
            <span>Segera jalankan kontrol laboratorium</span>
          </div>
        </div>

        {/* Data terakhir diperbarui */}
        <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">
              Data Diperbarui
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="font-display font-bold text-base text-cloud truncate">
            {lastSyncTime ? `Pukul ${lastSyncTime}` : 'Memuat…'}
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Sinkron otomatis</span>
          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* 2. ROTASI SLIDE SQC OTOMATIS (CAROUSEL) */}
      {/* ========================================== */}
      {activeSlide && (
        <div className="glass-card rounded-2xl p-5 sm:p-6 border border-cloud/10 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-cloud/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30">
                  SLIDESHOW SQC OTOMATIS
                </span>
                <span className="text-xs text-navy-400">
                  Slide {currentSlideIndex + 1} dari {allParameters.length}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-cloud">
                {activeSlide.parameter}
              </h3>
              <p className="text-xs text-navy-400">
                Departemen: <strong className="text-navy-200">{activeSlide.department}</strong> | Sampel:{' '}
                <strong className="text-navy-200">{activeSlide.sample}</strong>
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-xl bg-cloud/5 hover:bg-cloud/10 text-navy-300 hover:text-cloud border border-cloud/10 transition-all"
                title={isPlaying ? 'Jeda Rotasi (Pause)' : 'Mulai Rotasi (Play)'}
              >
                {isPlaying ? <Pause className="w-4 h-4 text-gold-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              </button>

              <button
                onClick={() => setCurrentSlideIndex((prev) => (prev - 1 + allParameters.length) % allParameters.length)}
                className="p-2 rounded-xl bg-cloud/5 hover:bg-cloud/10 text-navy-300 hover:text-cloud border border-cloud/10 transition-all"
                title="Parameter Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % allParameters.length)}
                className="p-2 rounded-xl bg-cloud/5 hover:bg-cloud/10 text-navy-300 hover:text-cloud border border-cloud/10 transition-all"
                title="Parameter Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectAndNavigateToChart(activeSlide.department, activeSlide.sample, activeSlide.parameter)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 shadow-md shadow-gold-600/30 transition-all ml-1"
              >
                <span>Analisis Detail Bagan</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Indicator Bar inside Slide */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-cloud/5 border border-cloud/5">
              <span className="text-[10px] text-navy-400 block">Mean Target</span>
              <span className="font-mono font-bold text-sm text-cloud">{activeSlideStats.mean.toFixed(2)}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-cloud/5 border border-cloud/5">
              <span className="text-[10px] text-navy-400 block">%CV</span>
              <span className="font-mono font-bold text-sm text-navy-200">{activeSlideStats.cv.toFixed(2)}%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-cloud/5 border border-cloud/5">
              <span className="text-[10px] text-navy-400 block">Batas UCL (+3SD)</span>
              <span className="font-mono font-bold text-sm text-rose-400">{activeSlideStats.ucl.toFixed(2)}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-cloud/5 border border-cloud/5">
              <span className="text-[10px] text-navy-400 block">Pelanggaran Westgard</span>
              <span className={`font-mono font-bold text-sm ${activeSlideViolations.length > 0 ? 'text-gold-400' : 'text-emerald-400'}`}>
                {activeSlideViolations.length} aturan
              </span>
            </div>
          </div>

          {/* Chart Preview */}
          <div className="pt-2">
            <LeveyJenningsChart
              dataPoints={activeSlidePoints}
              stats={activeSlideStats}
              pointViolations={activeSlideViolationsMap}
              parameter={activeSlide.parameter}
            />
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* 3. BENTO GRID BAWAH (2 KOLOM) */}
      {/* ========================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ==================== KOLOM KIRI ==================== */}
        {/* DAFTAR PELANGGARAN ATURAN WESTGARD SELURUH PARAMETER */}
        <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cloud/10">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-400" />
              <h3 className="font-display font-semibold text-cloud text-sm">
                Pelanggaran Westgard Seluruh Parameter
              </h3>
            </div>
            <span className="text-xs text-rose-400 font-bold">
              {filteredViolations.length} Parameter
            </span>
          </div>

          {/* Filters & Search */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" />
              <input
                type="text"
                value={westgardSearch}
                onChange={(e) => setWestgardSearch(e.target.value)}
                placeholder="Cari parameter, sampel, atau departemen..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-navy-900/90 border border-cloud/10 text-xs text-cloud placeholder-navy-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Filter Severity */}
              <div className="flex items-center gap-1 bg-cloud/5 p-0.5 rounded-lg border border-cloud/5 text-[11px]">
                <button
                  onClick={() => setWestgardFilter('ALL')}
                  className={`px-2 py-0.5 rounded-md ${westgardFilter === 'ALL' ? 'bg-gold-500 text-navy-950 font-semibold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  Semua ({paramViolationSummary.filter((p) => p.total > 0).length})
                </button>
                <button
                  onClick={() => setWestgardFilter('REJECTION')}
                  className={`px-2 py-0.5 rounded-md ${westgardFilter === 'REJECTION' ? 'bg-rose-500 text-cloud font-semibold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  Rejection ({paramViolationSummary.filter((p) => p.rejections > 0).length})
                </button>
                <button
                  onClick={() => setWestgardFilter('WARNING')}
                  className={`px-2 py-0.5 rounded-md ${westgardFilter === 'WARNING' ? 'bg-gold-500 text-navy-950 font-bold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  Warning ({paramViolationSummary.filter((p) => p.warnings > 0).length})
                </button>
              </div>

              {/* Sort dropdown */}
              <select
                value={westgardSort}
                onChange={(e: any) => setWestgardSort(e.target.value)}
                className="px-2 py-1 rounded-lg bg-navy-900 border border-cloud/10 text-[11px] text-navy-300 focus:outline-none"
              >
                <option value="MOST">Pelanggaran Terbanyak</option>
                <option value="LEAST">Pelanggaran Tersedikit</option>
                <option value="LATEST">Tanggal Terbaru</option>
                <option value="NAME">Nama Parameter (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Violations Item List */}
          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {filteredViolations.length === 0 ? (
              <div className="py-8 text-center text-navy-400 text-xs">
                Tidak ada data pelanggaran yang sesuai dengan filter.
              </div>
            ) : (
              filteredViolations.map((item) => (
                <div
                  key={item.key}
                  className="p-3 rounded-xl bg-cloud/5 hover:bg-cloud/10 border border-cloud/5 transition-all text-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-cloud">{item.parameter}</h4>
                      <p className="text-[11px] text-navy-400">
                        {item.department} • {item.sample}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.rejections > 0 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          {item.rejections} Reject
                        </span>
                      )}
                      {item.warnings > 0 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30">
                          {item.warnings} Warn
                        </span>
                      )}
                    </div>
                  </div>

                  {item.latestViolation && (
                    <div className="p-2 rounded-lg bg-black/40 border border-cloud/5 text-[11px]">
                      <span className="text-rose-300 font-mono font-bold mr-1.5">
                        [{item.latestViolation.rule}]
                      </span>
                      <span className="text-navy-300 line-clamp-1">
                        {item.latestViolation.description}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => onSelectAndNavigateToChart(item.department, item.sample, item.parameter)}
                      className="flex items-center gap-1 text-[11px] font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      <span>Buka Bagan Levey-Jennings</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ==================== KOLOM KANAN ==================== */}
        {/* PENGINGAT FREKUENSI PENGUJIAN (TESTING FREQUENCY REMINDER) */}
        <div className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cloud/10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gold-400" />
              <h3 className="font-display font-semibold text-cloud text-sm">
                Pengingat Frekuensi Pengujian QC
              </h3>
            </div>
            <span className="text-xs text-gold-400 font-bold">
              {frequencyItems.filter((f) => f.isOverdue).length} Overdue
            </span>
          </div>

          {/* Filters & Search */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" />
              <input
                type="text"
                value={freqSearch}
                onChange={(e) => setFreqSearch(e.target.value)}
                placeholder="Cari parameter atau frekuensi uji..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-navy-900/90 border border-cloud/10 text-xs text-cloud placeholder-navy-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 bg-cloud/5 p-0.5 rounded-lg border border-cloud/5 text-[11px]">
                <button
                  onClick={() => setFreqStatusFilter('ALL')}
                  className={`px-2 py-0.5 rounded-md ${freqStatusFilter === 'ALL' ? 'bg-gold-500 text-navy-950 font-semibold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  Semua ({frequencyItems.length})
                </button>
                <button
                  onClick={() => setFreqStatusFilter('OVERDUE')}
                  className={`px-2 py-0.5 rounded-md ${freqStatusFilter === 'OVERDUE' ? 'bg-rose-500 text-cloud font-semibold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  Overdue ({frequencyItems.filter((f) => f.isOverdue).length})
                </button>
                <button
                  onClick={() => setFreqStatusFilter('ON_SCHEDULE')}
                  className={`px-2 py-0.5 rounded-md ${freqStatusFilter === 'ON_SCHEDULE' ? 'bg-emerald-600 text-cloud font-semibold' : 'text-navy-400 hover:text-cloud'}`}
                >
                  On Schedule ({frequencyItems.filter((f) => !f.isOverdue).length})
                </button>
              </div>

              <select
                value={freqIntervalFilter}
                onChange={(e) => setFreqIntervalFilter(e.target.value)}
                className="px-2 py-1 rounded-lg bg-navy-900 border border-cloud/10 text-[11px] text-navy-300 focus:outline-none"
              >
                <option value="ALL">Semua Frekuensi</option>
                <option value="weekly">Mingguan (Weekly)</option>
                <option value="2 Weeks">2 Mingguan (2 Weeks)</option>
                <option value="Monthly">Bulanan (Monthly)</option>
              </select>
            </div>
          </div>

          {/* Frequency Item List */}
          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {filteredFrequencyItems.length === 0 ? (
              <div className="py-8 text-center text-navy-400 text-xs">
                Tidak ada data frekuensi pengujian yang cocok.
              </div>
            ) : (
              filteredFrequencyItems.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-cloud/5 hover:bg-cloud/10 border border-cloud/5 transition-all text-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-cloud">{item.parameter}</h4>
                        <p className="text-[11px] text-navy-400">
                          {item.department} • {item.sample}
                        </p>
                      </div>

                      {item.isOverdue ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 shrink-0">
                          OVERDUE ({item.daysSinceLastTest} hari)
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                          ON SCHEDULE
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] p-2 rounded-lg bg-black/40 border border-cloud/5">
                      <div>
                        <span className="text-navy-400 block text-[10px]">Jadwal Rutin:</span>
                        <strong className="text-gold-300">{item.frequency}</strong> (maks {item.intervalDays} hr)
                      </div>
                      <div>
                        <span className="text-navy-400 block text-[10px]">Uji Terakhir:</span>
                        <span className="text-navy-200">
                          {item.lastTestDate || 'Belum ada data'} ({item.daysSinceLastTest !== null ? `${item.daysSinceLastTest} hari lalu` : '-'})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      {onNavigateToInput && (
                        <button
                          onClick={() => onNavigateToInput!(item.department, item.sample, item.parameter)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 border border-gold-500/30 transition-all"
                        >
                          <PlusCircle className="w-3 h-3" />
                          <span>Input QC Baru</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
