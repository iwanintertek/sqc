import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Menu, FileText, AlertCircle, Smartphone } from 'lucide-react';
import {
  QCDataPoint,
  BaselineLimit,
  AnalysisItem,
  ItemCode,
  QCStats,
  SystemStatus,
  WestgardRuleViolation,
  FrequencyReminderItem
} from './types/sqc';
import type { Permission } from './types/permissions';
import {
  calculateQCStats,
  checkWestgardRules,
  evaluateSystemStatus
} from './utils/statistics';
import {
  buildParameterCombinations,
  buildFrequencyItems,
  getStatsForParam as sharedGetStatsForParam
} from './utils/sqcAnalysis';
import { NavigationPane, NAV_ITEMS, PageId, pageAllowed } from './components/NavigationPane';
import { NotificationBell, AppNotification, isScheduleNotification } from './components/Notifications';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { SidebarFilter } from './components/SidebarFilter';
import { AuthModal, Session } from './components/AuthModal';
import { QCFormPDFModal } from './components/QCFormPDFModal';
import { DashboardTab } from './components/tabs/DashboardTab';
import { ChartAnalysisTab } from './components/tabs/ChartAnalysisTab';
import { DataInputTab } from './components/tabs/DataInputTab';
import { RawDataAuditTab } from './components/tabs/RawDataAuditTab';
import { NotificationsTab } from './components/tabs/NotificationsTab';
import { UsersTab } from './components/tabs/UsersTab';
import { CalendarTab } from './components/tabs/CalendarTab';
import { SampleRegistrationTab } from './components/tabs/SampleRegistrationTab';
import { SignatoriesTab } from './components/tabs/SignatoriesTab';
import { formatItemCode, parseItemCode } from './utils/parse';
import { MobileApp } from './components/mobile/MobileApp';
import { DataManagementTab } from './components/tabs/DataManagementTab';

/** Selang sinkron otomatis (cek versi data, notifikasi, hak akses). */
const SYNC_INTERVAL_MS = 30_000;
/** Halaman yang memakai filter Departemen/Sample/Parameter. */
const FILTER_PAGES: PageId[] = ['dashboard', 'charts', 'input', 'audit'];

/** Layar HP, termasuk saat diputar mendatar. */
const PHONE_QUERY = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)';

