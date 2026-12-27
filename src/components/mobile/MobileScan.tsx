import React, { useState } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { CameraScanner } from '../ScanCodeInput';

interface MobileScanProps {
  /** Data pengujian sudah dimuat; sebelum itu ID apa pun akan tampak tidak terdaftar. */
  ready: boolean;
  /** Mengembalikan pesan galat, atau null bila pengujian terbuka. */
  onScan: (text: string) => string | null;
}

export const MobileScan: React.FC<MobileScanProps> = ({ ready, onScan }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  if (!ready) return <p className="py-16 text-center text-sm text-navy-300">Memuat data pengujian…</p>;

  const submit = (value: string) => {
    if (!value.trim()) return;
    setError(onScan(value) || '');
  };

  return (
    <div className="space-y-5">
      {error ? (
        <div role="alert" className="p-5 rounded-2xl bg-rose-500/15 text-center space-y-4">
          <p className="flex items-center justify-center gap-2 text-base text-rose-100"><AlertCircle className="w-5 h-5 shrink-0" /> {error}</p>
          <button type="button" onClick={() => setError('')} className="h-12 px-6 inline-flex items-center gap-2 rounded-xl bg-gold-500 text-navy-950 font-bold">
            <RotateCcw className="w-5 h-5" /> Scan lagi
          </button>
        </div>
      ) : (
        <>
          <CameraScanner tall onRead={submit} />
          <p className="text-center text-sm text-navy-200">Arahkan kamera ke QR atau barcode pada stiker.</p>
        </>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
        className="space-y-2"
      >
        <label htmlFor="mobile-code" className="block text-sm text-navy-200">Atau ketik nomor ID</label>
        <div className="flex gap-2">
          <input
            id="mobile-code"
            value={text}
            onChange={(e) => setText(e.target.value)}
            inputMode="numeric"
            autoComplete="off"
            enterKeyHint="go"
            placeholder="Contoh: 12 untuk SQC-00012"
            className="flex-1 min-w-0 h-12 px-4 rounded-xl bg-navy-800 border border-cloud/10 text-base font-mono placeholder-navy-400 focus:outline-none focus:border-gold-500"
          />
          <button type="submit" className="h-12 px-5 rounded-xl bg-cloud/10 border border-cloud/20 font-bold">Buka</button>
        </div>
      </form>
    </div>
  );
};
