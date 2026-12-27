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
  /** Tanggal uji penetapan terakhir (YYYY-MM-DD). */
  lastDate?: string | null;
}

export interface AnalysisItem {
  department: string;
  sample: string;
  parameter: string;
  frequency: string;
  units?: string;
  testMethod?: string;
  equipmentId?: string;
}

/** ID stiker QR/barcode untuk satu Departemen/Sample/Parameter. */
export interface ItemCode {
  code: string;
  department: string;
  sample: string;
  parameter: string;
}

/** Data lengkap satu ID QC untuk diedit. */
export interface RegisteredItem extends ItemCode {
  frequency: string;
  units: string;
  testMethod: string;
  equipmentId: string;
  baseline: { id: number; date: string; value: number }[];
  resultCount: number;
  lastChange: { at: string; by: string } | null;
}

export const SIGNATORY_KINDS = ['preparer', 'verifier', 'approver'] as const;
export type SignatoryKind = (typeof SIGNATORY_KINDS)[number];
export const SIGNATORY_KIND_LABELS: Record<SignatoryKind, string> = {
  preparer: 'Dibuat / Diuji Oleh',
  verifier: 'Diperiksa / Diverifikasi Oleh',
  approver: 'Disetujui Oleh'
};

export interface Signatory {
  id: number;
  kind: SignatoryKind;
  name: string;
  title: string;
  /** Data URL PNG, atau null bila belum ada tanda tangan. */
  signature: string | null;
  is_default: boolean;
  updated_at: string;
  updated_by: string | null;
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
  /** Tanggal penetapan batas awal; acuan jadwal bila belum ada hasil harian. */
  baselineDate: string | null;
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
  /** Data URL PNG; kosong = kolom tanda tangan dibiarkan kosong. */
  preparerSignature?: string | null;
  verifierSignature?: string | null;
  approverSignature?: string | null;
}
