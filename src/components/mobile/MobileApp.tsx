import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bell, CalendarDays, FlaskConical, Home, KeyRound, LogOut, Menu, Monitor, ScanLine } from 'lucide-react';
import type { AuthUser } from '../AuthModal';
import { NotificationsTab } from '../tabs/NotificationsTab';
import { CalendarTab } from '../tabs/CalendarTab';
import type { AppNotification } from '../Notifications';
import { Permission, ROLE_LABELS } from '../../types/permissions';
import { FrequencyReminderItem, ItemCode, QCDataPoint, QCStats, SystemStatus, WestgardRuleViolation } from '../../types/sqc';
import { MobileHome } from './MobileHome';
import { MobileScan } from './MobileScan';
import { MobileInput, MobileTest, SavedResult } from './MobileTest';

type Target = Pick<ItemCode, 'department' | 'sample' | 'parameter'>;
type Screen =
  | { name: 'home' | 'scan' | 'calendar' | 'notifications' | 'menu' }
  | { name: 'test' | 'input'; target: Target };

interface MobileAppProps {
  user: AuthUser;
  permissions: Permission[];
  unreadCount: number;
  loadError: boolean;
  loaded: boolean;
  itemCodes: ItemCode[];
  departments: string[];
  frequencyItems: FrequencyReminderItem[];
  dailyPointsByParam: Map<string, QCDataPoint[]>;
  /** Parameter yang sedang dipilih di App beserta hasil evaluasinya. */
  active: Target & {
    code?: string;
    stats: QCStats;
    points: QCDataPoint[];
    pointViolations: Map<number, WestgardRuleViolation[]>;
    systemStatus: SystemStatus;
    frequency?: FrequencyReminderItem;
  };
  onSelect: (department: string, sample: string, parameter: string) => void;
  /** Cari ID stiker; mengembalikan pesan galat bila tidak ditemukan. */
  onFindCode: (text: string) => ItemCode | string;
  onAddDataPoint: (p: QCDataPoint) => Promise<boolean>;
  onSync: () => void;
  onOpenWebsite: () => void;
  onChangePassword: () => void;
  onLogout: () => void;
}

const TITLES: Record<Screen['name'], string> = {
  home: 'Lab Control Chart',
  scan: 'Scan Stiker',
  calendar: 'Kalender Pengujian',
  notifications: 'Notifikasi',
  menu: 'Menu',
  test: 'Pengujian',
  input: 'Input Hasil QC'
};

