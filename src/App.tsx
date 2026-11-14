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
  parseBaselineCSV,
  parseDailyCSV,
  parseAnalysisListCSV
} from './utils/csvParser';
import { Header } from './components/Header';
import { SidebarFilter } from './components/SidebarFilter';
import { AuthModal } from './components/AuthModal';
import { SettingsLockModal } from './components/SettingsLockModal';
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
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    try {
      const saved = sessionStorage.getItem('sqc_auth_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.user || 'qc.admin';
      }
    } catch (e) {}
    return null;
  });

  const [isSettingsLocked, setIsSettingsLocked] = useState(true);
  const [showSettingsLockModal, setShowSettingsLockModal] = useState(false);
  const [pendingTabChange, setPendingTabChange] = useState<string | null>(null);

  // Active Tab state
  const [activeTab, setActiveTab] = useState('dashboard');

  // PDF Modal state
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // ==========================================
  // 2. Database & Sync States
  // ==========================================
  const [sheetConfig, setSheetConfig] = useState<SheetConnectionConfig>(() => {
    try {
      const saved = localStorage.getItem('sqc_sheet_config');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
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
      const updatedConfig = { ...configToUse, lastSyncTime: syncTime };
      setSheetConfig(updatedConfig);
      localStorage.setItem('sqc_sheet_config', JSON.stringify(updatedConfig));
      setIsGoogleSheetConnected(true);
      return true;
    } catch (err) {
      console.error('Error syncing Google Sheets:', err);
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  // Sync on startup if URL is already saved
  useEffect(() => {
    if (sheetConfig.spreadsheetUrl) {
      syncWithGoogleSheets();
    }
  }, []);

  // Save new configuration handler
  const handleSaveConfig = (newConfig: SheetConnectionConfig) => {
    setSheetConfig(newConfig);
    localStorage.setItem('sqc_sheet_config', JSON.stringify(newConfig));
    if (newConfig.spreadsheetUrl) {
      syncWithGoogleSheets(newConfig);
    }
  };

  // ==========================================
  // 4. Cascading Filter Logic
  // ==========================================
  // All combinations from analysisList + dailyPoints + baselineLimits
  const allParameterCombinations = useMemo(() => {
    const map = new Map<string, { department: string; sample: string; parameter: string }>();

    analysisList.forEach((a) => {
      const key = `${a.department}__${a.sample}__${a.parameter}`;
      map.set(key, { department: a.department, sample: a.sample, parameter: a.parameter });
    });

    dailyPoints.forEach((d) => {
      const key = `${d.department}__${d.sample}__${d.parameter}`;
      if (!map.has(key)) {
        map.set(key, { department: d.department, sample: d.sample, parameter: d.parameter });
      }
    });

    baselineLimits.forEach((b) => {
      const key = `${b.department}__${b.sample}__${b.parameter}`;
      if (!map.has(key)) {
        map.set(key, { department: b.department, sample: b.sample, parameter: b.parameter });
      }
    });

    return Array.from(map.values());
  }, [analysisList, dailyPoints, baselineLimits]);

  // Unique Departments
  const departments = useMemo(() => {
    const set = new Set<string>();
    allParameterCombinations.forEach((c) => set.add(c.department));
    return Array.from(set);
  }, [allParameterCombinations]);

  const [selectedDepartment, setSelectedDepartment] = useState<string>('Petroleum Chemistry');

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

  const [selectedSample, setSelectedSample] = useState<string>('Lubricating Oil Standard B');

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

  const [selectedParameter, setSelectedParameter] = useState<string>('Kinematic Viscosity @ 40°C (cSt)');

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
  const getStatsForParam = (dept: string, sample: string, param: string): QCStats => {
    // Check if Baseline tab has pre-defined limit
    const baseline = baselineLimits.find(
      (b) => b.department === dept && b.sample === sample && b.parameter === param
    );

    const points = dailyPoints.filter(
      (d) => d.department === dept && d.sample === sample && d.parameter === param
    );
    const pointValues = points.map((p) => p.value);

    if (baseline && baseline.mean !== 0 && baseline.sd !== 0) {
      // Use baseline mean and SD
      const mean = baseline.mean;
      const sd = baseline.sd;
      const cv = baseline.cv || (mean !== 0 ? (sd / mean) * 100 : 0);
      const min = pointValues.length > 0 ? Math.min(...pointValues) : mean - 2 * sd;
      const max = pointValues.length > 0 ? Math.max(...pointValues) : mean + 2 * sd;

      return {
        count: pointValues.length,
        mean: Number(mean.toFixed(4)),
        sd: Number(sd.toFixed(4)),
        cv: Number(cv.toFixed(2)),
        ucl: Number((mean + 3 * sd).toFixed(4)),
        uwl: Number((mean + 2 * sd).toFixed(4)),
        ucl1sd: Number((mean + 1 * sd).toFixed(4)),
        cl: Number(mean.toFixed(4)),
        lcl1sd: Number((mean - 1 * sd).toFixed(4)),
        lwl: Number((mean - 2 * sd).toFixed(4)),
        lcl: Number((mean - 3 * sd).toFixed(4)),
        min: Number(min.toFixed(4)),
        max: Number(max.toFixed(4))
      };
    }

    // Fallback: calculate from daily points
    return calculateQCStats(pointValues);
  };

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
    const today = new Date().getTime();

    return allParameterCombinations.map((c) => {
      const foundFreq = analysisList.find(
        (a) => a.department === c.department && a.sample === c.sample && a.parameter === c.parameter
      );
      const freqStr = foundFreq ? foundFreq.frequency : 'Monthly';

      // Map frequency to interval in days
      let intervalDays = 30; // default Monthly
      const lowerFreq = freqStr.toLowerCase();
      if (lowerFreq.includes('week') && !lowerFreq.includes('2')) {
        intervalDays = 7; // weekly
      } else if (lowerFreq.includes('2 week') || lowerFreq.includes('bi-week')) {
        intervalDays = 14; // 2 Weeks
      } else if (lowerFreq.includes('month')) {
        intervalDays = 30; // Monthly
      } else if (lowerFreq.includes('when used') || lowerFreq.includes('setiap')) {
        intervalDays = 60; // When used
      }

      // Find latest test date from daily points
      const key = `${c.department}__${c.sample}__${c.parameter}`;
      const pts = dailyPointsByParam.get(key) || [];

      let lastTestDate: string | null = null;
      let daysSinceLastTest: number | null = null;
      let isOverdue = false;
      let status: FrequencyReminderItem['status'] = 'NO_DATA';

      if (pts.length > 0) {
        const sorted = [...pts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        lastTestDate = sorted[0].date;
        const testTime = new Date(lastTestDate).getTime();
        const diffMs = today - testTime;
        daysSinceLastTest = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

        if (daysSinceLastTest > intervalDays) {
          isOverdue = true;
          status = 'OVERDUE';
        } else {
          isOverdue = false;
          status = 'ON_SCHEDULE';
        }
      } else {
        isOverdue = true;
        status = 'OVERDUE';
      }

      return {
        department: c.department,
        sample: c.sample,
        parameter: c.parameter,
        frequency: freqStr,
        intervalDays,
        lastTestDate,
        daysSinceLastTest,
        isOverdue,
        status
      };
    });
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
    if (targetTab === 'settings' && isSettingsLocked) {
      setPendingTabChange(targetTab);
      setShowSettingsLockModal(true);
      return;
    }
    setActiveTab(targetTab);
  };

  const handleSettingsUnlock = () => {
    setIsSettingsLocked(false);
    setShowSettingsLockModal(false);
    if (pendingTabChange) {
      setActiveTab(pendingTabChange);
      setPendingTabChange(null);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sqc_auth_session');
    setCurrentUser(null);
    setIsSettingsLocked(true);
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

            {activeTab === 'input' && (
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

            {activeTab === 'settings' && (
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

      {/* Settings Lock PIN Modal */}
      <SettingsLockModal
        isOpen={showSettingsLockModal}
        onSuccess={handleSettingsUnlock}
        onCancel={() => {
          setShowSettingsLockModal(false);
          setPendingTabChange(null);
        }}
      />
    </div>
  );
}
export default App;
