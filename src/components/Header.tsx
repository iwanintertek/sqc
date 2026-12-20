import React from 'react';
import type { AuthUser } from './AuthModal';
import { Activity, RefreshCw, FileText, LogOut, CheckCircle2, AlertCircle } from 'lucide-react';

interface HeaderProps {
  lastSyncTime: string | null;
  isSyncing: boolean;
  isGoogleSheetConnected: boolean;
  onSync: () => void;
  onOpenPdfModal: () => void;
  onLogout: () => void;
  currentUser: AuthUser;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lastSyncTime,
  isSyncing,
  isGoogleSheetConnected,
  onSync,
  onOpenPdfModal,
  onLogout,
  currentUser,
  activeTab,
  setActiveTab
}) => {
  const tabs = [
    { id: 'dashboard', label: '1. Dashboard Utama' },
    { id: 'charts', label: '2. Bagan & Statistik' },
    { id: 'input', label: '3. Input QC Baru' },
    { id: 'audit', label: '4. Audit Data Mentah' },
    { id: 'settings', label: '5. Koneksi Database QC' }
  ].filter(
    (t) =>
      (t.id !== 'settings' || currentUser.role === 'admin') &&
      (t.id !== 'input' || currentUser.role !== 'viewer')
  );
  const roleLabel =
    currentUser.role === 'admin' ? 'Administrator QC' : currentUser.role === 'analis' ? 'Analis QC' : 'Peninjau';

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-xl bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-lg text-white tracking-tight">
                  Lab Control Chart
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  SQC v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Peta Kendali Laboratorium & Multi-Aturan Westgard
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Connection Status Badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs">
              {isGoogleSheetConnected ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-emerald-400 font-medium">Sheets Terhubung</span>
                </>
              ) : (
                <>
                  <span className="inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
                  <span className="text-slate-300 font-medium">Mode Demo Lokal</span>
                </>
              )}
              {lastSyncTime && (
                <span className="text-[11px] text-slate-400 border-l border-white/10 pl-2">
                  {lastSyncTime}
                </span>
              )}
            </div>

            {/* Sync Button */}
            <button
              onClick={onSync}
              disabled={isSyncing}
              title="Sinkronisasi data Google Sheets"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-amber-400' : ''}`} />
              <span className="hidden sm:inline">{isSyncing ? 'Sinkron...' : 'Sinkron QC'}</span>
            </button>

            {/* PDF Form Button */}
            <button
              onClick={onOpenPdfModal}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Formulir PDF</span>
            </button>

            {/* Pengguna aktif */}
            <div className="hidden xl:flex flex-col items-end leading-tight" title={currentUser.username}>
              <span className="text-xs font-semibold text-slate-200">{currentUser.name}</span>
              <span className="text-[10px] text-slate-400">{roleLabel}</span>
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              title="Keluar dari Aplikasi"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg border border-transparent hover:border-rose-500/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-white/5 gap-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
