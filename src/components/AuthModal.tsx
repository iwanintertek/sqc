import React, { useState } from 'react';
import { ShieldCheck, User, KeyRound, AlertCircle, ArrowRight } from 'lucide-react';

import type { Permission, Role } from '../types/permissions';

export interface AuthUser {
  id: string;
  username: string;
  name: string;
  role: Role;
}

export interface Session {
  user: AuthUser;
  permissions: Permission[];
}

interface AuthModalProps {
  onLoginSuccess: (session: Session) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Login diverifikasi oleh server; sesi disimpan di cookie httpOnly.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.user) {
        setPassword('');
        onLoginSuccess({ user: json.user as AuthUser, permissions: (json.permissions || []) as Permission[] });
        return;
      }
      setError(json.error || 'Gagal masuk. Silakan coba lagi.');
    } catch (err) {
      setError('Tidak dapat terhubung ke server. Periksa koneksi Anda.');
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md">
      <div className="w-full max-w-md relative">
        {/* Ambient glow backgrounds */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-gold-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-gold-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative glass-card rounded-2xl p-7 border border-cloud/10 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-600 p-0.5 shadow-xl shadow-gold-500/25 mb-3">
              <div className="w-full h-full bg-navy-950 rounded-[14px] flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-gold-400" />
              </div>
            </div>
            <h2 className="font-display font-bold text-2xl text-cloud tracking-tight">
              Lab Control Chart
            </h2>
            <p className="text-xs text-navy-400 mt-1">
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
              <label className="block text-xs font-medium text-navy-300 mb-1.5">
                Nama Pengguna / ID Analis
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="nama.pengguna"
                  autoComplete="username"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-base md:text-xs rounded-xl bg-navy-900/80 border border-cloud/10 text-cloud placeholder-navy-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-navy-300 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-base md:text-xs rounded-xl bg-navy-900/80 border border-cloud/10 text-cloud placeholder-navy-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-500 hover:from-gold-300 hover:to-gold-400 shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <span>{isLoading ? 'Memverifikasi...' : 'Masuk ke Sistem SQC'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <p className="mt-5 text-[11px] text-center text-navy-500">
            Belum punya akun atau lupa kata sandi? Hubungi Administrator QC.
          </p>
        </div>
      </div>
    </div>
  );
};