export const MobileApp: React.FC<MobileAppProps> = (props) => {
  const { user, permissions, unreadCount, itemCodes, active, onSelect } = props;
  const can = (p: Permission) => permissions.includes(p);
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [saved, setSaved] = useState<SavedResult | null>(null);

  // Layar disimpan di riwayat browser supaya tombol/gestur "kembali" di HP bekerja seperti aplikasi.
  const show = useCallback(
    (s: Screen) => {
      if ('target' in s) onSelect(s.target.department, s.target.sample, s.target.parameter);
      setScreen(s);
      window.scrollTo({ top: 0 });
    },
    [onSelect]
  );
  const go = (s: Screen, replace = false) => {
    setSaved(null);
    window.history[replace ? 'replaceState' : 'pushState']({ sqcScreen: s }, '');
    show(s);
  };
  useEffect(() => {
    window.history.replaceState({ sqcScreen: { name: 'home' } }, '');
    const onPop = (e: PopStateEvent) => show((e.state?.sqcScreen as Screen) || { name: 'home' });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openTest = (department: string, sample: string, parameter: string, replace = false) => {
    if (!itemCodes.some((c) => c.department === department && c.sample === sample && c.parameter === parameter)) {
      alert(`Parameter "${parameter}" sudah tidak terdaftar.`);
      return;
    }
    go({ name: 'test', target: { department, sample, parameter } }, replace);
  };

  const scan = (text: string): string | null => {
    const found = props.onFindCode(text);
    if (typeof found === 'string') return found;
    // Menggantikan layar scan: "kembali" dari pengujian tidak menyalakan kamera lagi.
    openTest(found.department, found.sample, found.parameter, screen.name === 'scan');
    return null;
  };

  const detail = screen.name === 'test' || screen.name === 'input';
  const tabs = useMemo(
    () =>
      [
        { name: 'home', label: 'Beranda', icon: Home },
        { name: 'calendar', label: 'Kalender', icon: CalendarDays },
        { name: 'scan', label: 'Scan', icon: ScanLine },
        ...(can('notifications.view') ? [{ name: 'notifications', label: 'Notifikasi', icon: Bell }] : []),
        { name: 'menu', label: 'Menu', icon: Menu }
      ] as { name: 'home' | 'calendar' | 'scan' | 'notifications' | 'menu'; label: string; icon: typeof Home }[],
    [permissions]
  );

  return (
    <div className="min-h-dvh bg-navy-950 text-cloud font-sans">
      <header className="sticky top-0 z-30 bg-navy-900 border-b border-cloud/10 pt-[env(safe-area-inset-top)]">
        <div className="h-14 px-4 flex items-center gap-3">
          {detail && (
            <button type="button" onClick={() => window.history.back()} aria-label="Kembali" className="w-11 h-11 -ml-3 flex items-center justify-center rounded-xl active:bg-cloud/10">
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="flex-1 min-w-0 truncate font-display font-bold text-lg">{TITLES[screen.name]}</h1>
          {screen.name === 'home' && (
            <button type="button" onClick={props.onOpenWebsite} className="h-10 px-3 flex items-center gap-1.5 rounded-xl text-xs font-semibold bg-cloud/5 border border-cloud/10 active:bg-cloud/15">
              <Monitor className="w-4 h-4" /> Website
            </button>
          )}
        </div>
      </header>

      {props.loadError && (
        <p role="alert" className="mx-4 mt-3 p-3 rounded-xl bg-rose-500/15 text-sm text-rose-200">
          Belum bisa memuat data terbaru. Periksa sinyal; aplikasi mencoba lagi otomatis.
        </p>
      )}

      <main className={`px-4 py-4 ${screen.name === 'input' ? 'pb-8' : 'pb-[calc(6.5rem+env(safe-area-inset-bottom))]'}`}>
        {screen.name === 'home' && (
          <MobileHome
            userName={user.name}
            loaded={props.loaded}
            itemCodes={itemCodes}
            departments={props.departments}
            frequencyItems={props.frequencyItems}
            onScan={() => go({ name: 'scan' })}
            onOpen={openTest}
          />
        )}
        {screen.name === 'scan' && <MobileScan ready={props.loaded} onScan={scan} />}
        {screen.name === 'test' && (
          <MobileTest
            {...active}
            canChart={can('charts.view')}
            canInput={can('results.create')}
            saved={saved}
            onInput={() => go({ name: 'input', target: screen.target })}
            onScanNext={() => go({ name: 'scan' })}
          />
        )}
        {screen.name === 'input' && can('results.create') && (
          <MobileInput
            {...active}
            analystName={user.name}
            onSave={props.onAddDataPoint}
            onSaved={(r) => {
              setSaved(r);
              window.history.back();
            }}
          />
        )}
        {screen.name === 'calendar' && (
          <CalendarTab
            frequencyItems={props.frequencyItems}
            dailyPointsByParam={props.dailyPointsByParam}
            itemCodes={itemCodes}
            departments={props.departments}
            canExport={can('reports.export')}
            onOpenTest={openTest}
          />
        )}
        {screen.name === 'notifications' && can('notifications.view') && (
          <NotificationsTab
            unreadCount={unreadCount}
            onChanged={props.onSync}
            onOpenNotification={(n: AppNotification) => n.department && n.sample && n.parameter && openTest(n.department, n.sample, n.parameter)}
          />
        )}
        {screen.name === 'menu' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-navy-800">
              <p className="font-semibold text-base">{user.name}</p>
              <p className="text-sm text-navy-300">{ROLE_LABELS[user.role]} · @{user.username}</p>
            </div>
            <div className="rounded-2xl bg-navy-800 divide-y divide-cloud/10">
              <MenuRow icon={Monitor} label="Buka format website" hint="Semua fitur: registrasi, laporan PDF, audit, pengguna" onClick={props.onOpenWebsite} />
              <MenuRow icon={KeyRound} label="Ganti password" onClick={props.onChangePassword} />
              <MenuRow icon={LogOut} label="Keluar" onClick={props.onLogout} />
            </div>
          </div>
        )}
      </main>

      {screen.name !== 'input' && (
        <nav aria-label="Navigasi utama" className="fixed bottom-0 inset-x-0 z-40 bg-navy-900 border-t border-cloud/10 pb-[env(safe-area-inset-bottom)]">
          <ul className="flex h-16">
            {tabs.map(({ name, label, icon: Icon }) => {
              const on = screen.name === name;
              const badge = name === 'notifications' ? unreadCount : 0;
              return (
                <li key={name} className="flex-1">
                  <button
                    type="button"
                    onClick={() => !on && go({ name })}
                    aria-current={on ? 'page' : undefined}
                    className={`relative w-full h-full flex flex-col items-center justify-end pb-2 gap-1 text-[11px] font-medium ${on || name === 'scan' ? 'text-gold-300' : 'text-navy-300'}`}
                  >
                    {name === 'scan' ? (
                      <span className="absolute -top-6 w-16 h-16 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center ring-4 ring-navy-950">
                        <Icon className="w-7 h-7" />
                      </span>
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                    {label}
                    {badge > 0 && (
                      <span className="absolute top-1.5 left-1/2 ml-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                        {badge > 99 ? '99+' : badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
};

const MenuRow: React.FC<{ icon: typeof FlaskConical; label: string; hint?: string; onClick: () => void }> = ({ icon: Icon, label, hint, onClick }) => (
  <button type="button" onClick={onClick} className="w-full min-h-14 px-4 py-3 flex items-center gap-3 text-left active:bg-cloud/5">
    <Icon className="w-5 h-5 text-gold-400 shrink-0" />
    <span>
      <span className="block text-base">{label}</span>
      {hint && <span className="block text-xs text-navy-300">{hint}</span>}
    </span>
  </button>
);
