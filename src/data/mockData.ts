import { BaselineLimit, QCDataPoint, AnalysisItem } from '../types/sqc';

export const INITIAL_BASELINE_LIMITS: BaselineLimit[] = [
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Kinematic Viscosity @ 40°C (cSt)',
    mean: 46.50,
    sd: 0.85,
    cv: 1.83,
    count: 20
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Total Acid Number / TAN (mg KOH/g)',
    mean: 1.45,
    sd: 0.06,
    cv: 4.14,
    count: 20
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Flash Point PMCC (°C)',
    mean: 218.0,
    sd: 3.20,
    cv: 1.47,
    count: 20
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Ultra Low Sulfur Diesel (ULSD)',
    parameter: 'Density @ 15°C (g/cm³)',
    mean: 0.8350,
    sd: 0.0012,
    cv: 0.14,
    count: 20
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Ultra Low Sulfur Diesel (ULSD)',
    parameter: 'Sulfur Content (mg/kg)',
    mean: 8.85,
    sd: 0.42,
    cv: 4.75,
    count: 20
  },
  {
    department: 'PVT & Flow Assurance',
    sample: 'Reservoir Fluid QC 01',
    parameter: 'Bubble Point Pressure @ 100°C (psi)',
    mean: 3250.0,
    sd: 45.0,
    cv: 1.38,
    count: 20
  },
  {
    department: 'Geochemistry & Environmental',
    sample: 'Standard Wastewater Matrix',
    parameter: 'Total Petroleum Hydrocarbons (mg/L)',
    mean: 25.40,
    sd: 1.15,
    cv: 4.53,
    count: 20
  }
];

export const INITIAL_ANALYSIS_LIST: AnalysisItem[] = [
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Kinematic Viscosity @ 40°C (cSt)',
    frequency: 'weekly'
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Total Acid Number / TAN (mg KOH/g)',
    frequency: 'Monthly'
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Lubricating Oil Standard B',
    parameter: 'Flash Point PMCC (°C)',
    frequency: '2 Weeks'
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Ultra Low Sulfur Diesel (ULSD)',
    parameter: 'Density @ 15°C (g/cm³)',
    frequency: 'weekly'
  },
  {
    department: 'Petroleum Chemistry',
    sample: 'Ultra Low Sulfur Diesel (ULSD)',
    parameter: 'Sulfur Content (mg/kg)',
    frequency: 'weekly'
  },
  {
    department: 'PVT & Flow Assurance',
    sample: 'Reservoir Fluid QC 01',
    parameter: 'Bubble Point Pressure @ 100°C (psi)',
    frequency: 'Monthly'
  },
  {
    department: 'Geochemistry & Environmental',
    sample: 'Standard Wastewater Matrix',
    parameter: 'Total Petroleum Hydrocarbons (mg/L)',
    frequency: 'weekly'
  }
];

