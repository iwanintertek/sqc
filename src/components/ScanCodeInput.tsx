import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Camera, ScanLine, X } from 'lucide-react';

interface ScanCodeInputProps {
  /** Mengembalikan pesan galat, atau null bila ID ditemukan. */
  onScan: (text: string) => string | null;
}

/** Kolom scan stiker: scanner USB (mengetik lalu Enter), ketik manual, atau kamera. */
export const ScanCodeInput: React.FC<ScanCodeInputProps> = ({ onScan }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [camera, setCamera] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // Siap scan begitu halaman dibuka; di layar sentuh dilewati agar keyboard tidak muncul.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus();
  }, []);

  const submit = (value: string) => {
    if (!value.trim()) return;
    const problem = onScan(value);
    setError(problem || '');
    setText('');
  };

  return (
    <div className="glass-card rounded-2xl p-4 border border-gold-500/30 shadow-xl space-y-2">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
        className="flex flex-wrap items-center gap-2"
      >
        <label htmlFor="scan-code" className="flex items-center gap-2 text-xs font-semibold text-gold-300">
          <ScanLine className="w-4 h-4" />
          Scan Stiker QC
        </label>
        <input
          id="scan-code"
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
          placeholder="Scan QR/barcode atau ketik ID, mis. SQC-00012"
          className="flex-1 min-w-48 px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs font-mono placeholder-navy-500 focus:outline-none focus:border-gold-500"
        />
        <button type="submit" className="px-3 py-2 rounded-xl text-xs font-bold bg-gold-500 hover:bg-gold-400 text-navy-950">
          Pilih
        </button>
        <button
          type="button"
          onClick={() => setCamera(true)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-cloud/5 hover:bg-cloud/10 text-cloud border border-cloud/10"
        >
          <Camera className="w-4 h-4" />
          Kamera
        </button>
      </form>
      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </p>
      )}
      {camera && (
        <CameraScanner
          onClose={() => setCamera(false)}
          onRead={(value) => {
            setCamera(false);
            submit(value);
          }}
        />
      )}
    </div>
  );
};

export const CameraScanner: React.FC<{ onRead: (text: string) => void; onClose?: () => void; tall?: boolean }> = ({ onRead, onClose, tall }) => {
  const video = useRef<HTMLVideoElement>(null);
  const read = useRef(onRead);
  read.current = onRead;
  const [error, setError] = useState('');

  useEffect(() => {
    let done = false;
    let stop: (() => void) | null = null;
    (async () => {
      try {
        // Dimuat hanya saat kamera dipakai (QR dan barcode 1D).
        const { BrowserMultiFormatReader } = await import('@zxing/browser');
        if (done || !video.current) return;
        const controls = await new BrowserMultiFormatReader().decodeFromConstraints(
          { video: { facingMode: 'environment' } },
          video.current,
          (result, _err, c) => {
            if (!result || done) return;
            done = true;
            c.stop();
            read.current(result.getText());
          }
        );
        stop = () => controls.stop();
        if (done) stop();
      } catch (e: any) {
        if (done) return;
        setError(
          e?.name === 'NotAllowedError'
            ? 'Izin kamera ditolak. Izinkan kamera di pengaturan browser, atau ketik ID-nya.'
            : 'Kamera tidak dapat dibuka. Ketik ID pada stiker sebagai gantinya.'
        );
      }
    })();
    return () => {
      done = true;
      stop?.();
    };
  }, []);

  return (
    <div className="relative rounded-xl overflow-hidden bg-black border border-cloud/10">
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Tutup kamera" className="absolute top-2 right-2 z-10 p-1.5 rounded-lg bg-navy-950/80 text-cloud">
          <X className="w-4 h-4" />
        </button>
      )}
      {error ? (
        <p className="p-6 pr-12 text-xs text-rose-300">{error}</p>
      ) : (
        <>
          <video ref={video} className={`w-full object-cover ${tall ? 'h-[45dvh]' : 'max-h-72'}`} muted playsInline />
          {tall && <span aria-hidden="true" className="absolute inset-0 m-auto w-52 h-52 rounded-2xl border-4 border-gold-400" />}
        </>
      )}
    </div>
  );
};
