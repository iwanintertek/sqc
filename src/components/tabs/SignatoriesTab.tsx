import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, Eraser, PenLine, Pencil, Plus, Star, Trash2, Upload, X } from 'lucide-react';
import { Signatory, SIGNATORY_KINDS, SIGNATORY_KIND_LABELS, SignatoryKind } from '../../types/sqc';
import { fileToSignature, trimSignature } from '../../utils/signature';

export const SIGNATORY_TITLES = [
  'Analis Laboratorium',
  'QAQC Officer',
  'QAQC Coordinator',
  'Group Leader',
  'Petroleum Chemistry Manager',
  'PVT Manager',
  'Geoscience Manager'
];

type Draft = Pick<Signatory, 'kind' | 'name' | 'title' | 'signature' | 'is_default'> & { id?: number };
const inputCls = 'w-full px-3 py-2 rounded-xl bg-navy-900 border border-cloud/10 text-cloud text-xs placeholder-navy-500 focus:outline-none focus:border-gold-500';

async function api(url: string, init?: RequestInit) {
  const res = await fetch(url, init && { headers: { 'Content-Type': 'application/json' }, ...init });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'Permintaan gagal. Coba lagi.');
  return json;
}

export const SignatoriesTab: React.FC = () => {
  const [list, setList] = useState<Signatory[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setList((await api('/api/signatories')).signatories);
      setError('');
    } catch (e: any) {
      setError(e.message);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const remove = async (s: Signatory) => {
    if (!window.confirm(`Hapus ${s.name} dari "${SIGNATORY_KIND_LABELS[s.kind]}"?`)) return;
    try {
      await api(`/api/signatories/${s.id}`, { method: 'DELETE' });
      await load();
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="space-y-5">
      <p className="text-xs text-navy-300 max-w-2xl">
        Nama, jabatan, dan tanda tangan di sini menjadi pilihan pada Tabel Otorisasi & Pengesahan saat membuat Formulir PDF.
        Orang bertanda bintang terpilih otomatis.
      </p>
      {error && (
        <p role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </p>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {SIGNATORY_KINDS.map((kind, i) => {
          const people = (list || []).filter((s) => s.kind === kind);
          return (
            <section key={kind} className="glass-card rounded-2xl p-5 border border-cloud/10 shadow-xl space-y-3">
              <h2 className="font-display font-bold text-sm text-cloud">{i + 1}. {SIGNATORY_KIND_LABELS[kind]}</h2>
              {list && !people.length && <p className="text-xs text-navy-400">Belum ada nama.</p>}
              {people.map((s) => (
                <article key={s.id} className="p-3 rounded-xl bg-navy-900/60 border border-cloud/10 text-xs">
                  <div className="h-16 rounded-lg bg-white flex items-center justify-center mb-2">
                    {s.signature ? <img src={s.signature} alt={`Tanda tangan ${s.name}`} className="max-h-14 max-w-[90%]" /> : <span className="text-slate-500">Belum ada tanda tangan</span>}
                  </div>
                  <div className="flex items-start gap-1">
                    <div className="min-w-0 flex-1">
                      <strong className="text-cloud flex items-center gap-1">
                        {s.is_default && <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400 shrink-0" aria-label="Terpilih otomatis" />}
                        <span className="truncate">{s.name}</span>
                      </strong>
                      <span className="text-navy-300">{s.title}</span>
                    </div>
                    <button type="button" onClick={() => setDraft({ ...s })} aria-label={`Ubah ${s.name}`} className="p-1.5 rounded-lg text-navy-300 hover:text-cloud hover:bg-cloud/10"><Pencil className="w-4 h-4" /></button>
                    <button type="button" onClick={() => remove(s)} aria-label={`Hapus ${s.name}`} className="p-1.5 rounded-lg text-navy-300 hover:text-rose-300 hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </article>
              ))}
              <button
                type="button"
                disabled={!list}
                onClick={() => setDraft({ kind, name: '', title: kind === 'preparer' ? SIGNATORY_TITLES[0] : '', signature: null, is_default: !people.length })}
                className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-gold-300 border border-dashed border-gold-500/40 hover:bg-gold-500/10"
              >
                <Plus className="w-4 h-4" /> Tambah nama
              </button>
            </section>
          );
        })}
      </div>
      {draft && <SignatoryDialog draft={draft} onClose={() => setDraft(null)} onSaved={() => { setDraft(null); load(); }} />}
    </div>
  );
};

const SignatoryDialog: React.FC<{ draft: Draft; onClose: () => void; onSaved: () => void }> = ({ draft, onClose, onSaved }) => {
  const [form, setForm] = useState(draft);
  const [drawing, setDrawing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const hasInk = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const set = (patch: Partial<Draft>) => setForm((f) => ({ ...f, ...patch }));

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height };
  };
  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!last.current) return;
    const ctx = e.currentTarget.getContext('2d')!;
    const p = point(e);
    ctx.strokeStyle = '#0f2a5c';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    hasInk.current = true;
  };

  const upload = async (file?: File) => {
    if (!file) return;
    setError('');
    try {
      set({ signature: await fileToSignature(file) });
      setDrawing(false);
    } catch (e: any) {
      setError(e?.message || 'Gambar tidak dapat dibaca.');
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const signature = drawing ? (hasInk.current && canvas.current ? trimSignature(canvas.current) : null) : form.signature;
      const { id, kind, name, title, is_default } = form;
      await api(id ? `/api/signatories/${id}` : '/api/signatories', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify({ kind, name, title, is_default, signature })
      });
      onSaved();
    } catch (err: any) {
      setError(err.message);
      setSaving(false);
    }
  };

  const smallBtn = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cloud/5 hover:bg-cloud/10 text-cloud border border-cloud/10 cursor-pointer';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm overflow-y-auto" role="dialog" aria-modal="true" aria-label="Data pengesahan">
      <form onSubmit={save} className="w-full max-w-lg rounded-2xl bg-navy-800 border border-cloud/10 shadow-2xl p-6 space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-cloud">{form.id ? 'Ubah' : 'Tambah'} – {SIGNATORY_KIND_LABELS[form.kind as SignatoryKind]}</h3>
          <button type="button" onClick={onClose} aria-label="Tutup" className="p-1 text-navy-300 hover:text-cloud"><X className="w-5 h-5" /></button>
        </div>
        <label className="block"><span className="block mb-1 text-navy-300">Nama</span>
          <input autoFocus required maxLength={120} value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Nama lengkap dan gelar" className={inputCls} />
        </label>
        <label className="block"><span className="block mb-1 text-navy-300">Jabatan</span>
          <input required maxLength={120} list="signatory-titles" value={form.title} onChange={(e) => set({ title: e.target.value })} placeholder="Pilih atau ketik" className={inputCls} />
          <datalist id="signatory-titles">{SIGNATORY_TITLES.map((t) => <option key={t} value={t} />)}</datalist>
        </label>
        <div>
          <span className="block mb-1 text-navy-300">Tanda tangan</span>
          {drawing ? (
            <canvas
              ref={canvas}
              width={900}
              height={300}
              aria-label="Area tanda tangan"
              className="w-full rounded-xl bg-white touch-none cursor-crosshair"
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = point(e); draw(e); }}
              onPointerMove={draw}
              onPointerUp={() => (last.current = null)}
              onPointerCancel={() => (last.current = null)}
            />
          ) : (
            <div className="h-32 rounded-xl bg-white flex items-center justify-center">
              {form.signature ? <img src={form.signature} alt="Pratinjau tanda tangan" className="max-h-28 max-w-[90%]" /> : <span className="text-slate-500">Belum ada tanda tangan</span>}
            </div>
          )}
          <div className="flex flex-wrap gap-2 mt-2">
            <button type="button" onClick={() => { hasInk.current = false; setDrawing(true); }} disabled={drawing} className={`${smallBtn} disabled:opacity-40`}><PenLine className="w-4 h-4" /> Gambar</button>
            <label className={smallBtn}><Upload className="w-4 h-4" /> Unggah gambar
              <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
            {(drawing || form.signature) && (
              <button type="button" className={smallBtn} onClick={() => {
                if (drawing) canvas.current?.getContext('2d')?.clearRect(0, 0, 900, 300);
                hasInk.current = false;
                set({ signature: null });
              }}><Eraser className="w-4 h-4" /> Hapus</button>
            )}
          </div>
        </div>
        <label className="flex items-center gap-2 text-navy-200">
          <input type="checkbox" checked={form.is_default} onChange={(e) => set({ is_default: e.target.checked })} className="accent-gold-500" />
          Pilih otomatis di Formulir PDF
        </label>
        {error && <p role="alert" className="text-rose-300">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-navy-200 hover:bg-cloud/5">Batal</button>
          <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl font-bold bg-gold-500 hover:bg-gold-400 text-navy-950 disabled:opacity-50">{saving ? 'Menyimpan…' : 'Simpan'}</button>
        </div>
      </form>
    </div>
  );
};
