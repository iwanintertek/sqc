import React, { useEffect, useState } from 'react';
import { X, FileText, Download, Check, Sparkles, UserCheck } from 'lucide-react';
import {
  QCDataPoint,
  QCStats,
  WestgardRuleViolation,
  PDFSignOffConfig,
  Signatory,
  SignatoryKind,
  SIGNATORY_KINDS,
  SIGNATORY_KIND_LABELS
} from '../types/sqc';
import { generateQCReportPDF } from '../utils/pdfGenerator';

interface QCFormPDFModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserName: string;
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  stats: QCStats;
  dataPoints: QCDataPoint[];
  pointViolations: Map<number, WestgardRuleViolation[]>;
}

interface SignColumn {
  /** ID referensi terpilih; kosong = nama diketik manual (tanpa tanda tangan tersimpan). */
  refId: string;
  name: string;
  title: string;
  signature: string | null;
  useSignature: boolean;
}
const emptyColumn = (): SignColumn => ({ refId: '', name: '', title: '', signature: null, useSignature: true });
const fromSignatory = (s: Signatory): SignColumn => ({
  refId: String(s.id),
  name: s.name,
  title: s.title,
  signature: s.signature,
  useSignature: true
});
const KIND_COLOR: Record<SignatoryKind, string> = {
  preparer: 'text-gold-300',
  verifier: 'text-navy-100',
  approver: 'text-emerald-300'
};

