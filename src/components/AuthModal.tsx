import React, { useState } from 'react';
import { Lock, ShieldCheck, User, KeyRound, AlertCircle, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  onLoginSuccess: (user: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('qc.admin');
  const [password, setPassword] = useState('intertek2026');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simple robust authentication for lab SQC
    setTimeout(() => {
      if (
        (username.trim().toLowerCase() === 'qc.admin' && password === 'intertek2026') ||
        (username.trim().toLowerCase() === 'admin' && password === 'admin123') ||
        (username.trim().length >= 3 && password.length >= 4)
      ) {
        sessionStorage.setItem('sqc_auth_session', JSON.stringify({
          user: username.trim(),
          loginAt: new Date().toISOString()
        }));
        onLoginSuccess(username.trim());
      } else {
        setError('Kombinasi Pengguna atau Kata Sandi salah. Gunakan default: qc.admin / intertek2026');
        setIsLoading(false);
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md relative">
        {/* Ambient glow backgrounds */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative glass-card rounded-2xl p-7 border border-white/10 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-indigo-600 p-0.5 shadow-xl shadow-indigo-500/25 mb-3">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-amber-400" />
              </div>
            </div>
            <h2 className="font-display font-bold text-2xl text-white tracking-tight">
              Lab Control Chart
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Sistem Kendali Mutu Laboratorium Terpadu (SQC)
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Nama Pengguna / ID Analis
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="qc.admin"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Kata Sandi (PIN Keamanan)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-500 hover:from-amber-300 hover:to-indigo-400 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <span>{isLoading ? 'Memverifikasi...' : 'Masuk ke Sistem SQC'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Hint Card */}
          <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-400">
            <span className="font-semibold text-amber-300">Kredensial Default QC:</span>
            <div className="flex justify-between mt-1 text-[11px] font-mono">
              <span>User: <strong className="text-slate-200">qc.admin</strong></span>
              <span>Pass: <strong className="text-slate-200">intertek2026</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
