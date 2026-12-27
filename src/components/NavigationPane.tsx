import React from 'react';
import {
  Activity,
  LayoutDashboard,
  LineChart,
  TableProperties,
  PlusCircle,
  Bell,
  CalendarDays,
  FlaskConical,
  PenLine,
  ShieldCheck,
  Database,
  KeyRound,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  X
} from 'lucide-react';
import type { AuthUser } from './AuthModal';
import type { Permission } from '../types/permissions';
import { ROLE_LABELS } from '../types/permissions';

export type PageId = 'dashboard' | 'charts' | 'audit' | 'calendar' | 'input' | 'samples' | 'notifications' | 'signatories' | 'users' | 'data';

export interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: string;
  permission?: Permission;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard, group: 'Pemantauan' },
  { id: 'charts', label: 'Bagan & Statistik', icon: LineChart, group: 'Pemantauan', permission: 'charts.view' },
  { id: 'audit', label: 'Audit Data Mentah', icon: TableProperties, group: 'Pemantauan', permission: 'audit.view' },
  { id: 'calendar', label: 'Kalender Pengujian', icon: CalendarDays, group: 'Pemantauan' },
  { id: 'input', label: 'Input QC Baru', icon: PlusCircle, group: 'Pencatatan', permission: 'results.create' },
  { id: 'samples', label: 'Registrasi Sampel QC', icon: FlaskConical, group: 'Pencatatan', permission: 'samples.manage' },
  { id: 'notifications', label: 'Notifikasi', icon: Bell, group: 'Pencatatan', permission: 'notifications.view' },
  { id: 'signatories', label: 'Pengesahan & TTD', icon: PenLine, group: 'Administrasi', permission: 'signatories.manage' },
  { id: 'users', label: 'Pengguna & Hak Akses', icon: ShieldCheck, group: 'Administrasi', permission: 'users.manage' },
  { id: 'data', label: 'Impor & Cadangan Data', icon: Database, group: 'Administrasi', permission: 'data.manage' }
];

export const pageAllowed = (id: PageId, permissions: Permission[]) => {
  const item = NAV_ITEMS.find((n) => n.id === id);
  return !!item && (!item.permission || permissions.includes(item.permission));
};

interface NavigationPaneProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  permissions: Permission[];
  unreadCount: number;
  user: AuthUser;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onChangePassword: () => void;
  onLogout: () => void;
}

export const NavigationPane: React.FC<NavigationPaneProps> = ({
  activePage,
  onNavigate,
  permissions,
  unreadCount,
  user,
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
  onChangePassword,
  onLogout
}) => {
  const items = NAV_ITEMS.filter((n) => !n.permission || permissions.includes(n.permission));
  const groups = Array.from(new Set(items.map((i) => i.group)));
  // Di layar kecil pane selalu tampil lebar (sebagai laci).
  const narrow = collapsed && !mobileOpen;

  return (
    <>
      {/* Latar gelap untuk laci di layar kecil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm lg:hidden" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-navy-800 border-r border-cloud/10 transition-all duration-200
          ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${narrow ? 'lg:w-[72px]' : 'lg:w-64'}`}
        aria-label="Navigasi utama"
      >
        {/* Merek */}
        <div className={`flex items-center h-16 border-b border-cloud/10 ${narrow ? 'justify-center px-2' : 'gap-3 px-4'}`}>
          <div className="w-10 h-10 shrink-0 rounded-xl bg-gold-500 flex items-center justify-center shadow-md shadow-gold-500/20">
            <Activity className="w-5 h-5 text-navy-900" />
          </div>
          {!narrow && (
            <div className="min-w-0">
              <div className="font-display font-bold text-base text-cloud leading-tight truncate">Lab Control Chart</div>
              <div className="text-[11px] text-gold-300 font-medium">SQC · Westgard</div>
            </div>
          )}
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="ml-auto p-1.5 rounded-lg text-navy-300 hover:text-cloud hover:bg-cloud/10 lg:hidden"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-5">
          {groups.map((group) => (
            <div key={group} className={narrow ? 'px-2' : 'px-3'}>
              {!narrow && (
                <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-navy-400">{group}</div>
              )}
              <ul className="space-y-1">
                {items
                  .filter((i) => i.group === group)
                  .map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.id;
                    const badge = item.id === 'notifications' && unreadCount > 0 ? unreadCount : 0;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.id)}
                          title={narrow ? item.label : undefined}
                          aria-current={active ? 'page' : undefined}
                          className={`relative w-full flex items-center rounded-xl text-sm font-medium transition-colors
                            ${narrow ? 'justify-center h-11' : 'gap-3 px-3 py-2.5'}
                            ${active ? 'bg-gold-500 text-navy-900 shadow-md shadow-gold-500/20' : 'text-navy-200 hover:text-cloud hover:bg-cloud/5'}`}
                        >
                          <Icon className="w-[18px] h-[18px] shrink-0" />
                          {!narrow && <span className="truncate">{item.label}</span>}
                          {badge > 0 && (
                            <span
                              className={`min-w-5 h-5 px-1.5 rounded-full text-[10px] font-bold flex items-center justify-center
                                ${active ? 'bg-navy-900 text-gold-300' : 'bg-rose-500 text-cloud'}
                                ${narrow ? 'absolute top-1 right-1' : 'ml-auto'}`}
                            >
                              {badge > 99 ? '99+' : badge}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Pengguna */}
        <div className={`border-t border-cloud/10 ${narrow ? 'p-2 space-y-1' : 'p-3 space-y-2'}`}>
          {!narrow && (
            <div className="px-2 min-w-0" title={user.username}>
              <div className="text-sm font-semibold text-cloud truncate">{user.name}</div>
              <div className="text-[11px] text-navy-300 truncate">
                {ROLE_LABELS[user.role]} · @{user.username}
              </div>
            </div>
          )}
          <div className={narrow ? 'space-y-1' : 'flex gap-2'}>
            <button
              type="button"
              onClick={onChangePassword}
              title="Ganti Password"
              className={`flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-navy-200 hover:text-cloud bg-cloud/5 hover:bg-cloud/10 border border-cloud/10 transition-colors
                ${narrow ? 'w-full h-10' : 'flex-1 py-2'}`}
            >
              <KeyRound className="w-4 h-4" />
              {!narrow && <span>Ganti Password</span>}
            </button>
            <button
              type="button"
              onClick={onLogout}
              title="Keluar"
              className={`flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-navy-200 hover:text-rose-300 bg-cloud/5 hover:bg-rose-500/10 border border-cloud/10 hover:border-rose-500/30 transition-colors
                ${narrow ? 'w-full h-10' : 'px-3 py-2'}`}
            >
              <LogOut className="w-4 h-4" />
              {!narrow && <span>Keluar</span>}
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleCollapsed}
            className="hidden lg:flex w-full items-center justify-center gap-1.5 h-8 rounded-lg text-[11px] text-navy-400 hover:text-cloud hover:bg-cloud/5"
            title={collapsed ? 'Lebarkan menu' : 'Ciutkan menu'}
          >
            {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
            {!narrow && <span>Ciutkan menu</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