export function App() {
  const [isPhone, setIsPhone] = useState(() => window.matchMedia(PHONE_QUERY).matches);
  const [preferWebsite, setPreferWebsite] = useState(() => localStorage.getItem('sqc_view') === 'web');
  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const onChange = () => setIsPhone(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const chooseView = (view: 'web' | 'mobile') => {
    localStorage.setItem('sqc_view', view);
    setPreferWebsite(view === 'web');
    window.scrollTo({ top: 0 });
  };

  // ==========================================
  // 1. Sesi & navigasi
  // ==========================================
  // Sesi login diverifikasi oleh server (cookie httpOnly); browser tidak menyimpan kredensial.
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const currentUser = session?.user ?? null;
  const permissions: Permission[] = session?.permissions ?? [];
  const can = (p: Permission) => permissions.includes(p);
  const logout = () => setSession(null);

  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [navCollapsed, setNavCollapsed] = useState(() => localStorage.getItem('sqc_nav_collapsed') === '1');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // ==========================================
  // 2. Data QC (PostgreSQL di server) — sinkron otomatis
  // ==========================================
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const dataVersion = useRef<string | null>(null);

  const [baselineLimits, setBaselineLimits] = useState<BaselineLimit[]>([]);
  const [dailyPoints, setDailyPoints] = useState<QCDataPoint[]>([]);
  const [analysisList, setAnalysisList] = useState<AnalysisItem[]>([]);
  const [itemCodes, setItemCodes] = useState<ItemCode[]>([]);

  const loadDataset = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch('/api/dataset');
      if (res.status === 401) {
        logout();
        return false;
      }
      if (!res.ok) {
        setLoadError(true);
        return false;
      }
      const json = await res.json();
      setBaselineLimits(json.baselineLimits || []);
      setDailyPoints(json.dailyPoints || []);
      setAnalysisList(json.analysisList || []);
      setItemCodes(json.itemCodes || []);
      dataVersion.current = json.stale ? null : json.version ?? null;
      setLoadError(!!json.stale);
      setLastUpdated(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
      return true;
    } catch (err) {
      console.error('Gagal memuat data QC:', err);
      setLoadError(true);
      return false;
    }
  }, []);

  /** Cek ringan ke server: muat ulang data jika versinya berubah, perbarui jumlah notifikasi & hak akses. */
  const syncNow = useCallback(async () => {
    try {
      const res = await fetch('/api/sync');
      if (res.status === 401) {
        logout();
        return;
      }
      if (!res.ok) {
        setLoadError(true);
        return;
      }
      const json = await res.json();
      setUnreadCount(json.unread_notifications || 0);
      setSession((prev) =>
        prev && JSON.stringify([prev.user, prev.permissions]) !== JSON.stringify([json.user, json.permissions])
          ? { user: json.user, permissions: json.permissions }
          : prev
      );
      if (json.data_version !== dataVersion.current) await loadDataset();
      else setLoadError(false);
    } catch {
      setLoadError(true);
    }
  }, [loadDataset]);

  // Cek sesi ke server saat aplikasi dibuka
  useEffect(() => {
    fetch('/api/auth/me')
      .then(async (res) => (res.ok ? ((await res.json()) as Session) : null))
      .catch(() => null)
      .then((s) => {
        setSession(s);
        setAuthChecked(true);
      });
  }, []);

  // Setelah login: muat data, lalu sinkron otomatis berkala dan saat jendela kembali aktif.
  useEffect(() => {
    if (!currentUser) return;
    localStorage.removeItem('sqc_sheet_config');
    dataVersion.current = null;
    syncNow();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') syncNow();
    }, SYNC_INTERVAL_MS);
    const onVisible = () => document.visibilityState === 'visible' && syncNow();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, [currentUser?.id, syncNow]);

  // Jika hak akses berubah dan halaman aktif tidak lagi diizinkan, kembali ke Dashboard.
  useEffect(() => {
    if (session && !pageAllowed(activePage, permissions)) setActivePage('dashboard');
  }, [session, activePage]);

  // ==========================================
  // 4. Cascading Filter Logic
  // ==========================================
  // All combinations from analysisList + dailyPoints + baselineLimits
  const allParameterCombinations = useMemo(() => {
    return buildParameterCombinations(analysisList, dailyPoints, baselineLimits);
  }, [analysisList, dailyPoints, baselineLimits]);

  // Unique Departments
  const departments = useMemo(() => {
    const set = new Set<string>();
    allParameterCombinations.forEach((c) => set.add(c.department));
    return Array.from(set);
  }, [allParameterCombinations]);

  const [selectedDepartment, setSelectedDepartment] = useState<string>('Petchem');

  // Ensure selected department exists
  useEffect(() => {
    if (departments.length > 0 && !departments.includes(selectedDepartment)) {
      setSelectedDepartment(departments[0]);
    }
  }, [departments]);

  // Unique Samples for active department
  const availableSamples = useMemo(() => {
    const set = new Set<string>();
    allParameterCombinations
      .filter((c) => c.department === selectedDepartment)
      .forEach((c) => set.add(c.sample));
    return Array.from(set);
  }, [allParameterCombinations, selectedDepartment]);

  const [selectedSample, setSelectedSample] = useState<string>('Air Formasi');

  // Ensure selected sample exists
  useEffect(() => {
    if (availableSamples.length > 0 && !availableSamples.includes(selectedSample)) {
      setSelectedSample(availableSamples[0]);
    }
  }, [availableSamples]);

  // Unique Parameters for active department & sample
  const availableParameters = useMemo(() => {
    const set = new Set<string>();
    allParameterCombinations
      .filter(
        (c) => c.department === selectedDepartment && c.sample === selectedSample
      )
      .forEach((c) => set.add(c.parameter));
    return Array.from(set);
  }, [allParameterCombinations, selectedDepartment, selectedSample]);

  const [selectedParameter, setSelectedParameter] = useState<string>('Klorida APHA 4500 CI-B');

  // Ensure selected parameter exists
  useEffect(() => {
    if (availableParameters.length > 0 && !availableParameters.includes(selectedParameter)) {
      setSelectedParameter(availableParameters[0]);
    }
  }, [availableParameters]);

  // Frequency for currently selected parameter
  const activeFrequency = useMemo(() => {
    const found = analysisList.find(
      (a) =>
        a.department === selectedDepartment &&
        a.sample === selectedSample &&
        a.parameter === selectedParameter
    );
    return found ? found.frequency : 'weekly';
  }, [analysisList, selectedDepartment, selectedSample, selectedParameter]);

  // ==========================================
  // 5. Statistics & Westgard Evaluation (All Params)
  // ==========================================
  // Helper to get stats for any parameter
  const getStatsForParam = (dept: string, sample: string, param: string): QCStats =>
    sharedGetStatsForParam(baselineLimits, dailyPoints, dept, sample, param);

  // Precomputed maps for fast access
  const statsByParam = useMemo(() => {
    const map = new Map<string, QCStats>();
    allParameterCombinations.forEach((c) => {
      const key = `${c.department}__${c.sample}__${c.parameter}`;
      map.set(key, getStatsForParam(c.department, c.sample, c.parameter));
    });
    return map;
  }, [allParameterCombinations, baselineLimits, dailyPoints]);

  const dailyPointsByParam = useMemo(() => {
    const map = new Map<string, QCDataPoint[]>();
    allParameterCombinations.forEach((c) => {
      const key = `${c.department}__${c.sample}__${c.parameter}`;
      const pts = dailyPoints.filter(
        (d) => d.department === c.department && d.sample === c.sample && d.parameter === c.parameter
      );
      map.set(key, pts);
    });
    return map;
  }, [allParameterCombinations, dailyPoints]);

  const allViolationsByParam = useMemo(() => {
    const map = new Map<string, WestgardRuleViolation[]>();
    allParameterCombinations.forEach((c) => {
      const key = `${c.department}__${c.sample}__${c.parameter}`;
      const pts = dailyPointsByParam.get(key) || [];
      const stats = statsByParam.get(key) || calculateQCStats([]);
      const { allViolations } = checkWestgardRules(pts, stats);
      map.set(key, allViolations);
    });
    return map;
  }, [allParameterCombinations, dailyPointsByParam, statsByParam]);

  // Active Parameter Data & Evaluation
  const activeParamKey = `${selectedDepartment}__${selectedSample}__${selectedParameter}`;
  const activeStats = statsByParam.get(activeParamKey) || calculateQCStats([]);
  const activePoints = dailyPointsByParam.get(activeParamKey) || [];

  const { pointViolations: activePointViolations, allViolations: activeViolations } = useMemo(() => {
    return checkWestgardRules(activePoints, activeStats);
  }, [activePoints, activeStats]);

  const activeSystemStatus: SystemStatus = useMemo(() => {
    return evaluateSystemStatus(activePoints.length, activePointViolations);
  }, [activePoints.length, activePointViolations]);

  // ==========================================
  // 6. Testing Frequency Reminders Calculation
  // ==========================================
  const frequencyItems: FrequencyReminderItem[] = useMemo(() => {
    return buildFrequencyItems(allParameterCombinations, analysisList, dailyPointsByParam, baselineLimits);
  }, [allParameterCombinations, analysisList, dailyPointsByParam, baselineLimits]);

  // ==========================================
  // 7. Data Point Addition Handler
  // ==========================================
  const handleAddDataPoint = async (newPoint: QCDataPoint): Promise<boolean> => {
    try {
      const res = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: newPoint.date,
          department: newPoint.department,
          sample: newPoint.sample,
          parameter: newPoint.parameter,
          value: newPoint.value,
          notes: newPoint.notes
        })
      });
      if (res.status === 401) {
        logout();
        return false;
      }
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        alert(json.error || 'Gagal menyimpan hasil QC.');
        return false;
      }
      await syncNow();
      return true;
    } catch (err) {
      console.error('Gagal menyimpan hasil QC:', err);
      return false;
    }
  };

  const handleDeleteDataPoint = async (point: QCDataPoint): Promise<void> => {
    if (!window.confirm(`Hapus hasil ${point.value} tanggal ${point.date} (Run #${point.runNumber})? Tindakan ini tidak dapat dibatalkan.`)) return;
    try {
      const res = await fetch(`/api/results/${encodeURIComponent(point.id)}`, { method: 'DELETE' });
      if (res.status === 401) {
        logout();
        return;
      }
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        alert(json.error || 'Gagal menghapus data.');
        return;
      }
      await syncNow();
    } catch (err) {
      alert('Gagal menghapus data.');
    }
  };

  // ==========================================
  // 8. Navigasi
  // ==========================================
  const navigate = (page: PageId) => {
    if (!pageAllowed(page, permissions)) return;
    setActivePage(page);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0 });
  };

  const toggleNav = () => {
    setNavCollapsed((c) => {
      localStorage.setItem('sqc_nav_collapsed', c ? '0' : '1');
      return !c;
    });
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    setSession(null);
    setActivePage('dashboard');
    setUnreadCount(0);
  };

  const selectParameter = (dept: string, sample: string, param: string) => {
    setSelectedDepartment(dept);
    setSelectedSample(sample);
    setSelectedParameter(param);
  };

  const handleSelectAndNavigateToChart = (dept: string, sample: string, param: string) => {
    selectParameter(dept, sample, param);
    navigate(can('charts.view') ? 'charts' : 'dashboard');
  };

  const handleNavigateToInput = (dept: string, sample: string, param: string) => {
    selectParameter(dept, sample, param);
    navigate('input');
  };

  /** Cari pengujian dari isi stiker; mengembalikan pesan galat bila tidak ditemukan. */
  const findCode = (text: string): ItemCode | string => {
    const id = parseItemCode(text);
    if (!id) return `"${text.trim().slice(0, 40)}" bukan ID stiker QC (contoh: SQC-00012).`;
    const code = formatItemCode(id);
    const item = itemCodes.find((c) => c.code === code);
    return item || `ID ${code} tidak terdaftar.`;
  };

  /** Scan stiker di halaman Input: pilih parameternya. */
  const handleScanCode = (text: string): string | null => {
    const item = findCode(text);
    if (typeof item === 'string') return item;
    selectParameter(item.department, item.sample, item.parameter);
    return null;
  };
  const activeCode = itemCodes.find(
    (c) => c.department === selectedDepartment && c.sample === selectedSample && c.parameter === selectedParameter
  )?.code;

  const handleOpenNotification = (n: AppNotification) => {
    if (n.department && n.sample && n.parameter) {
      const known = allParameterCombinations.some(
        (c) => c.department === n.department && c.sample === n.sample && c.parameter === n.parameter
      );
      if (!known) {
        alert(`Parameter "${n.parameter}" pada notifikasi ini sudah tidak terdaftar.`);
        return;
      }
      if (isScheduleNotification(n) && can('results.create')) {
        handleNavigateToInput(n.department, n.sample, n.parameter);
        return;
      }
      handleSelectAndNavigateToChart(n.department, n.sample, n.parameter);
    }
  };

  // Menunggu pengecekan sesi ke server
  if (!authChecked) {
    return <div className="min-h-screen bg-navy-950" />;
  }

  if (!session || !currentUser) {
    return <AuthModal onLoginSuccess={(s) => setSession(s)} />;
  }

  if (isPhone && !preferWebsite) {
    return (
      <>
        <MobileApp
          user={currentUser}
          permissions={permissions}
          unreadCount={unreadCount}
          loadError={loadError}
          loaded={lastUpdated !== null}
          itemCodes={itemCodes}
          departments={departments}
          frequencyItems={frequencyItems}
          dailyPointsByParam={dailyPointsByParam}
          active={{
            department: selectedDepartment,
            sample: selectedSample,
            parameter: selectedParameter,
            code: activeCode,
            stats: activeStats,
            points: activePoints,
            pointViolations: activePointViolations,
            systemStatus: activeSystemStatus,
            frequency: frequencyItems.find(
              (f) => f.department === selectedDepartment && f.sample === selectedSample && f.parameter === selectedParameter
            )
          }}
          onSelect={selectParameter}
          onFindCode={findCode}
          onAddDataPoint={handleAddDataPoint}
          onSync={syncNow}
          onOpenWebsite={() => chooseView('web')}
          onChangePassword={() => setIsPasswordOpen(true)}
          onLogout={handleLogout}
        />
        {isPasswordOpen && <ChangePasswordModal onClose={() => setIsPasswordOpen(false)} />}
      </>
    );
  }

  const pageTitle = NAV_ITEMS.find((n) => n.id === activePage)?.label || '';
  const openPdf = can('reports.export') ? () => setIsPdfModalOpen(true) : undefined;
  const showFilter = FILTER_PAGES.includes(activePage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-cloud font-sans">
      <NavigationPane
        activePage={activePage}
        onNavigate={navigate}
        permissions={permissions}
        unreadCount={unreadCount}
        user={currentUser}
        collapsed={navCollapsed}
        onToggleCollapsed={toggleNav}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        onChangePassword={() => setIsPasswordOpen(true)}
        onLogout={handleLogout}
      />

      <div className={`flex flex-col min-h-screen transition-all duration-200 ${navCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'}`}>
        {/* Bilah atas */}
        <header className="sticky top-0 z-30 h-16 flex items-center gap-3 px-4 sm:px-6 bg-navy-900/85 backdrop-blur-xl border-b border-cloud/10">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-xl text-navy-200 hover:text-cloud hover:bg-cloud/10"
            aria-label="Buka menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="font-display font-bold text-lg text-cloud truncate">{pageTitle}</h1>
            {lastUpdated && (
              <p className="hidden sm:block text-[11px] text-navy-400">Data diperbarui otomatis · terakhir {lastUpdated}</p>
            )}
          </div>
          {isPhone && (
            <button
              type="button"
              onClick={() => chooseView('mobile')}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-cloud bg-cloud/5 border border-cloud/10 whitespace-nowrap"
            >
              <Smartphone className="w-4 h-4" />
              Mode HP
            </button>
          )}
          {can('notifications.view') && (
            <NotificationBell
              unreadCount={unreadCount}
              onOpenNotification={handleOpenNotification}
              onViewAll={() => navigate('notifications')}
              onChanged={syncNow}
            />
          )}
          {openPdf && (
            <button
              type="button"
              onClick={openPdf}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 shadow-md shadow-gold-500/20 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Formulir PDF</span>
            </button>
          )}
        </header>

        {loadError && (
          <div className="mx-4 sm:mx-6 mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Tidak dapat memuat data terbaru dari server. Aplikasi akan mencoba lagi otomatis.
          </div>
        )}

        <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
          <div className={showFilter ? 'flex flex-col xl:flex-row gap-6' : ''}>
            {showFilter && (
              <SidebarFilter
                departments={departments}
                selectedDepartment={selectedDepartment}
                onSelectDepartment={setSelectedDepartment}
                samples={availableSamples}
                selectedSample={selectedSample}
                onSelectSample={setSelectedSample}
                parameters={availableParameters}
                selectedParameter={selectedParameter}
                onSelectParameter={setSelectedParameter}
                stats={activeStats}
                systemStatus={activeSystemStatus}
              />
            )}

            <div className="flex-1 min-w-0">
              {activePage === 'dashboard' && (
                <DashboardTab
                  allParameters={allParameterCombinations}
                  allViolationsByParam={allViolationsByParam}
                  statsByParam={statsByParam}
                  dailyPointsByParam={dailyPointsByParam}
                  frequencyItems={frequencyItems}
                  lastSyncTime={lastUpdated}
                  onSelectAndNavigateToChart={handleSelectAndNavigateToChart}
                  onNavigateToInput={can('results.create') ? handleNavigateToInput : undefined}
                />
              )}

              {activePage === 'charts' && can('charts.view') && (
                <ChartAnalysisTab
                  department={selectedDepartment}
                  sample={selectedSample}
                  parameter={selectedParameter}
                  stats={activeStats}
                  dataPoints={activePoints}
                  pointViolations={activePointViolations}
                  allViolations={activeViolations}
                  systemStatus={activeSystemStatus}
                  onOpenPdfModal={openPdf}
                />
              )}

              {activePage === 'input' && can('results.create') && (
                <DataInputTab
                  department={selectedDepartment}
                  sample={selectedSample}
                  parameter={selectedParameter}
                  code={activeCode}
                  analystName={currentUser.name}
                  onScan={handleScanCode}
                  stats={activeStats}
                  onAddDataPoint={handleAddDataPoint}
                  onNavigateToChart={() => navigate(can('charts.view') ? 'charts' : 'dashboard')}
                />
              )}

              {activePage === 'audit' && can('audit.view') && (
                <RawDataAuditTab
                  department={selectedDepartment}
                  sample={selectedSample}
                  parameter={selectedParameter}
                  dataPoints={activePoints}
                  stats={activeStats}
                  pointViolations={activePointViolations}
                  onOpenPdfModal={openPdf}
                  onDeletePoint={can('results.delete') ? handleDeleteDataPoint : undefined}
                />
              )}

              {activePage === 'calendar' && (
                <CalendarTab
                  frequencyItems={frequencyItems}
                  dailyPointsByParam={dailyPointsByParam}
                  itemCodes={itemCodes}
                  departments={departments}
                  canExport={can('reports.export')}
                  onNavigateToInput={can('results.create') ? handleNavigateToInput : undefined}
                />
              )}

              {activePage === 'samples' && can('samples.manage') && (
                <SampleRegistrationTab
                  itemCodes={itemCodes}
                  analysisList={analysisList}
                  baselineLimits={baselineLimits}
                  dailyPointsByParam={dailyPointsByParam}
                  onChanged={syncNow}
                />
              )}

              {activePage === 'signatories' && can('signatories.manage') && <SignatoriesTab />}

              {activePage === 'notifications' && can('notifications.view') && (
                <NotificationsTab unreadCount={unreadCount} onOpenNotification={handleOpenNotification} onChanged={syncNow} />
              )}

              {activePage === 'users' && can('users.manage') && (
                <UsersTab currentUserId={currentUser.id} onPermissionsChanged={syncNow} />
              )}

              {activePage === 'data' && can('data.manage') && <DataManagementTab onDataChanged={syncNow} />}
            </div>
          </div>
        </main>
      </div>

      {/* PDF Modal */}
      {openPdf && (
        <QCFormPDFModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          currentUserName={currentUser.name}
          department={selectedDepartment}
          sample={selectedSample}
          parameter={selectedParameter}
          frequency={activeFrequency}
          stats={activeStats}
          dataPoints={activePoints}
          pointViolations={activePointViolations}
        />
      )}

      {isPasswordOpen && <ChangePasswordModal onClose={() => setIsPasswordOpen(false)} />}
    </div>
  );
}
export default App;
