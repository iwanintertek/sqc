import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ReferenceLine,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { QCDataPoint, QCStats, WestgardRuleViolation } from '../types/sqc';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

interface LeveyJenningsChartProps {
  dataPoints: QCDataPoint[];
  stats: QCStats;
  pointViolations: Map<number, WestgardRuleViolation[]>;
  parameter: string;
  /** Layar HP: label batas singkat dan ruang tepi kecil. */
  compact?: boolean;
}

export const LeveyJenningsChart: React.FC<LeveyJenningsChartProps> = ({
  dataPoints,
  stats,
  pointViolations,
  parameter,
  compact = false
}) => {
  const refLabel = (name: string, value: number) => (compact ? name : `${name} (${value.toFixed(2)})`);

  // Format data for Recharts
  const chartData = dataPoints.map((pt, idx) => {
    const violations = pointViolations.get(idx) || [];
    const hasRejection = violations.some((v) => v.severity === 'REJECTION');
    const hasWarning = violations.some((v) => v.severity === 'WARNING');
    const zScore = stats.sd > 0 ? (pt.value - stats.mean) / stats.sd : 0;

    return {
      runNumber: pt.runNumber,
      date: pt.date,
      value: pt.value,
      analyst: pt.analyst,
      notes: pt.notes,
      zScore: Number(zScore.toFixed(2)),
      hasRejection,
      hasWarning,
      violations
    };
  });

  // Dynamic Y-axis domain
  const effectiveSD = stats.sd > 0 ? stats.sd : 1;
  const yDomainMin = Number((stats.mean - 3.7 * effectiveSD).toFixed(3));
  const yDomainMax = Number((stats.mean + 3.7 * effectiveSD).toFixed(3));

  // Custom Dot renderer
  const renderCustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (cx === undefined || cy === undefined) return null;

    if (payload.hasRejection) {
      return (
        <g key={`dot-rej-${payload.runNumber}`}>
          {/* Pulsing outer ring for Rejection */}
          <circle
            cx={cx}
            cy={cy}
            r={7}
            fill="none"
            stroke="#ef4444"
            strokeWidth={1.5}
            strokeDasharray="3 2"
            className="animate-pulse"
          />
          <circle cx={cx} cy={cy} r={4.5} fill="#ef4444" />
        </g>
      );
    }

    if (payload.hasWarning) {
      return (
        <g key={`dot-warn-${payload.runNumber}`}>
          {/* Dashed outer ring for Warning */}
          <circle
            cx={cx}
            cy={cy}
            r={6.5}
            fill="none"
            stroke="#f97316"
            strokeWidth={1.5}
            strokeDasharray="2 2"
          />
          <circle cx={cx} cy={cy} r={4} fill="#f97316" />
        </g>
      );
    }

    // Normal dot
    return (
      <circle
        key={`dot-norm-${payload.runNumber}`}
        cx={cx}
        cy={cy}
        r={3.5}
        fill="#ECECEC"
        stroke="#E6AF2E"
        strokeWidth={1}
      />
    );
  };

  // Custom Tooltip component
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card rounded-xl p-3 border border-cloud/20 shadow-xl text-xs space-y-1.5 max-w-xs">
          <div className="flex items-center justify-between border-b border-cloud/10 pb-1.5 gap-2">
            <span className="font-bold text-cloud font-mono">
              Run #{data.runNumber} ({data.date})
            </span>
            {data.hasRejection ? (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                REJECTION
              </span>
            ) : data.hasWarning ? (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30">
                WARNING
              </span>
            ) : (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                PASSED
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1 text-[11px]">
            <span className="text-navy-400">Hasil Analisis:</span>
            <span className="font-mono font-bold text-cloud text-right">
              {data.value.toFixed(2)}
            </span>

            <span className="text-navy-400">Penyimpangan SD:</span>
            <span
              className={`font-mono font-bold text-right ${
                Math.abs(data.zScore) > 3
                  ? 'text-rose-400'
                  : Math.abs(data.zScore) > 2
                  ? 'text-gold-400'
                  : 'text-gold-300'
              }`}
            >
              {data.zScore > 0 ? '+' : ''}
              {data.zScore} SD
            </span>

            <span className="text-navy-400">Analis:</span>
            <span className="text-navy-200 text-right truncate">{data.analyst || '-'}</span>
          </div>

          {data.violations && data.violations.length > 0 && (
            <div className="pt-1.5 border-t border-cloud/10 space-y-1">
              <span className="text-[10px] font-semibold text-rose-300 block">
                Pelanggaran Aturan Westgard:
              </span>
              {data.violations.map((v: WestgardRuleViolation, i: number) => (
                <div key={i} className="text-[10px] text-navy-300 bg-rose-500/10 p-1 rounded border border-rose-500/20">
                  <strong className="text-rose-400">[{v.rule}]:</strong> {v.description}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`w-full ${compact ? 'h-64' : 'h-80 sm:h-96'}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={compact ? { top: 10, right: 40, left: 0, bottom: 16 } : { top: 20, right: 30, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(236,236,236,0.06)" />

          <XAxis
            dataKey="runNumber"
            stroke="#a3a9c0"
            tick={{ fill: '#a3a9c0', fontSize: 11 }}
            tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            label={{ value: 'Run # (Nomor Pengujian)', position: 'insideBottom', offset: -10, fill: '#8189a6', fontSize: 11 }}
          />

          <YAxis
            width={compact ? 52 : 60}
            domain={[yDomainMin, yDomainMax]}
            stroke="#a3a9c0"
            tick={{ fill: '#a3a9c0', fontSize: 11, fontFamily: 'JetBrains Mono' }}
            tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            tickFormatter={(val) => val.toFixed(2)}
          />

          <Tooltip content={<CustomTooltip />} />

          {/* 7 Batas Kendali Levey-Jennings */}
          {/* +3SD (UCL) */}
          <ReferenceLine
            y={stats.ucl}
            stroke="#ef4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: refLabel('+3SD', stats.ucl), fill: '#ef4444', position: 'right', fontSize: 10 }}
          />

          {/* +2SD (UWL) */}
          <ReferenceLine
            y={stats.uwl}
            stroke="#f97316"
            strokeDasharray="4 4"
            strokeWidth={1.2}
            label={{ value: refLabel('+2SD', stats.uwl), fill: '#f97316', position: 'right', fontSize: 10 }}
          />

          {/* +1SD */}
          <ReferenceLine
            y={stats.ucl1sd}
            stroke="#8189a6"
            strokeDasharray="2 3"
            strokeWidth={1}
            label={{ value: refLabel('+1SD', stats.ucl1sd), fill: '#8189a6', position: 'right', fontSize: 9 }}
          />

          {/* Mean (Center Line) */}
          <ReferenceLine
            y={stats.cl}
            stroke="#10b981"
            strokeWidth={2}
            label={{ value: refLabel('Mean', stats.cl), fill: '#10b981', position: 'right', fontSize: 11, fontWeight: 'bold' }}
          />

          {/* -1SD */}
          <ReferenceLine
            y={stats.lcl1sd}
            stroke="#8189a6"
            strokeDasharray="2 3"
            strokeWidth={1}
            label={{ value: refLabel('-1SD', stats.lcl1sd), fill: '#8189a6', position: 'right', fontSize: 9 }}
          />

          {/* -2SD (LWL) */}
          <ReferenceLine
            y={stats.lwl}
            stroke="#f97316"
            strokeDasharray="4 4"
            strokeWidth={1.2}
            label={{ value: refLabel('-2SD', stats.lwl), fill: '#f97316', position: 'right', fontSize: 10 }}
          />

          {/* -3SD (LCL) */}
          <ReferenceLine
            y={stats.lcl}
            stroke="#ef4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: refLabel('-3SD', stats.lcl), fill: '#ef4444', position: 'right', fontSize: 10 }}
          />

          {/* Main Line with Custom Dots */}
          <Line
            type="monotone"
            dataKey="value"
            stroke="#F5D061"
            strokeWidth={2}
            // Di HP grafik harus langsung terbaca setelah scan.
            isAnimationActive={!compact}
            dot={renderCustomDot as any}
            activeDot={{ r: 6, fill: '#F5D061', stroke: '#ffffff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
