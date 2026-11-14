import React, { useState } from 'react';
import { X, FileText, Download, Check, Sparkles, UserCheck } from 'lucide-react';
import { QCDataPoint, QCStats, WestgardRuleViolation, PDFSignOffConfig } from '../types/sqc';
import { generateQCReportPDF } from '../utils/pdfGenerator';

interface QCFormPDFModalProps {
  isOpen: boolean;
  onClose: () => void;
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  stats: QCStats;
  dataPoints: QCDataPoint[];
  pointViolations: Map<number, WestgardRuleViolation[]>;
}

const PRESET_ROLES = [
  'Analis Laboratorium',
  'QAQC Officer',
  'QAQC Coordinator',
  'Group Leader',
  'Petroelum Chemistry Manager',
  'PVT Manager',
  'Geoscience Manager',
  '__CUSTOM__'
];

export const QCFormPDFModal: React.FC<QCFormPDFModalProps> = ({
  isOpen,
  onClose,
  department,
  sample,
  parameter,
  frequency,
  stats,
  dataPoints,
  pointViolations
}) => {
  const [mode, setMode] = useState<'filled' | 'blank'>('filled');
  const [blankRowCount, setBlankRowCount] = useState(16);
  const [docNo, setDocNo] = useState('FRM/PET/CHE-202');
  const [revision, setRevision] = useState('00');
  const [effectiveDate, setEffectiveDate] = useState(new Date().toISOString().split('T')[0]);
  const [pageNumber, setPageNumber] = useState('1 dari 1');

  // Sign-off column 1: Preparer / Tester
  const [preparerName, setPreparerName] = useState('Budi Santoso, S.Si');
  const [preparerRoleSelect, setPreparerRoleSelect] = useState('Analis Laboratorium');
  const [preparerCustomRole, setPreparerCustomRole] = useState('');

  // Sign-off column 2: Verifier / QAQC
  const [verifierName, setVerifierName] = useState('Dewi Kartika, S.T');
  const [verifierRoleSelect, setVerifierRoleSelect] = useState('QAQC Officer');
  const [verifierCustomRole, setVerifierCustomRole] = useState('');

  // Sign-off column 3: Approver / Manager
  const [approverName, setApproverName] = useState('Ir. H. Gunawan, M.Sc');
  const [approverRoleSelect, setApproverRoleSelect] = useState('Petroelum Chemistry Manager');
  const [approverCustomRole, setApproverCustomRole] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);

    const config: PDFSignOffConfig = {
      mode,
      blankRowCount,
      docNo,
      revision,
      effectiveDate,
      pageNumber,
      preparerName,
      preparerRole: preparerRoleSelect === '__CUSTOM__' ? preparerCustomRole : preparerRoleSelect,
      verifierName,
      verifierRole: verifierRoleSelect === '__CUSTOM__' ? verifierCustomRole : verifierRoleSelect,
      approverName,
      approverRole: approverRoleSelect === '__CUSTOM__' ? approverCustomRole : approverRoleSelect
    };

    try {
      generateQCReportPDF(
        department,
        sample,
        parameter,
        frequency,
        stats,
        dataPoints,
        pointViolations,
        config
      );
      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);
    } catch (e) {
      console.error('Failed to generate PDF:', e);
      setIsGenerating(false);
      alert('Terjadi kesalahan saat menghasilkan PDF. Silakan periksa konsol.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-2xl my-6 glass-card rounded-2xl p-6 border border-white/10 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">
              Generator Formulir Kendali Mutu (PDF)
            </h3>
            <p className="text-xs text-slate-400">
              Dokumen Standar Laboratorium (ISO/IEC 17025 Compliant)
            </p>
          </div>
        </div>

        <div className="space-y-5 text-xs max-h-[75vh] overflow-y-auto pr-1.5">
          {/* 1. Mode Formulir */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <span className="font-semibold text-slate-300 block">Pilihan Format Dokumen</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setMode('filled')}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  mode === 'filled'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  name="pdfMode"
                  checked={mode === 'filled'}
                  onChange={() => setMode('filled')}
                  className="mt-0.5 text-indigo-500 focus:ring-0"
                />
                <div>
                  <strong className="block text-white text-xs">Formulir Rekaman Terisi</strong>
                  <span className="text-[11px] text-slate-400">
                    Memuat riwayat seluruh titik QC ({dataPoints.length} run), Z-Score, status Westgard, & plot Levey-Jennings lengkap.
                  </span>
                </div>
              </label>

              <label
                onClick={() => setMode('blank')}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  mode === 'blank'
                    ? 'bg-amber-500/20 border-amber-500 text-white shadow-md'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  name="pdfMode"
                  checked={mode === 'blank'}
                  onChange={() => setMode('blank')}
                  className="mt-0.5 text-amber-500 focus:ring-0"
                />
                <div>
                  <strong className="block text-white text-xs">Formulir Kosong (Blank Form)</strong>
                  <span className="text-[11px] text-slate-400">
                    Format cetak siap pakai di meja laboratorium dengan baris kosong dan grid grafik kosong untuk plotting manual.
                  </span>
                </div>
              </label>
            </div>

            {/* Row Count selector if Blank Form */}
            {mode === 'blank' && (
              <div className="pt-2 flex items-center justify-between border-t border-white/5">
                <span className="text-slate-300">Jumlah Baris Kosong Pengisian Manual:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="8"
                    max="25"
                    value={blankRowCount}
                    onChange={(e) => setBlankRowCount(Number(e.target.value))}
                    className="w-32 accent-amber-500 cursor-pointer"
                  />
                  <span className="font-mono font-bold text-amber-400 w-8 text-right">
                    {blankRowCount}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 2. Metadata Dokumen */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <span className="font-semibold text-slate-300 block">Metadata Dokumen Mutu</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">No. Dokumen</label>
                <input
                  type="text"
                  value={docNo}
                  onChange={(e) => setDocNo(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Revisi</label>
                <input
                  type="text"
                  value={revision}
                  onChange={(e) => setRevision(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Tgl Terbit</label>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Halaman</label>
                <input
                  type="text"
                  value={pageNumber}
                  onChange={(e) => setPageNumber(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* 3. Pengesahan 3 Kolom */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-slate-300">
                Tabel Otorisasi & Pengesahan (3 Kolom)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Kolom 1: Dibuat / Diuji */}
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <span className="font-bold text-amber-300 block text-[11px]">
                  1. Dibuat / Diuji Oleh:
                </span>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Personel</label>
                  <input
                    type="text"
                    value={preparerName}
                    onChange={(e) => setPreparerName(e.target.value)}
                    placeholder="Nama Analis"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Pilihan Jabatan</label>
                  <select
                    value={preparerRoleSelect}
                    onChange={(e) => setPreparerRoleSelect(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {PRESET_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r === '__CUSTOM__' ? 'Kustom / Input Bebas...' : r}
                      </option>
                    ))}
                  </select>
                </div>
                {preparerRoleSelect === '__CUSTOM__' && (
                  <input
                    type="text"
                    value={preparerCustomRole}
                    onChange={(e) => setPreparerCustomRole(e.target.value)}
                    placeholder="Ketik jabatan kustom..."
                    className="w-full px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-200 text-xs focus:outline-none"
                  />
                )}
              </div>

              {/* Kolom 2: Diperiksa / Diverifikasi */}
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <span className="font-bold text-cyan-300 block text-[11px]">
                  2. Diperiksa / Diverifikasi:
                </span>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Personel</label>
                  <input
                    type="text"
                    value={verifierName}
                    onChange={(e) => setVerifierName(e.target.value)}
                    placeholder="Nama Verifikator"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Pilihan Jabatan</label>
                  <select
                    value={verifierRoleSelect}
                    onChange={(e) => setVerifierRoleSelect(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {PRESET_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r === '__CUSTOM__' ? 'Kustom / Input Bebas...' : r}
                      </option>
                    ))}
                  </select>
                </div>
                {verifierRoleSelect === '__CUSTOM__' && (
                  <input
                    type="text"
                    value={verifierCustomRole}
                    onChange={(e) => setVerifierCustomRole(e.target.value)}
                    placeholder="Ketik jabatan kustom..."
                    className="w-full px-2.5 py-1 rounded-lg bg-slate-950 border border-cyan-500/40 text-cyan-200 text-xs focus:outline-none"
                  />
                )}
              </div>

              {/* Kolom 3: Disetujui Oleh */}
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <span className="font-bold text-emerald-300 block text-[11px]">
                  3. Disetujui Oleh:
                </span>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Personel</label>
                  <input
                    type="text"
                    value={approverName}
                    onChange={(e) => setApproverName(e.target.value)}
                    placeholder="Nama Manajer"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Pilihan Jabatan</label>
                  <select
                    value={approverRoleSelect}
                    onChange={(e) => setApproverRoleSelect(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {PRESET_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r === '__CUSTOM__' ? 'Kustom / Input Bebas...' : r}
                      </option>
                    ))}
                  </select>
                </div>
                {approverRoleSelect === '__CUSTOM__' && (
                  <input
                    type="text"
                    value={approverCustomRole}
                    onChange={(e) => setApproverCustomRole(e.target.value)}
                    placeholder="Ketik jabatan kustom..."
                    className="w-full px-2.5 py-1 rounded-lg bg-slate-950 border border-emerald-500/40 text-emerald-200 text-xs focus:outline-none"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between pt-5 mt-4 border-t border-white/10">
          <div className="text-[11px] text-slate-400 truncate max-w-xs">
            Parameter: <strong className="text-white">{parameter}</strong>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-300 hover:text-white rounded-xl hover:bg-white/5 transition-all"
            >
              Tutup
            </button>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? 'Mencetak PDF...' : 'Unduh Dokumen PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
