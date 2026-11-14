export type WestgardRuleType = '1-3s' | '2-2s' | 'R-4s' | '4-1s' | '10-x';
export type WestgardSeverity = 'REJECTION' | 'WARNING';
export type SystemStatus = 'IN_CONTROL' | 'WARNING' | 'OUT_OF_CONTROL';

export interface WestgardRuleViolation {
  rule: WestgardRuleType;
  severity: WestgardSeverity;
  pointIndex: number;
  runNumber: number;
  value: number;
  date: string;
  zScore: number;
  description: string;
  recommendation: string;
}

export interface QCDataPoint {
  id: string;
  runNumber: number;
  date: string;
  department: string;
  sample: string;
  parameter: string;
  value: number;
  analyst: string;
  notes?: string;
  zScore?: number;
  violations?: WestgardRuleViolation[];
}

export interface BaselineLimit {
  department: string;
  sample: string;
  parameter: string;
  mean: number;
  sd: number;
  cv: number;
  count?: number;
}

export interface AnalysisItem {
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
}

export interface QCStats {
  count: number;
  mean: number;
  sd: number;
  cv: number;
  ucl: number;     // Mean + 3SD
  uwl: number;     // Mean + 2SD
  ucl1sd: number;  // Mean + 1SD
  cl: number;      // Mean
  lcl1sd: number;  // Mean - 1SD
  lwl: number;     // Mean - 2SD
  lcl: number;     // Mean - 3SD
  min: number;
  max: number;
}

export interface FrequencyReminderItem {
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  intervalDays: number;
  lastTestDate: string | null;
  daysSinceLastTest: number | null;
  isOverdue: boolean;
  status: 'OVERDUE' | 'ON_SCHEDULE' | 'NO_DATA';
}

export interface PDFSignOffConfig {
  mode: 'filled' | 'blank';
  blankRowCount: number;
  docNo: string;
  revision: string;
  effectiveDate: string;
  pageNumber: string;
  preparerName: string;
  preparerRole: string;
  verifierName: string;
  verifierRole: string;
  approverName: string;
  approverRole: string;
}

export interface SheetConnectionConfig {
  spreadsheetUrl: string;
  appsScriptUrl: string;
  baselineSheetName: string;
  dailySheetName: string;
  analysisListSheetName: string;
  lastSyncTime: string | null;
}