// Helper to generate realistic daily QC points
export const INITIAL_DAILY_POINTS: QCDataPoint[] = [
  // 1. Viscosity (Mean: 46.50, SD: 0.85)
  // Has 18 data points, including normal runs, a 4-1s warning, and a 1-3s rejection
  { id: 'v-1', runNumber: 1, date: '2026-10-01', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.42, analyst: 'Budi Santoso' },
  { id: 'v-2', runNumber: 2, date: '2026-10-03', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.68, analyst: 'Siti Rahma' },
  { id: 'v-3', runNumber: 3, date: '2026-10-05', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.35, analyst: 'Budi Santoso' },
  { id: 'v-4', runNumber: 4, date: '2026-10-08', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.55, analyst: 'Ahmad Fauzi' },
  { id: 'v-5', runNumber: 5, date: '2026-10-11', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.90, analyst: 'Dewi Lestari' },
  { id: 'v-6', runNumber: 6, date: '2026-10-14', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 47.45, analyst: 'Dewi Lestari' }, // +1.11 SD
  { id: 'v-7', runNumber: 7, date: '2026-10-17', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 47.52, analyst: 'Budi Santoso' }, // +1.20 SD
  { id: 'v-8', runNumber: 8, date: '2026-10-20', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 47.40, analyst: 'Siti Rahma' },  // +1.06 SD
  { id: 'v-9', runNumber: 9, date: '2026-10-23', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 47.60, analyst: 'Budi Santoso' }, // +1.29 SD -> triggers 4-1s warning
  { id: 'v-10', runNumber: 10, date: '2026-10-26', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.75, analyst: 'Ahmad Fauzi' },
  { id: 'v-11', runNumber: 11, date: '2026-10-29', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.20, analyst: 'Siti Rahma' },
  { id: 'v-12', runNumber: 12, date: '2026-11-01', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.30, analyst: 'Dewi Lestari' },
  { id: 'v-13', runNumber: 13, date: '2026-11-04', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.60, analyst: 'Budi Santoso' },
  { id: 'v-14', runNumber: 14, date: '2026-11-06', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 49.20, analyst: 'Ahmad Fauzi', notes: 'Penyimpangan suhu bath viskometer sesaat' }, // +3.18 SD -> triggers 1-3s rejection
  { id: 'v-15', runNumber: 15, date: '2026-11-08', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.48, analyst: 'Budi Santoso', notes: 'Uji ulang setelah kalibrasi bath' },
  { id: 'v-16', runNumber: 16, date: '2026-11-10', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.52, analyst: 'Siti Rahma' },
  { id: 'v-17', runNumber: 17, date: '2026-11-12', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.40, analyst: 'Dewi Lestari' },
  { id: 'v-18', runNumber: 18, date: '2026-11-14', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Kinematic Viscosity @ 40°C (cSt)', value: 46.55, analyst: 'Budi Santoso' },

  // 2. Total Acid Number (Mean: 1.45, SD: 0.06)
  { id: 'tan-1', runNumber: 1, date: '2026-09-15', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.44, analyst: 'Siti Rahma' },
  { id: 'tan-2', runNumber: 2, date: '2026-09-22', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.46, analyst: 'Ahmad Fauzi' },
  { id: 'tan-3', runNumber: 3, date: '2026-09-29', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.45, analyst: 'Budi Santoso' },
  { id: 'tan-4', runNumber: 4, date: '2026-10-06', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.47, analyst: 'Dewi Lestari' },
  { id: 'tan-5', runNumber: 5, date: '2026-10-13', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.43, analyst: 'Siti Rahma' },
  { id: 'tan-6', runNumber: 6, date: '2026-10-20', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.45, analyst: 'Budi Santoso' },
  { id: 'tan-7', runNumber: 7, date: '2026-10-27', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Total Acid Number / TAN (mg KOH/g)', value: 1.44, analyst: 'Ahmad Fauzi' },

  // 3. Flash Point PMCC (Mean: 218.0, SD: 3.20)
  { id: 'fp-1', runNumber: 1, date: '2026-09-10', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Flash Point PMCC (°C)', value: 217.5, analyst: 'Budi Santoso' },
  { id: 'fp-2', runNumber: 2, date: '2026-09-24', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Flash Point PMCC (°C)', value: 218.5, analyst: 'Dewi Lestari' },
  { id: 'fp-3', runNumber: 3, date: '2026-10-08', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Flash Point PMCC (°C)', value: 219.0, analyst: 'Siti Rahma' },
  { id: 'fp-4', runNumber: 4, date: '2026-10-22', department: 'Petroleum Chemistry', sample: 'Lubricating Oil Standard B', parameter: 'Flash Point PMCC (°C)', value: 216.5, analyst: 'Ahmad Fauzi' },

  // 4. Density @ 15°C (Mean: 0.8350, SD: 0.0012)
  { id: 'd-1', runNumber: 1, date: '2026-10-15', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Density @ 15°C (g/cm³)', value: 0.8349, analyst: 'Budi Santoso' },
  { id: 'd-2', runNumber: 2, date: '2026-10-22', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Density @ 15°C (g/cm³)', value: 0.8352, analyst: 'Siti Rahma' },
  { id: 'd-3', runNumber: 3, date: '2026-10-29', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Density @ 15°C (g/cm³)', value: 0.8351, analyst: 'Dewi Lestari' },
  { id: 'd-4', runNumber: 4, date: '2026-11-05', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Density @ 15°C (g/cm³)', value: 0.8348, analyst: 'Ahmad Fauzi' },
  { id: 'd-5', runNumber: 5, date: '2026-11-12', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Density @ 15°C (g/cm³)', value: 0.8350, analyst: 'Budi Santoso' },

  // 5. Sulfur Content (Mean: 8.85, SD: 0.42)
  { id: 's-1', runNumber: 1, date: '2026-10-12', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Sulfur Content (mg/kg)', value: 8.75, analyst: 'Ahmad Fauzi' },
  { id: 's-2', runNumber: 2, date: '2026-10-19', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Sulfur Content (mg/kg)', value: 8.92, analyst: 'Dewi Lestari' },
  { id: 's-3', runNumber: 3, date: '2026-10-26', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Sulfur Content (mg/kg)', value: 8.80, analyst: 'Siti Rahma' },
  { id: 's-4', runNumber: 4, date: '2026-11-02', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Sulfur Content (mg/kg)', value: 9.75, analyst: 'Budi Santoso' }, // 2.14 SD
  { id: 's-5', runNumber: 5, date: '2026-11-09', department: 'Petroleum Chemistry', sample: 'Ultra Low Sulfur Diesel (ULSD)', parameter: 'Sulfur Content (mg/kg)', value: 9.80, analyst: 'Budi Santoso' }, // 2.26 SD -> 2-2s rejection!

  // 6. Bubble Point Pressure (Mean: 3250.0, SD: 45.0)
  { id: 'bp-1', runNumber: 1, date: '2026-08-15', department: 'PVT & Flow Assurance', sample: 'Reservoir Fluid QC 01', parameter: 'Bubble Point Pressure @ 100°C (psi)', value: 3245.0, analyst: 'Ir. Hendra' },
  { id: 'bp-2', runNumber: 2, date: '2026-09-15', department: 'PVT & Flow Assurance', sample: 'Reservoir Fluid QC 01', parameter: 'Bubble Point Pressure @ 100°C (psi)', value: 3255.0, analyst: 'Ir. Hendra' },
  { id: 'bp-3', runNumber: 3, date: '2026-10-15', department: 'PVT & Flow Assurance', sample: 'Reservoir Fluid QC 01', parameter: 'Bubble Point Pressure @ 100°C (psi)', value: 3240.0, analyst: 'Ir. Hendra' },

  // 7. Total Petroleum Hydrocarbons (Mean: 25.40, SD: 1.15)
  { id: 'tph-1', runNumber: 1, date: '2026-10-10', department: 'Geochemistry & Environmental', sample: 'Standard Wastewater Matrix', parameter: 'Total Petroleum Hydrocarbons (mg/L)', value: 25.30, analyst: 'Rina Kusuma' },
  { id: 'tph-2', runNumber: 2, date: '2026-10-17', department: 'Geochemistry & Environmental', sample: 'Standard Wastewater Matrix', parameter: 'Total Petroleum Hydrocarbons (mg/L)', value: 25.60, analyst: 'Rina Kusuma' },
  { id: 'tph-3', runNumber: 3, date: '2026-10-24', department: 'Geochemistry & Environmental', sample: 'Standard Wastewater Matrix', parameter: 'Total Petroleum Hydrocarbons (mg/L)', value: 25.20, analyst: 'Rina Kusuma' },
  { id: 'tph-4', runNumber: 4, date: '2026-10-31', department: 'Geochemistry & Environmental', sample: 'Standard Wastewater Matrix', parameter: 'Total Petroleum Hydrocarbons (mg/L)', value: 25.50, analyst: 'Rina Kusuma' }
];