export const QCFormPDFModal: React.FC<QCFormPDFModalProps> = ({
  isOpen,
  onClose,
  currentUserName,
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

  // Pengesahan: diisi dari halaman "Pengesahan & TTD"
  const [signatories, setSignatories] = useState<Signatory[]>([]);
  const [signError, setSignError] = useState(false);
  const [signs, setSigns] = useState<Record<SignatoryKind, SignColumn>>({
    preparer: emptyColumn(),
    verifier: emptyColumn(),
    approver: emptyColumn()
  });
  const setSign = (kind: SignatoryKind, patch: Partial<SignColumn>) =>
    setSigns((prev) => ({ ...prev, [kind]: { ...prev[kind], ...patch } }));

  useEffect(() => {
    if (!isOpen) return;
    let live = true;
    fetch('/api/signatories')
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const list: Signatory[] = (await res.json()).signatories;
        if (!live) return;
        setSignError(false);
        setSignatories(list);
        const pick = (kind: SignatoryKind) => {
          const own = list.filter((s) => s.kind === kind);
          // "Dibuat oleh": utamakan akun yang login bila namanya ada di referensi.
          const me = kind === 'preparer' ? own.find((s) => s.name.toLowerCase() === currentUserName.toLowerCase()) : undefined;
          const chosen = me || own.find((s) => s.is_default);
          if (chosen) return fromSignatory(chosen);
          return kind === 'preparer' ? { ...emptyColumn(), name: currentUserName, title: 'Analis Laboratorium' } : emptyColumn();
        };
        setSigns({ preparer: pick('preparer'), verifier: pick('verifier'), approver: pick('approver') });
      })
      .catch(() => live && setSignError(true));
    return () => {
      live = false;
    };
  }, [isOpen, currentUserName]);

  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const signInput =
    'w-full px-2.5 py-1.5 rounded-lg bg-navy-950 border border-cloud/10 text-cloud text-xs focus:outline-none focus:border-gold-500';
  // Formulir kosong tidak pernah ditandatangani di muka.
  const signatureOf = (kind: SignatoryKind) => (mode === 'filled' && signs[kind].useSignature ? signs[kind].signature : null);

  const handleGenerate = () => {
    setIsGenerating(true);

    const config: PDFSignOffConfig = {
      mode,
      blankRowCount,
      docNo,
      revision,
      effectiveDate,
      pageNumber,
      preparerName: signs.preparer.name,
      preparerRole: signs.preparer.title,
      preparerSignature: signatureOf('preparer'),
      verifierName: signs.verifier.name,
      verifierRole: signs.verifier.title,
      verifierSignature: signatureOf('verifier'),
      approverName: signs.approver.name,
      approverRole: signs.approver.title,
      approverSignature: signatureOf('approver')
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-2xl my-6 glass-card rounded-2xl p-6 border border-cloud/10 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-navy-400 hover:text-cloud p-1 rounded-lg hover:bg-cloud/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-gold-500 to-gold-600 flex items-center justify-center text-navy-950 shadow-lg shadow-gold-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-cloud">
              Generator Formulir Kendali Mutu (PDF)
            </h3>
            <p className="text-xs text-navy-400">
              Dokumen Standar Laboratorium (ISO/IEC 17025 Compliant)
            </p>
          </div>
        </div>

        <div className="space-y-5 text-xs max-h-[75vh] overflow-y-auto pr-1.5">
          {/* 1. Mode Formulir */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/10 space-y-3">
            <span className="font-semibold text-navy-300 block">Pilihan Format Dokumen</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setMode('filled')}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  mode === 'filled'
                    ? 'bg-gold-600/20 border-gold-500 text-cloud shadow-md'
                    : 'bg-cloud/5 border-cloud/5 text-navy-400 hover:border-cloud/20'
                }`}
              >
                <input
                  type="radio"
                  name="pdfMode"
                  checked={mode === 'filled'}
                  onChange={() => setMode('filled')}
                  className="mt-0.5 text-gold-500 focus:ring-0"
                />
                <div>
                  <strong className="block text-cloud text-xs">Formulir Rekaman Terisi</strong>
                  <span className="text-[11px] text-navy-400">
                    Memuat riwayat seluruh titik QC ({dataPoints.length} run), Z-Score, status Westgard, & plot Levey-Jennings lengkap.
                  </span>
                </div>
              </label>

              <label
                onClick={() => setMode('blank')}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  mode === 'blank'
                    ? 'bg-gold-500/20 border-gold-500 text-cloud shadow-md'
                    : 'bg-cloud/5 border-cloud/5 text-navy-400 hover:border-cloud/20'
                }`}
              >
                <input
                  type="radio"
                  name="pdfMode"
                  checked={mode === 'blank'}
                  onChange={() => setMode('blank')}
                  className="mt-0.5 text-gold-500 focus:ring-0"
                />
                <div>
                  <strong className="block text-cloud text-xs">Formulir Kosong (Blank Form)</strong>
                  <span className="text-[11px] text-navy-400">
                    Format cetak siap pakai di meja laboratorium dengan baris kosong dan grid grafik kosong untuk plotting manual.
                  </span>
                </div>
              </label>
            </div>

            {/* Row Count selector if Blank Form */}
            {mode === 'blank' && (
              <div className="pt-2 flex items-center justify-between border-t border-cloud/5">
                <span className="text-navy-300">Jumlah Baris Kosong Pengisian Manual:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="8"
                    max="25"
                    value={blankRowCount}
                    onChange={(e) => setBlankRowCount(Number(e.target.value))}
                    className="w-32 accent-gold-500 cursor-pointer"
                  />
                  <span className="font-mono font-bold text-gold-400 w-8 text-right">
                    {blankRowCount}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 2. Metadata Dokumen */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/10 space-y-3">
            <span className="font-semibold text-navy-300 block">Metadata Dokumen Mutu</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] text-navy-400 mb-1">No. Dokumen</label>
                <input
                  type="text"
                  value={docNo}
                  onChange={(e) => setDocNo(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-navy-900 border border-cloud/10 text-cloud font-mono text-xs focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-navy-400 mb-1">Revisi</label>
                <input
                  type="text"
                  value={revision}
                  onChange={(e) => setRevision(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-navy-900 border border-cloud/10 text-cloud font-mono text-xs focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-navy-400 mb-1">Tgl Terbit</label>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-navy-900 border border-cloud/10 text-cloud text-xs focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-navy-400 mb-1">Halaman</label>
                <input
                  type="text"
                  value={pageNumber}
                  onChange={(e) => setPageNumber(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-navy-900 border border-cloud/10 text-cloud font-mono text-xs focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          </div>

          {/* 3. Pengesahan 3 Kolom */}
          <div className="p-3.5 rounded-xl bg-cloud/5 border border-cloud/10 space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-navy-300">
                Tabel Otorisasi & Pengesahan (3 Kolom)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SIGNATORY_KINDS.map((kind, i) => {
                const sign = signs[kind];
                const options = signatories.filter((s) => s.kind === kind);
                return (
                  <div key={kind} className="p-3 rounded-xl bg-navy-900/80 border border-cloud/10 space-y-2">
                    <span className={`font-bold block text-[11px] ${KIND_COLOR[kind]}`}>
                      {i + 1}. {SIGNATORY_KIND_LABELS[kind]}:
                    </span>
                    <label className="block">
                      <span className="text-[10px] text-navy-400 block mb-0.5">Pilih dari referensi</span>
                      <select
                        value={sign.refId}
                        onChange={(e) => {
                          const s = options.find((o) => String(o.id) === e.target.value);
                          setSign(kind, s ? fromSignatory(s) : emptyColumn());
                        }}
                        className={signInput}
                      >
                        <option value="">Isi manual / kosong</option>
                        {options.map((s) => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-navy-400 block mb-0.5">Nama Personel</span>
                      <input
                        type="text"
                        value={sign.name}
                        // Nama diubah manual: tanda tangan milik orang yang dipilih tidak boleh ikut.
                        onChange={(e) => setSign(kind, { name: e.target.value, refId: '', signature: null })}
                        className={signInput}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-navy-400 block mb-0.5">Jabatan</span>
                      <input type="text" value={sign.title} onChange={(e) => setSign(kind, { title: e.target.value })} className={signInput} />
                    </label>
                    {mode === 'filled' && sign.signature && (
                      <label className="flex items-center gap-1.5 text-[11px] text-navy-200">
                        <input
                          type="checkbox"
                          checked={sign.useSignature}
                          onChange={(e) => setSign(kind, { useSignature: e.target.checked })}
                          className="accent-gold-500"
                        />
                        Sertakan tanda tangan
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
            {signError && <p className="text-[11px] text-rose-300">Referensi pengesahan gagal dimuat. Nama masih bisa diisi manual.</p>}
            {!signError && !signatories.length && (
              <p className="text-[11px] text-navy-400">Referensi masih kosong. Isi lewat menu Pengesahan & TTD.</p>
            )}
            {mode === 'blank' && <p className="text-[11px] text-navy-400">Formulir kosong dicetak tanpa tanda tangan.</p>}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between pt-5 mt-4 border-t border-cloud/10">
          <div className="text-[11px] text-navy-400 truncate max-w-xs">
            Parameter: <strong className="text-cloud">{parameter}</strong>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs text-navy-300 hover:text-cloud rounded-xl hover:bg-cloud/5 transition-all"
            >
              Tutup
            </button>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 shadow-lg shadow-gold-500/20 transition-all disabled:opacity-50"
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
