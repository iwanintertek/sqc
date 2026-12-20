import React, { useState, useEffect, useMemo } from 'react';
import {
  QCDataPoint,
  BaselineLimit,
  AnalysisItem,
  QCStats,
  SystemStatus,
  WestgardRuleViolation,
  FrequencyReminderItem,
  SheetConnectionConfig
} from './types/sqc';
import {
  INITIAL_BASELINE_LIMITS,
  INITIAL_DAILY_POINTS,
  INITIAL_ANALYSIS_LIST
} from './data/mockData';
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
import {
  parseBaselineCSV,
  parseDailyCSV,
  parseAnalysisListCSV
} from './utils/csvParser';
import { Header } from './components/Header';
import { SidebarFilter } from './components/SidebarFilter';
import { AuthModal, AuthUser } from './components/AuthModal';
import { QCFormPDFModal } from './components/QCFormPDFModal';
import { DashboardTab } from './components/tabs/DashboardTab';
import { ChartAnalysisTab } from './components/tabs/ChartAnalysisTab';
import { DataInputTab } from './components/tabs/DataInputTab';
import { RawDataAuditTab } from './components/tabs/RawDataAuditTab';
import { SettingsTab } from './components/tabs/SettingsTab';

export function App() {
  // ==========================================
  // 1. Auth & Lock States
  // ==========================================
  // Sesi login diverifikasi oleh server (cookie httpOnly); browser tidak menyimpan kredensial.
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const isAdmin = currentUser?.role === 'admin';

  // Active Tab state
  const [activeTab, setActiveTab] = useState('dashboard');

  // PDF Modal state
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // ==========================================
  // 2. Database & Sync States
  // ==========================================
  // Konfigurasi Google Sheets disimpan di server (GET/PUT /api/config); nilai awal di bawah hanya placeholder.
  const [sheetConfig, setSheetConfig] = useState<SheetConnectionConfig>(() => {
    return {
      spreadsheetUrl: '',
      appsScriptUrl: '',
      baselineSheetName: 'Initial Control Limit Establishment',
      dailySheetName: 'Daily Analysis Result',
      analysisListSheetName: 'Analysis List',
      lastSyncTime: null
    };
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [isGoogleSheetConnected, setIsGoogleSheetConnected] = useState(false);

  // Raw Datasets (Baseline, Daily, Analysis List)
  const [baselineLimits, setBaselineLimits] = useState<BaselineLimit[]>(INITIAL_BASELINE_LIMITS);
  const [dailyPoints, setDailyPoints] = useState<QCDataPoint[]>(INITIAL_DAILY_POINTS);
  const [analysisList, setAnalysisList] = useState<AnalysisItem[]>(INITIAL_ANALYSIS_LIST);

  // ==========================================
  // 3. Google Sheets Sync Function
  // ==========================================
  const syncWithGoogleSheets = async (targetConfig?: SheetConnectionConfig): Promise<boolean> => {
    const configToUse = targetConfig || sheetConfig;
    if (!configToUse.spreadsheetUrl || configToUse.spreadsheetUrl.trim() === '') {
      setIsGoogleSheetConnected(false);
      return false;
    }

    setIsSyncing(true);

    try {
      // 1. Fetch Baseline Sheet
      const baselineUrl = `/api/fetch-sheet?url=${encodeURIComponent(
        configToUse.spreadsheetUrl
      )}&sheet=${encodeURIComponent(configToUse.baselineSheetName || 'Initial Control Limit Establishment')}`;
      const resBaseline = await fetch(baselineUrl);
      if (resBaseline.status === 401) {
        setCurrentUser(null);
        return false;
      }
      if (resBaseline.ok) {
        const json = await resBaseline.json();
        if (json.csv) {
          const parsed = parseBaselineCSV(json.csv);
          if (parsed.length > 0) setBaselineLimits(parsed);
        }
      }

      // 2. Fetch Daily Analysis Sheet
      const dailyUrl = `/api/fetch-sheet?url=${encodeURIComponent(
        configToUse.spreadsheetUrl
      )}&sheet=${encodeURIComponent(configToUse.dailySheetName || 'Daily Analysis Result')}`;
      const resDaily = await fetch(dailyUrl);
      if (resDaily.ok) {
        const json = await resDaily.json();
        if (json.csv) {
          const parsed = parseDailyCSV(json.csv);
          if (parsed.length > 0) setDailyPoints(parsed);
        }
      }

      // 3. Fetch Analysis List Sheet
      const listUrl = `/api/fetch-sheet?url=${encodeURIComponent(
        configToUse.spreadsheetUrl
      )}&sheet=${encodeURIComponent(configToUse.analysisListSheetName || 'Analysis List')}`;
      const resList = await fetch(listUrl);
      if (resList.ok) {
        const json = await resList.json();
        if (json.csv) {
          const parsed = parseAnalysisListCSV(json.csv);
          if (parsed.length > 0) setAnalysisList(parsed);
        }
      }

      const syncTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setSheetConfig((prev) => ({ ...prev, lastSyncTime: syncTime }));
      setIsGoogleSheetConnected(true);
      return true;
    } catch (err) {
      console.error('Error syncing Google Sheets:', err);
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  // Cek sesi ke server saat aplikasi dibuka
  useEffect(() => {
    fetch('/api/auth/me')
      .then(async (res) => (res.ok ? ((await res.json()).user as AuthUser) : null))
      .catch(() => null)
      .then((u) => {
        setCurrentUser(u);
        setAuthChecked(true);
      });
  }, []);

  // Setelah login: ambil konfigurasi dari server lalu sinkronkan
  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/config');
        if (res.status === 401) {
          setCurrentUser(null);
          return;
        }
        if (!res.ok) return;
        const json = await res.json();
        let serverConfig: SheetConnectionConfig = { ...json.config, lastSyncTime: null };

        // Migrasi satu kali: konfigurasi lama yang dulu tersimpan di browser admin dipindah ke server
        // bila server belum pernah dikonfigurasi.
        const legacy = localStorage.getItem('sqc_sheet_config');
        if (legacy && currentUser.role === 'admin' && !json.updated_at && !serverConfig.spreadsheetUrl) {
          try {
            const old = JSON.parse(legacy);
            if (old && old.spreadsheetUrl) {
              const put = await fetch('/api/config', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(old)
              });
              if (put.ok) serverConfig = { ...(await put.json()).config, lastSyncTime: null };
            }
          } catch (e) {}
        }
        if (legacy) localStorage.removeItem('sqc_sheet_config');

        if (cancelled) return;
        setSheetConfig(serverConfig);
        if (serverConfig.spreadsheetUrl) {
          syncWithGoogleSheets(serverConfig);
        }
      } catch (e) {
        console.error('Gagal memuat konfigurasi server:', e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [currentUser?.id]);

  // Save new configuration handler (admin saja; ditegakkan di server)
  const handleSaveConfig = async (newConfig: SheetConnectionConfig): Promise<boolean> => {
    try {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setCurrentUser(null);
        return false;
      }
      if (!res.ok) {
        alert(json.error || 'Gagal menyimpan konfigurasi.');
        return false;
      }
      const saved: SheetConnectionConfig = { ...json.config, lastSyncTime: sheetConfig.lastSyncTime };
      setSheetConfig(saved);
      if (saved.spreadsheetUrl) {
        syncWithGoogleSheets(saved);
      }
      return true;
    } catch (e) {
      alert('Gagal menyimpan konfigurasi ke server.');
      return false;
    }
  };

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
    return buildFrequencyItems(allParameterCombinations, analysisList, dailyPointsByParam);
  }, [allParameterCombinations, analysisList, dailyPointsByParam]);

  // ==========================================
  // 7. Data Point Addition Handler
  // ==========================================
  const handleAddDataPoint = async (newPoint: QCDataPoint): Promise<boolean> => {
    // 1. If Apps Script URL exists, send POST JSON (mode: no-cors)
    if (sheetConfig.appsScriptUrl && sheetConfig.appsScriptUrl.trim() !== '') {
      try {
        await fetch(sheetConfig.appsScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            date: newPoint.date,
            department: newPoint.department,
            sample: newPoint.sample,
            parameter: newPoint.parameter,
            value: newPoint.value,
            analyst: newPoint.analyst,
            notes: newPoint.notes
          })
        });

        // Trigger Google Sheets sync after delay
        setTimeout(() => {
          syncWithGoogleSheets();
        }, 1500);
      } catch (err) {
        console.warn('Apps Script POST failed or blocked, falling back to local addition:', err);
      }
    }

    // 2. Add to local state immediately so user sees it instantly
    setDailyPoints((prev) => [...prev, newPoint]);
    return true;
  };

  // ==========================================
  // 8. Tab Navigation & Settings Lock Guard
  // ==========================================
  const handleTabChange = (targetTab: string) => {
    if (targetTab === 'settings' && !isAdmin) return;
    if (targetTab === 'input' && currentUser?.role === 'viewer') return;
    setActiveTab(targetTab);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const handleSelectAndNavigateToChart = (dept: string, sample: string, param: string) => {
    setSelectedDepartment(dept);
    setSelectedSample(sample);
    setSelectedParameter(param);
    setActiveTab('charts');
  };

  const handleNavigateToInput = (dept: string, sample: string, param: string) => {
    setSelectedDepartment(dept);
    setSelectedSample(sample);
    setSelectedParameter(param);
    setActiveTab('input');
  };

  // Menunggu pengecekan sesi ke server
  if (!authChecked) {
    return <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />;
  }

  // If not logged in, show AuthModal
  if (!currentUser) {
    return <AuthModal onLoginSuccess={(u) => setCurrentUser(u)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Global Header */}
      <Header
        lastSyncTime={sheetConfig.lastSyncTime}
        isSyncing={isSyncing}
        isGoogleSheetConnected={isGoogleSheetConnected}
        onSync={() => syncWithGoogleSheets()}
        onOpenPdfModal={() => setIsPdfModalOpen(true)}
        onLogout={handleLogout}
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Sidebar (Always Visible) */}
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
            spreadsheetUrl={sheetConfig.spreadsheetUrl}
          />

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {activeTab === 'dashboard' && (
              <DashboardTab
                allParameters={allParameterCombinations}
                allViolationsByParam={allViolationsByParam}
                statsByParam={statsByParam}
                dailyPointsByParam={dailyPointsByParam}
                frequencyItems={frequencyItems}
                lastSyncTime={sheetConfig.lastSyncTime}
                onSelectAndNavigateToChart={handleSelectAndNavigateToChart}
                onNavigateToInput={handleNavigateToInput}
              />
            )}

            {activeTab === 'charts' && (
              <ChartAnalysisTab
                department={selectedDepartment}
                sample={selectedSample}
                parameter={selectedParameter}
                stats={activeStats}
                dataPoints={activePoints}
                pointViolations={activePointViolations}
                allViolations={activeViolations}
                systemStatus={activeSystemStatus}
                onOpenPdfModal={() => setIsPdfModalOpen(true)}
              />
            )}

            {activeTab === 'input' && currentUser.role !== 'viewer' && (
              <DataInputTab
                department={selectedDepartment}
                sample={selectedSample}
                parameter={selectedParameter}
                stats={activeStats}
                appsScriptUrl={sheetConfig.appsScriptUrl}
                onAddDataPoint={handleAddDataPoint}
                onNavigateToChart={() => setActiveTab('charts')}
              />
            )}

            {activeTab === 'audit' && (
              <RawDataAuditTab
                department={selectedDepartment}
                sample={selectedSample}
                parameter={selectedParameter}
                dataPoints={activePoints}
                stats={activeStats}
                pointViolations={activePointViolations}
                onOpenPdfModal={() => setIsPdfModalOpen(true)}
              />
            )}

            {activeTab === 'settings' && isAdmin && (
              <SettingsTab
                config={sheetConfig}
                onSaveConfig={handleSaveConfig}
                onTestConnection={async (url, baseSheet, dailySheet) => {
                  return await syncWithGoogleSheets({
                    ...sheetConfig,
                    spreadsheetUrl: url,
                    baselineSheetName: baseSheet,
                    dailySheetName: dailySheet
                  });
                }}
              />
            )}
          </div>
        </div>
      </main>

      {/* PDF Modal */}
      <QCFormPDFModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        department={selectedDepartment}
        sample={selectedSample}
        parameter={selectedParameter}
        frequency={activeFrequency}
        stats={activeStats}
        dataPoints={activePoints}
        pointViolations={activePointViolations}
      />
    </div>
  );
}
export default App;
