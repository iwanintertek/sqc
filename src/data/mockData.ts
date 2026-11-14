import { BaselineLimit, QCDataPoint, AnalysisItem } from '../types/sqc';

export const INITIAL_BASELINE_LIMITS: BaselineLimit[] = [
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "mean": 2973.534,
    "sd": 1.7841,
    "cv": 0.06,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "mean": 0.0482,
    "sd": 0.0013,
    "cv": 2.73,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "mean": 155.76,
    "sd": 1.2186,
    "cv": 0.78,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "mean": 0.7446,
    "sd": 0.0039,
    "cv": 0.52,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "mean": 0.921,
    "sd": 0.061,
    "cv": 6.62,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "mean": 46.985,
    "sd": 0.1955,
    "cv": 0.42,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "mean": 816.518,
    "sd": 0.2429,
    "cv": 0.03,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "mean": 0.0983,
    "sd": 0.0036,
    "cv": 3.69,
    "count": 12
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "mean": 6.164,
    "sd": 0.0084,
    "cv": 0.14,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "mean": 0.5235,
    "sd": 0.5274,
    "cv": 100.73,
    "count": 20
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "mean": 16.848,
    "sd": 0.0162,
    "cv": 0.1,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "mean": 6916.113,
    "sd": 22.111,
    "cv": 0.32,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "mean": 37.9877,
    "sd": 0.0775,
    "cv": 0.2,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "mean": 78.8889,
    "sd": 7.8174,
    "cv": 9.91,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "mean": 46.0167,
    "sd": 0.202,
    "cv": 0.44,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "mean": 10.018,
    "sd": 0.0079,
    "cv": 0.08,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "mean": 12.0569,
    "sd": 0.0763,
    "cv": 0.63,
    "count": 6
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "mean": 0.7882,
    "sd": 0.0003,
    "cv": 0.03,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "mean": 26.4271,
    "sd": 0.0176,
    "cv": 0.07,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "mean": 1.1815,
    "sd": 0.006,
    "cv": 0.51,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "mean": 75.2,
    "sd": 1.8135,
    "cv": 2.41,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "mean": 35.0195,
    "sd": 0.0296,
    "cv": 0.08,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "mean": 17.2644,
    "sd": 0.0117,
    "cv": 0.07,
    "count": 5
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "mean": -13.3333,
    "sd": 1.118,
    "cv": 8.39,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "mean": 849.35,
    "sd": 0.1509,
    "cv": 0.02,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "mean": 361.7778,
    "sd": 1.2019,
    "cv": 0.33,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "mean": 37.4143,
    "sd": 0.1345,
    "cv": 0.36,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "mean": 43.8029,
    "sd": 0.1019,
    "cv": 0.23,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "mean": 4.6667,
    "sd": 1.5811,
    "cv": 33.88,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "mean": 0.8497,
    "sd": 0.0002,
    "cv": 0.02,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "mean": 0.006,
    "sd": 0.0005,
    "cv": 7.63,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "mean": 0.0704,
    "sd": 0.0113,
    "cv": 16.06,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "mean": 339.95,
    "sd": 24.6769,
    "cv": 7.26,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "mean": 4.0695,
    "sd": 0.0098,
    "cv": 0.24,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "mean": 0.1125,
    "sd": 0.0323,
    "cv": 28.69,
    "count": 4
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "mean": 31.6292,
    "sd": 0.0139,
    "cv": 0.04,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "mean": 0.2607,
    "sd": 0.016,
    "cv": 6.14,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "mean": 866.651,
    "sd": 0.1034,
    "cv": 0.01,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "mean": 44.0078,
    "sd": 0.0052,
    "cv": 0.01,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "mean": 0.3397,
    "sd": 0.0659,
    "cv": 19.4,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "mean": 36.64,
    "sd": 0.2413,
    "cv": 0.66,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "mean": -18,
    "sd": 2.5981,
    "cv": 14.43,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "mean": 0.8674,
    "sd": 0.0001,
    "cv": 0.01,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "mean": 1.4427,
    "sd": 0.0152,
    "cv": 1.05,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "mean": 0.3287,
    "sd": 0.0115,
    "cv": 3.5,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "mean": 5.0056,
    "sd": 0.0196,
    "cv": 0.39,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "mean": 70.326,
    "sd": 1.4832,
    "cv": 2.11,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "mean": 34.7339,
    "sd": 0.0251,
    "cv": 0.07,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "mean": 12.115,
    "sd": 0.0193,
    "cv": 0.16,
    "count": 8
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "mean": -11,
    "sd": 0.866,
    "cv": 7.87,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "mean": 850.67,
    "sd": 0.1767,
    "cv": 0.02,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "mean": 330.2,
    "sd": 1.4757,
    "cv": 0.45,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "mean": 66,
    "sd": 1.3093,
    "cv": 1.98,
    "count": 8
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "mean": 45.6995,
    "sd": 0.0951,
    "cv": 0.21,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "mean": -23.4,
    "sd": 1.3416,
    "cv": 5.73,
    "count": 5
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "mean": 0.8512,
    "sd": 0.0001,
    "cv": 0.02,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "mean": 0.0055,
    "sd": 0.0002,
    "cv": 3.32,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "mean": 0.0648,
    "sd": 0.0096,
    "cv": 14.82,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "mean": 2.861,
    "sd": 0.0083,
    "cv": 0.29,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "mean": 68.19,
    "sd": 7.1987,
    "cv": 10.56,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "mean": 0.7272,
    "sd": 0.0003,
    "cv": 0.04,
    "count": 6
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "mean": 158.5,
    "sd": 1.9149,
    "cv": 1.21,
    "count": 4
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "mean": 26.4078,
    "sd": 0.0179,
    "cv": 0.07,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "mean": 1.182,
    "sd": 0.0052,
    "cv": 0.44,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "mean": 50.8,
    "sd": 5.5538,
    "cv": 10.93,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "mean": 0.4553,
    "sd": 0.0115,
    "cv": 2.53,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "mean": 482.61,
    "sd": 45.2866,
    "cv": 9.38,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "mean": 99.8,
    "sd": 1.8135,
    "cv": 1.82,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "mean": 26.25,
    "sd": 5.1755,
    "cv": 19.72,
    "count": 8
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "mean": 6.028,
    "sd": 0.0079,
    "cv": 0.13,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "mean": 10372.15,
    "sd": 38.9438,
    "cv": 0.38,
    "count": 4
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "mean": 17.8459,
    "sd": 0.1904,
    "cv": 1.07,
    "count": 5
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "mean": 75.5,
    "sd": 1.0801,
    "cv": 1.43,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "mean": 43.4581,
    "sd": 0.0782,
    "cv": 0.18,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "mean": 0.146,
    "sd": 0.0145,
    "cv": 9.93,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "mean": 13.0718,
    "sd": 0.1131,
    "cv": 0.87,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "mean": 172.51,
    "sd": 0.2234,
    "cv": 0.13,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "mean": 0.0162,
    "sd": 0.0018,
    "cv": 10.81,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "mean": 235.8,
    "sd": 1.9889,
    "cv": 0.84,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "mean": 15.245,
    "sd": 0.0255,
    "cv": 0.17,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "mean": 130.215,
    "sd": 8.6541,
    "cv": 6.65,
    "count": 20
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "mean": 13.9,
    "sd": 0.9944,
    "cv": 7.15,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "mean": 17.7,
    "sd": 0.8233,
    "cv": 4.65,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "mean": 17.1111,
    "sd": 1.2693,
    "cv": 7.42,
    "count": 9
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "mean": 212.2,
    "sd": 1.9889,
    "cv": 0.94,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "mean": 1.8332,
    "sd": 0.1,
    "cv": 5.45,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "mean": 2.9961,
    "sd": 0.0152,
    "cv": 0.51,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "mean": 10.1178,
    "sd": 0.0149,
    "cv": 0.15,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "mean": 5.992,
    "sd": 0.0689,
    "cv": 1.15,
    "count": 10
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "mean": 15.4867,
    "sd": 0.03,
    "cv": 0.19,
    "count": 9
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "mean": 466.2,
    "sd": 24.1191,
    "cv": 5.17,
    "count": 10
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "mean": 1084.92,
    "sd": 1.0665,
    "cv": 0.1,
    "count": 10
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "mean": 0.3004,
    "sd": 0.0022,
    "cv": 0.72,
    "count": 10
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "mean": 0.1087,
    "sd": 0.0014,
    "cv": 1.3,
    "count": 10
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "mean": 99.5487,
    "sd": 0.0027,
    "cv": 0,
    "count": 10
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "mean": 0.0486,
    "sd": 0.0028,
    "cv": 5.84,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "mean": 4.9344,
    "sd": 0.0802,
    "cv": 1.62,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "mean": 6319.6,
    "sd": 83.2108,
    "cv": 1.32,
    "count": 10
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "mean": 0.7483,
    "sd": 0.0051,
    "cv": 0.68,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "mean": 0.865,
    "sd": 0.0026,
    "cv": 0.31,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 313",
    "mean": 0.292,
    "sd": 0.001,
    "cv": 0.34,
    "count": 3
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "mean": 0.64,
    "sd": 0.0022,
    "cv": 0.34,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "mean": 0.068,
    "sd": 0.0003,
    "cv": 0.5,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "mean": 0.2241,
    "sd": 0.0016,
    "cv": 0.73,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "mean": 0.527,
    "sd": 0.0043,
    "cv": 0.82,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "mean": 0.817,
    "sd": 0.0061,
    "cv": 0.74,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "mean": 275000,
    "sd": 29647.9342,
    "cv": 10.78,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "mean": 114000,
    "sd": 16051.9988,
    "cv": 14.08,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "mean": 8600,
    "sd": 2212.088,
    "cv": 25.72,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "mean": 1802.8571,
    "sd": 225.5892,
    "cv": 12.51,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "mean": 38.5714,
    "sd": 4.7909,
    "cv": 12.42,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (F)",
    "mean": 0,
    "sd": 0.1,
    "cv": 0,
    "count": 1
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "mean": 48.4,
    "sd": 0.1581,
    "cv": 0.33,
    "count": 5
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "mean": 48.4857,
    "sd": 0.3891,
    "cv": 0.8,
    "count": 7
  },
  {
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "mean": 996.6667,
    "sd": 3.2787,
    "cv": 0.33,
    "count": 9
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 30-100% )",
    "mean": 51.2333,
    "sd": 0.1528,
    "cv": 0.3,
    "count": 3
  }
];

export const INITIAL_ANALYSIS_LIST: AnalysisItem[] = [
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "frequency": "2 Weeks"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "frequency": "2 Weeks"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "frequency": "2 Weeks"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "frequency": "Monthly"
  },
  {
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "frequency": "2 Weeks"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (F)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 313",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "frequency": "2 Weeks"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 30-100% )",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "frequency": "2 Weeks"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "frequency": "2 Weeks"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Distillation IBP",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Foaming ASTM D892 - 18",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "pH ASTM E70-24",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Water ASTM E203-24",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "MFO",
    "parameter": "Acid Number ASTM D664",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "MFO",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "MFO",
    "parameter": "Flash Point ASTM D-93 method B",
    "frequency": "weekly"
  },
  {
    "department": "Petchem",
    "sample": "MFO",
    "parameter": "GHV ASTM 240-19",
    "frequency": "When Used"
  },
  {
    "department": "Petchem",
    "sample": "MFO",
    "parameter": "Viscosity ASTM D445",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "frequency": "Monthly"
  },
  {
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Wax Appearance Temperature",
    "frequency": "Monthly"
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "frequency": "Monthly"
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "frequency": "Monthly"
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "frequency": "Monthly"
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "frequency": "Monthly"
  },
  {
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "frequency": "When Used"
  }
];

export const INITIAL_DAILY_POINTS: QCDataPoint[] = [
  {
    "id": "qc-798",
    "runNumber": 1,
    "date": "2025-05-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 210.5,
    "analyst": "Shanan"
  },
  {
    "id": "qc-799",
    "runNumber": 2,
    "date": "2025-06-12",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 211,
    "analyst": "Shanan"
  },
  {
    "id": "qc-800",
    "runNumber": 3,
    "date": "2025-07-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 215,
    "analyst": "Shanan"
  },
  {
    "id": "qc-801",
    "runNumber": 4,
    "date": "2025-08-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 212.5,
    "analyst": "Shanan"
  },
  {
    "id": "qc-802",
    "runNumber": 5,
    "date": "2025-09-23",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 211,
    "analyst": "Shanan"
  },
  {
    "id": "qc-803",
    "runNumber": 6,
    "date": "2025-10-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 210.5,
    "analyst": "Shanan"
  },
  {
    "id": "qc-804",
    "runNumber": 7,
    "date": "2025-11-26",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 215.5,
    "analyst": "Shanan"
  },
  {
    "id": "qc-805",
    "runNumber": 8,
    "date": "2025-12-07",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 210,
    "analyst": "Shanan"
  },
  {
    "id": "qc-806",
    "runNumber": 9,
    "date": "2026-01-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 212,
    "analyst": "Shanan"
  },
  {
    "id": "qc-807",
    "runNumber": 10,
    "date": "2026-02-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point ASTM D3828-16a(2021)",
    "value": 214,
    "analyst": "Shanan"
  },
  {
    "id": "qc-729",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 238,
    "analyst": "Shanan"
  },
  {
    "id": "qc-730",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 236,
    "analyst": "Shanan"
  },
  {
    "id": "qc-731",
    "runNumber": 3,
    "date": "2026-03-26",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 234,
    "analyst": "Shanan"
  },
  {
    "id": "qc-732",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 236,
    "analyst": "Shanan"
  },
  {
    "id": "qc-733",
    "runNumber": 5,
    "date": "2026-05-20",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 232,
    "analyst": "Shanan"
  },
  {
    "id": "qc-734",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 236,
    "analyst": "Shanan"
  },
  {
    "id": "qc-735",
    "runNumber": 7,
    "date": "2026-06-04",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 238,
    "analyst": "Shanan"
  },
  {
    "id": "qc-736",
    "runNumber": 8,
    "date": "2026-06-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 234,
    "analyst": "Shanan"
  },
  {
    "id": "qc-737",
    "runNumber": 9,
    "date": "2026-06-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 236,
    "analyst": "Shanan"
  },
  {
    "id": "qc-738",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Flash Point Open Cup ASTM D92",
    "value": 238,
    "analyst": "Shanan"
  },
  {
    "id": "qc-848",
    "runNumber": 1,
    "date": "2026-05-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.48,
    "analyst": "Nadia"
  },
  {
    "id": "qc-849",
    "runNumber": 2,
    "date": "2026-05-27",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.53,
    "analyst": "Nadia"
  },
  {
    "id": "qc-850",
    "runNumber": 3,
    "date": "2026-06-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.52,
    "analyst": "Nadia"
  },
  {
    "id": "qc-851",
    "runNumber": 4,
    "date": "2026-06-04",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.47,
    "analyst": "Nadia"
  },
  {
    "id": "qc-852",
    "runNumber": 5,
    "date": "2026-06-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.46,
    "analyst": "Nadia"
  },
  {
    "id": "qc-853",
    "runNumber": 6,
    "date": "2026-06-07",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.45,
    "analyst": "Nadia"
  },
  {
    "id": "qc-854",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.49,
    "analyst": "Nadia"
  },
  {
    "id": "qc-855",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.52,
    "analyst": "Nadia"
  },
  {
    "id": "qc-856",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Visco at 100",
    "value": 15.46,
    "analyst": "Nadia"
  },
  {
    "id": "qc-739",
    "runNumber": 1,
    "date": "2025-01-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.21,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-740",
    "runNumber": 2,
    "date": "2025-01-24",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.25,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-741",
    "runNumber": 3,
    "date": "2025-02-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.23,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-742",
    "runNumber": 4,
    "date": "2025-02-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.21,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-743",
    "runNumber": 5,
    "date": "2025-03-04",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.26,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-744",
    "runNumber": 6,
    "date": "2025-03-19",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.23,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-745",
    "runNumber": 7,
    "date": "2025-04-03",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.28,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-746",
    "runNumber": 8,
    "date": "2025-04-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.24,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-747",
    "runNumber": 9,
    "date": "2025-05-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.26,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-748",
    "runNumber": 10,
    "date": "2025-05-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 100",
    "value": 15.28,
    "analyst": "Nadia Ulfa"
  },
  {
    "id": "qc-749",
    "runNumber": 1,
    "date": "2025-01-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.6,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-750",
    "runNumber": 2,
    "date": "2025-01-24",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.37,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-751",
    "runNumber": 3,
    "date": "2025-02-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.83,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-752",
    "runNumber": 4,
    "date": "2025-02-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.62,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-753",
    "runNumber": 5,
    "date": "2025-03-04",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.68,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-754",
    "runNumber": 6,
    "date": "2025-03-19",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.75,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-755",
    "runNumber": 7,
    "date": "2025-04-03",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.7,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-756",
    "runNumber": 8,
    "date": "2025-04-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.77,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-757",
    "runNumber": 9,
    "date": "2025-05-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.8,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-758",
    "runNumber": 10,
    "date": "2025-05-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 138.37,
    "analyst": "Arliansyah"
  },
  {
    "id": "qc-759",
    "runNumber": 11,
    "date": "2026-05-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.6,
    "analyst": "Nadia"
  },
  {
    "id": "qc-760",
    "runNumber": 12,
    "date": "2026-05-27",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.8,
    "analyst": "Nadia"
  },
  {
    "id": "qc-761",
    "runNumber": 13,
    "date": "2026-06-05",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.78,
    "analyst": "Nadia"
  },
  {
    "id": "qc-762",
    "runNumber": 14,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.82,
    "analyst": "Nadia"
  },
  {
    "id": "qc-763",
    "runNumber": 15,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.76,
    "analyst": "Nadia"
  },
  {
    "id": "qc-764",
    "runNumber": 16,
    "date": "2026-06-12",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.63,
    "analyst": "Nadia"
  },
  {
    "id": "qc-765",
    "runNumber": 17,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.83,
    "analyst": "Nadia"
  },
  {
    "id": "qc-766",
    "runNumber": 18,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.93,
    "analyst": "Nadia"
  },
  {
    "id": "qc-767",
    "runNumber": 19,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.89,
    "analyst": "Nadia"
  },
  {
    "id": "qc-768",
    "runNumber": 20,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Kinematic Viscosity at 40",
    "value": 121.77,
    "analyst": "Nadia"
  },
  {
    "id": "qc-769",
    "runNumber": 1,
    "date": "2026-01-07",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 13,
    "analyst": "Nadia"
  },
  {
    "id": "qc-770",
    "runNumber": 2,
    "date": "2026-02-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 14,
    "analyst": "Nadia"
  },
  {
    "id": "qc-771",
    "runNumber": 3,
    "date": "2026-03-12",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 15,
    "analyst": "Nadia"
  },
  {
    "id": "qc-772",
    "runNumber": 4,
    "date": "2026-04-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 13,
    "analyst": "Nadia"
  },
  {
    "id": "qc-773",
    "runNumber": 5,
    "date": "2026-05-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 13,
    "analyst": "Nadia"
  },
  {
    "id": "qc-774",
    "runNumber": 6,
    "date": "2026-06-05",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 13,
    "analyst": "Nadia"
  },
  {
    "id": "qc-775",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 14,
    "analyst": "Nadia"
  },
  {
    "id": "qc-776",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 14,
    "analyst": "Nadia"
  },
  {
    "id": "qc-777",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 14,
    "analyst": "Nadia"
  },
  {
    "id": "qc-778",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 14 micron ISO 4406",
    "value": 16,
    "analyst": "Nadia"
  },
  {
    "id": "qc-779",
    "runNumber": 1,
    "date": "2026-01-22",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 17,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-780",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 18,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-781",
    "runNumber": 3,
    "date": "2026-03-26",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 17,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-782",
    "runNumber": 4,
    "date": "2026-04-22",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 18,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-783",
    "runNumber": 5,
    "date": "2026-05-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 17,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-784",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 17,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-785",
    "runNumber": 7,
    "date": "2026-06-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 18,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-786",
    "runNumber": 8,
    "date": "2026-06-13",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 17,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-787",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 19,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-788",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 4 micron ISO 4406",
    "value": 19,
    "analyst": "M. Rahim"
  },
  {
    "id": "qc-789",
    "runNumber": 1,
    "date": "2026-01-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 16,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-790",
    "runNumber": 2,
    "date": "2026-02-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 17,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-791",
    "runNumber": 3,
    "date": "2026-03-20",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 19,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-792",
    "runNumber": 4,
    "date": "2026-04-23",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 16,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-793",
    "runNumber": 5,
    "date": "2026-05-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 16,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-794",
    "runNumber": 6,
    "date": "2026-06-05",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 19,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-795",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 18,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-796",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 16,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-797",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Partical Count 6 micron ISO 4406",
    "value": 17,
    "analyst": "Syaiful"
  },
  {
    "id": "qc-808",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.776653861,
    "analyst": "NZ"
  },
  {
    "id": "qc-809",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.80487675,
    "analyst": "NZ"
  },
  {
    "id": "qc-810",
    "runNumber": 3,
    "date": "2026-06-06",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.766970931,
    "analyst": "NZ"
  },
  {
    "id": "qc-811",
    "runNumber": 4,
    "date": "2026-06-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.810863735,
    "analyst": "NZ"
  },
  {
    "id": "qc-812",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.773345185,
    "analyst": "NZ"
  },
  {
    "id": "qc-813",
    "runNumber": 6,
    "date": "2026-06-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 2.011523321,
    "analyst": "NZ"
  },
  {
    "id": "qc-814",
    "runNumber": 7,
    "date": "2026-06-13",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 2.010307036,
    "analyst": "NZ"
  },
  {
    "id": "qc-815",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.748376215,
    "analyst": "NZ"
  },
  {
    "id": "qc-816",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.757782423,
    "analyst": "NZ"
  },
  {
    "id": "qc-817",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 1",
    "value": 1.871054408,
    "analyst": "NZ"
  },
  {
    "id": "qc-818",
    "runNumber": 1,
    "date": "2025-05-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 3.01,
    "analyst": "Rahim"
  },
  {
    "id": "qc-819",
    "runNumber": 2,
    "date": "2025-06-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 2.97,
    "analyst": "Rahim"
  },
  {
    "id": "qc-820",
    "runNumber": 3,
    "date": "2025-07-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 2.9889,
    "analyst": "Rahim"
  },
  {
    "id": "qc-821",
    "runNumber": 4,
    "date": "2025-08-13",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 3.001,
    "analyst": "Rahim"
  },
  {
    "id": "qc-822",
    "runNumber": 5,
    "date": "2025-09-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 2.9889,
    "analyst": "Rahim"
  },
  {
    "id": "qc-823",
    "runNumber": 6,
    "date": "2025-10-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 3.012,
    "analyst": "Rahim"
  },
  {
    "id": "qc-824",
    "runNumber": 7,
    "date": "2025-11-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 3.011,
    "analyst": "Rahim"
  },
  {
    "id": "qc-825",
    "runNumber": 8,
    "date": "2025-12-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 2.977,
    "analyst": "Rahim"
  },
  {
    "id": "qc-826",
    "runNumber": 9,
    "date": "2026-01-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 2.991,
    "analyst": "Rahim"
  },
  {
    "id": "qc-827",
    "runNumber": 10,
    "date": "2026-02-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Acid Number ASTM D664-18e2 CRM 3",
    "value": 3.011,
    "analyst": "Rahim"
  },
  {
    "id": "qc-828",
    "runNumber": 1,
    "date": "2025-05-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.1,
    "analyst": "Rahim"
  },
  {
    "id": "qc-829",
    "runNumber": 2,
    "date": "2025-06-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.13,
    "analyst": "Rahim"
  },
  {
    "id": "qc-830",
    "runNumber": 3,
    "date": "2025-07-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.133,
    "analyst": "Rahim"
  },
  {
    "id": "qc-831",
    "runNumber": 4,
    "date": "2025-08-13",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.1001,
    "analyst": "Rahim"
  },
  {
    "id": "qc-832",
    "runNumber": 5,
    "date": "2025-09-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.133,
    "analyst": "Rahim"
  },
  {
    "id": "qc-833",
    "runNumber": 6,
    "date": "2025-10-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.122,
    "analyst": "Rahim"
  },
  {
    "id": "qc-834",
    "runNumber": 7,
    "date": "2025-11-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.1332,
    "analyst": "Rahim"
  },
  {
    "id": "qc-835",
    "runNumber": 8,
    "date": "2025-12-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.1001,
    "analyst": "Rahim"
  },
  {
    "id": "qc-836",
    "runNumber": 9,
    "date": "2026-01-21",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.122,
    "analyst": "Rahim"
  },
  {
    "id": "qc-837",
    "runNumber": 10,
    "date": "2026-02-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D2896 CRM 10",
    "value": 10.105,
    "analyst": "Rahim"
  },
  {
    "id": "qc-838",
    "runNumber": 1,
    "date": "2026-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.9,
    "analyst": "NZ"
  },
  {
    "id": "qc-839",
    "runNumber": 2,
    "date": "2026-06-11",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.97,
    "analyst": "NZ"
  },
  {
    "id": "qc-840",
    "runNumber": 3,
    "date": "2026-06-12",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.95,
    "analyst": "NZ"
  },
  {
    "id": "qc-841",
    "runNumber": 4,
    "date": "2026-06-14",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.94,
    "analyst": "NZ"
  },
  {
    "id": "qc-842",
    "runNumber": 5,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.97,
    "analyst": "NZ"
  },
  {
    "id": "qc-843",
    "runNumber": 6,
    "date": "2026-06-15",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 6.03,
    "analyst": "NZ"
  },
  {
    "id": "qc-844",
    "runNumber": 7,
    "date": "2026-06-16",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 6.1,
    "analyst": "NZ"
  },
  {
    "id": "qc-845",
    "runNumber": 8,
    "date": "2026-06-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 6.04,
    "analyst": "NZ"
  },
  {
    "id": "qc-846",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 5.93,
    "analyst": "NZ"
  },
  {
    "id": "qc-847",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Total Base Number ASTM D4739 CRM 6",
    "value": 6.09,
    "analyst": "NZ"
  },
  {
    "id": "qc-857",
    "runNumber": 1,
    "date": "2025-05-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 449,
    "analyst": "Shanan"
  },
  {
    "id": "qc-858",
    "runNumber": 2,
    "date": "2025-05-17",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 429,
    "analyst": "Shanan"
  },
  {
    "id": "qc-859",
    "runNumber": 3,
    "date": "2025-05-23",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 479,
    "analyst": "Shanan"
  },
  {
    "id": "qc-860",
    "runNumber": 4,
    "date": "2025-05-30",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 492,
    "analyst": "Shanan"
  },
  {
    "id": "qc-861",
    "runNumber": 5,
    "date": "2025-06-03",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 501,
    "analyst": "Shanan"
  },
  {
    "id": "qc-862",
    "runNumber": 6,
    "date": "2025-06-10",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 474,
    "analyst": "Shanan"
  },
  {
    "id": "qc-863",
    "runNumber": 7,
    "date": "2025-06-24",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 481,
    "analyst": "Shanan"
  },
  {
    "id": "qc-864",
    "runNumber": 8,
    "date": "2025-07-08",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 469,
    "analyst": "Shanan"
  },
  {
    "id": "qc-865",
    "runNumber": 9,
    "date": "2025-07-20",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 455,
    "analyst": "Shanan"
  },
  {
    "id": "qc-866",
    "runNumber": 10,
    "date": "2026-06-02",
    "department": "OCM",
    "sample": "Lube Oil",
    "parameter": "Water Content D6304",
    "value": 433,
    "analyst": "Shanan"
  },
  {
    "id": "qc-988",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 233000,
    "analyst": "Angely"
  },
  {
    "id": "qc-989",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 248000,
    "analyst": "Angely"
  },
  {
    "id": "qc-990",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 263000,
    "analyst": "Angely"
  },
  {
    "id": "qc-991",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 275000,
    "analyst": "Angely"
  },
  {
    "id": "qc-992",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 287000,
    "analyst": "Angely"
  },
  {
    "id": "qc-993",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 302000,
    "analyst": "Angely"
  },
  {
    "id": "qc-994",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (A)",
    "value": 317000,
    "analyst": "Angely"
  },
  {
    "id": "qc-995",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 92000,
    "analyst": "Angely"
  },
  {
    "id": "qc-996",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 99000,
    "analyst": "Angely"
  },
  {
    "id": "qc-997",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 106000,
    "analyst": "Angely"
  },
  {
    "id": "qc-998",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 114000,
    "analyst": "Angely"
  },
  {
    "id": "qc-999",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 122000,
    "analyst": "Angely"
  },
  {
    "id": "qc-1000",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 129000,
    "analyst": "Angely"
  },
  {
    "id": "qc-1001",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (B)",
    "value": 136000,
    "analyst": "Angely"
  },
  {
    "id": "qc-1002",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 5700,
    "analyst": "Angely"
  },
  {
    "id": "qc-1003",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 6500,
    "analyst": "Angely"
  },
  {
    "id": "qc-1004",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 7300,
    "analyst": "Angely"
  },
  {
    "id": "qc-1005",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 8600,
    "analyst": "Angely"
  },
  {
    "id": "qc-1006",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 9800,
    "analyst": "Angely"
  },
  {
    "id": "qc-1007",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 10700,
    "analyst": "Angely"
  },
  {
    "id": "qc-1008",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (C)",
    "value": 11600,
    "analyst": "Angely"
  },
  {
    "id": "qc-1009",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 1450,
    "analyst": "Angely"
  },
  {
    "id": "qc-1010",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 1600,
    "analyst": "Angely"
  },
  {
    "id": "qc-1011",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 1750,
    "analyst": "Angely"
  },
  {
    "id": "qc-1012",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 1820,
    "analyst": "Angely"
  },
  {
    "id": "qc-1013",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 1900,
    "analyst": "Angely"
  },
  {
    "id": "qc-1014",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 2000,
    "analyst": "Angely"
  },
  {
    "id": "qc-1015",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (D)",
    "value": 2100,
    "analyst": "Angely"
  },
  {
    "id": "qc-1016",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 32,
    "analyst": "Angely"
  },
  {
    "id": "qc-1017",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 34,
    "analyst": "Angely"
  },
  {
    "id": "qc-1018",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 36,
    "analyst": "Angely"
  },
  {
    "id": "qc-1019",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 39,
    "analyst": "Angely"
  },
  {
    "id": "qc-1020",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 41,
    "analyst": "Angely"
  },
  {
    "id": "qc-1021",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 43,
    "analyst": "Angely"
  },
  {
    "id": "qc-1022",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (E)",
    "value": 45,
    "analyst": "Angely"
  },
  {
    "id": "qc-1023",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Cleanliness SAE 4059 E (F)",
    "value": 0,
    "analyst": "Angely"
  },
  {
    "id": "qc-1",
    "runNumber": 1,
    "date": "2026-01-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2973.17,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-2",
    "runNumber": 2,
    "date": "2026-01-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2975.29,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-3",
    "runNumber": 3,
    "date": "2026-01-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2969.23,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-4",
    "runNumber": 4,
    "date": "2026-01-27",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2974.27,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-5",
    "runNumber": 5,
    "date": "2026-01-28",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2975.28,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-6",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2973.13,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-7",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2974.26,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-8",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2972.25,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-9",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2974.17,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-10",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Klorida APHA 4500 CI-B",
    "value": 2974.29,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-11",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.049,
    "analyst": "Angely"
  },
  {
    "id": "qc-12",
    "runNumber": 2,
    "date": "2026-01-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.049,
    "analyst": "Angely"
  },
  {
    "id": "qc-13",
    "runNumber": 3,
    "date": "2026-01-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.048,
    "analyst": "Angely"
  },
  {
    "id": "qc-14",
    "runNumber": 4,
    "date": "2026-01-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.05,
    "analyst": "Angely"
  },
  {
    "id": "qc-15",
    "runNumber": 5,
    "date": "2026-01-27",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.046,
    "analyst": "Angely"
  },
  {
    "id": "qc-16",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.047,
    "analyst": "Angely"
  },
  {
    "id": "qc-17",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.048,
    "analyst": "Angely"
  },
  {
    "id": "qc-18",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.05,
    "analyst": "Angely"
  },
  {
    "id": "qc-19",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.047,
    "analyst": "Angely"
  },
  {
    "id": "qc-20",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ba APHA 3120 B",
    "value": 0.048,
    "analyst": "Angely"
  },
  {
    "id": "qc-21",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 155.3,
    "analyst": "Angely"
  },
  {
    "id": "qc-22",
    "runNumber": 2,
    "date": "2026-01-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 156,
    "analyst": "Angely"
  },
  {
    "id": "qc-23",
    "runNumber": 3,
    "date": "2026-01-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 156.5,
    "analyst": "Angely"
  },
  {
    "id": "qc-24",
    "runNumber": 4,
    "date": "2026-01-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 154,
    "analyst": "Angely"
  },
  {
    "id": "qc-25",
    "runNumber": 5,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 156.5,
    "analyst": "Angely"
  },
  {
    "id": "qc-26",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 155.3,
    "analyst": "Angely"
  },
  {
    "id": "qc-27",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 158.2,
    "analyst": "Angely"
  },
  {
    "id": "qc-28",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 154.3,
    "analyst": "Angely"
  },
  {
    "id": "qc-29",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 155.2,
    "analyst": "Angely"
  },
  {
    "id": "qc-30",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Ca APHA 3120 B",
    "value": 156.3,
    "analyst": "Angely"
  },
  {
    "id": "qc-31",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.739,
    "analyst": "Angely"
  },
  {
    "id": "qc-32",
    "runNumber": 2,
    "date": "2026-01-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.742,
    "analyst": "Angely"
  },
  {
    "id": "qc-33",
    "runNumber": 3,
    "date": "2026-01-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.748,
    "analyst": "Angely"
  },
  {
    "id": "qc-34",
    "runNumber": 4,
    "date": "2026-01-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.743,
    "analyst": "Angely"
  },
  {
    "id": "qc-35",
    "runNumber": 5,
    "date": "2026-01-27",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.739,
    "analyst": "Angely"
  },
  {
    "id": "qc-36",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.743,
    "analyst": "Angely"
  },
  {
    "id": "qc-37",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.748,
    "analyst": "Angely"
  },
  {
    "id": "qc-38",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.747,
    "analyst": "Angely"
  },
  {
    "id": "qc-39",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.749,
    "analyst": "Angely"
  },
  {
    "id": "qc-40",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Fe APHA 3120 B",
    "value": 0.748,
    "analyst": "Angely"
  },
  {
    "id": "qc-41",
    "runNumber": 1,
    "date": "2026-01-27",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.99,
    "analyst": "Angely"
  },
  {
    "id": "qc-42",
    "runNumber": 2,
    "date": "2026-01-28",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.94,
    "analyst": "Angely"
  },
  {
    "id": "qc-43",
    "runNumber": 3,
    "date": "2026-01-29",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.89,
    "analyst": "Angely"
  },
  {
    "id": "qc-44",
    "runNumber": 4,
    "date": "2026-01-30",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.87,
    "analyst": "Angely"
  },
  {
    "id": "qc-45",
    "runNumber": 5,
    "date": "2026-01-31",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.99,
    "analyst": "Angely"
  },
  {
    "id": "qc-46",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.94,
    "analyst": "Angely"
  },
  {
    "id": "qc-47",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.83,
    "analyst": "Angely"
  },
  {
    "id": "qc-48",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.84,
    "analyst": "Angely"
  },
  {
    "id": "qc-49",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.93,
    "analyst": "Angely"
  },
  {
    "id": "qc-50",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content K APHA 3120 B",
    "value": 0.99,
    "analyst": "Angely"
  },
  {
    "id": "qc-51",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 47.15,
    "analyst": "Angely"
  },
  {
    "id": "qc-52",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 47.33,
    "analyst": "Angely"
  },
  {
    "id": "qc-53",
    "runNumber": 3,
    "date": "2026-03-20",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 46.87,
    "analyst": "Angely"
  },
  {
    "id": "qc-54",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 46.9,
    "analyst": "Angely"
  },
  {
    "id": "qc-55",
    "runNumber": 5,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 46.75,
    "analyst": "Angely"
  },
  {
    "id": "qc-56",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 47.17,
    "analyst": "Angely"
  },
  {
    "id": "qc-57",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 47.05,
    "analyst": "Angely"
  },
  {
    "id": "qc-58",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 46.83,
    "analyst": "Angely"
  },
  {
    "id": "qc-59",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 47.05,
    "analyst": "Angely"
  },
  {
    "id": "qc-60",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Mg APHA 3120 B",
    "value": 46.75,
    "analyst": "Angely"
  },
  {
    "id": "qc-61",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.6,
    "analyst": "Angely"
  },
  {
    "id": "qc-62",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-63",
    "runNumber": 3,
    "date": "2026-03-20",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.1,
    "analyst": "Angely"
  },
  {
    "id": "qc-64",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.73,
    "analyst": "Angely"
  },
  {
    "id": "qc-65",
    "runNumber": 5,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.68,
    "analyst": "Angely"
  },
  {
    "id": "qc-66",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.1,
    "analyst": "Angely"
  },
  {
    "id": "qc-67",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.43,
    "analyst": "Angely"
  },
  {
    "id": "qc-68",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.46,
    "analyst": "Angely"
  },
  {
    "id": "qc-69",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-70",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Na APHA 3120 B",
    "value": 816.68,
    "analyst": "Angely"
  },
  {
    "id": "qc-71",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.104,
    "analyst": "Angely"
  },
  {
    "id": "qc-72",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.095,
    "analyst": "Angely"
  },
  {
    "id": "qc-73",
    "runNumber": 3,
    "date": "2026-03-20",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.096,
    "analyst": "Angely"
  },
  {
    "id": "qc-74",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.094,
    "analyst": "Angely"
  },
  {
    "id": "qc-75",
    "runNumber": 5,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.098,
    "analyst": "Angely"
  },
  {
    "id": "qc-76",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.101,
    "analyst": "Angely"
  },
  {
    "id": "qc-77",
    "runNumber": 7,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.096,
    "analyst": "Angely"
  },
  {
    "id": "qc-78",
    "runNumber": 8,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.098,
    "analyst": "Angely"
  },
  {
    "id": "qc-79",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.103,
    "analyst": "Angely"
  },
  {
    "id": "qc-80",
    "runNumber": 10,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.101,
    "analyst": "Angely"
  },
  {
    "id": "qc-81",
    "runNumber": 11,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.093,
    "analyst": "Angely"
  },
  {
    "id": "qc-82",
    "runNumber": 12,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Metal Content Sr APHA 3120 B",
    "value": 0.101,
    "analyst": "Angely"
  },
  {
    "id": "qc-83",
    "runNumber": 1,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.16,
    "analyst": "Tayas"
  },
  {
    "id": "qc-84",
    "runNumber": 2,
    "date": "2026-05-30",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.18,
    "analyst": "Tayas"
  },
  {
    "id": "qc-85",
    "runNumber": 3,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.16,
    "analyst": "Tayas"
  },
  {
    "id": "qc-86",
    "runNumber": 4,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.17,
    "analyst": "Tayas"
  },
  {
    "id": "qc-87",
    "runNumber": 5,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.16,
    "analyst": "Tayas"
  },
  {
    "id": "qc-88",
    "runNumber": 6,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-89",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.16,
    "analyst": "Tayas"
  },
  {
    "id": "qc-90",
    "runNumber": 8,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.17,
    "analyst": "Tayas"
  },
  {
    "id": "qc-91",
    "runNumber": 9,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.16,
    "analyst": "Tayas"
  },
  {
    "id": "qc-92",
    "runNumber": 10,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "pH ASTM D1293-18",
    "value": 6.17,
    "analyst": "Tayas"
  },
  {
    "id": "qc-936",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.74,
    "analyst": "Angely"
  },
  {
    "id": "qc-937",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.745,
    "analyst": "Angely"
  },
  {
    "id": "qc-938",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.747,
    "analyst": "Angely"
  },
  {
    "id": "qc-939",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.748,
    "analyst": "Angely"
  },
  {
    "id": "qc-940",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.75,
    "analyst": "Angely"
  },
  {
    "id": "qc-941",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.752,
    "analyst": "Angely"
  },
  {
    "id": "qc-942",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 235",
    "value": 0.756,
    "analyst": "Angely"
  },
  {
    "id": "qc-943",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.861,
    "analyst": "Angely"
  },
  {
    "id": "qc-944",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.863,
    "analyst": "Angely"
  },
  {
    "id": "qc-945",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.864,
    "analyst": "Angely"
  },
  {
    "id": "qc-946",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.865,
    "analyst": "Angely"
  },
  {
    "id": "qc-947",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.866,
    "analyst": "Angely"
  },
  {
    "id": "qc-948",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.867,
    "analyst": "Angely"
  },
  {
    "id": "qc-949",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 257",
    "value": 0.869,
    "analyst": "Angely"
  },
  {
    "id": "qc-950",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 313",
    "value": 0.291,
    "analyst": "Angely"
  },
  {
    "id": "qc-951",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 313",
    "value": 0.292,
    "analyst": "Angely"
  },
  {
    "id": "qc-952",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 313",
    "value": 0.293,
    "analyst": "Angely"
  },
  {
    "id": "qc-953",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.637,
    "analyst": "Angely"
  },
  {
    "id": "qc-954",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.638,
    "analyst": "Angely"
  },
  {
    "id": "qc-955",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.639,
    "analyst": "Angely"
  },
  {
    "id": "qc-956",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.64,
    "analyst": "Angely"
  },
  {
    "id": "qc-957",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.641,
    "analyst": "Angely"
  },
  {
    "id": "qc-958",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.642,
    "analyst": "Angely"
  },
  {
    "id": "qc-959",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 350",
    "value": 0.643,
    "analyst": "Angely"
  },
  {
    "id": "qc-960",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0675,
    "analyst": "Angely"
  },
  {
    "id": "qc-961",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0677,
    "analyst": "Angely"
  },
  {
    "id": "qc-962",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0679,
    "analyst": "Angely"
  },
  {
    "id": "qc-963",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.068,
    "analyst": "Angely"
  },
  {
    "id": "qc-964",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0681,
    "analyst": "Angely"
  },
  {
    "id": "qc-965",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0683,
    "analyst": "Angely"
  },
  {
    "id": "qc-966",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 600",
    "value": 0.0685,
    "analyst": "Angely"
  },
  {
    "id": "qc-967",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2218,
    "analyst": "Angely"
  },
  {
    "id": "qc-968",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2226,
    "analyst": "Angely"
  },
  {
    "id": "qc-969",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2234,
    "analyst": "Angely"
  },
  {
    "id": "qc-970",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.224,
    "analyst": "Angely"
  },
  {
    "id": "qc-971",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2248,
    "analyst": "Angely"
  },
  {
    "id": "qc-972",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2256,
    "analyst": "Angely"
  },
  {
    "id": "qc-973",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 650",
    "value": 0.2264,
    "analyst": "Angely"
  },
  {
    "id": "qc-974",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.521,
    "analyst": "Angely"
  },
  {
    "id": "qc-975",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.523,
    "analyst": "Angely"
  },
  {
    "id": "qc-976",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.525,
    "analyst": "Angely"
  },
  {
    "id": "qc-977",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.527,
    "analyst": "Angely"
  },
  {
    "id": "qc-978",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.529,
    "analyst": "Angely"
  },
  {
    "id": "qc-979",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.531,
    "analyst": "Angely"
  },
  {
    "id": "qc-980",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 700",
    "value": 0.533,
    "analyst": "Angely"
  },
  {
    "id": "qc-981",
    "runNumber": 1,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.808,
    "analyst": "Angely"
  },
  {
    "id": "qc-982",
    "runNumber": 2,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.812,
    "analyst": "Angely"
  },
  {
    "id": "qc-983",
    "runNumber": 3,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.815,
    "analyst": "Angely"
  },
  {
    "id": "qc-984",
    "runNumber": 4,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.817,
    "analyst": "Angely"
  },
  {
    "id": "qc-985",
    "runNumber": 5,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.819,
    "analyst": "Angely"
  },
  {
    "id": "qc-986",
    "runNumber": 6,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.822,
    "analyst": "Angely"
  },
  {
    "id": "qc-987",
    "runNumber": 7,
    "date": "2026-01-01",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spectro Wavelength 750",
    "value": 0.826,
    "analyst": "Angely"
  },
  {
    "id": "qc-93",
    "runNumber": 1,
    "date": "2026-05-22",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0094,
    "analyst": "Tayas"
  },
  {
    "id": "qc-94",
    "runNumber": 2,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0096,
    "analyst": "Tayas"
  },
  {
    "id": "qc-95",
    "runNumber": 3,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0094,
    "analyst": "Tayas"
  },
  {
    "id": "qc-96",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0376,
    "analyst": "Tayas"
  },
  {
    "id": "qc-97",
    "runNumber": 5,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0376,
    "analyst": "Tayas"
  },
  {
    "id": "qc-98",
    "runNumber": 6,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0093,
    "analyst": "Tayas"
  },
  {
    "id": "qc-99",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0096,
    "analyst": "Tayas"
  },
  {
    "id": "qc-100",
    "runNumber": 8,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0372,
    "analyst": "Tayas"
  },
  {
    "id": "qc-101",
    "runNumber": 9,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0098,
    "analyst": "Tayas"
  },
  {
    "id": "qc-102",
    "runNumber": 10,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0374,
    "analyst": "Tayas"
  },
  {
    "id": "qc-103",
    "runNumber": 11,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0378,
    "analyst": "Tayas"
  },
  {
    "id": "qc-104",
    "runNumber": 12,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0093,
    "analyst": "Tayas"
  },
  {
    "id": "qc-105",
    "runNumber": 13,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0377,
    "analyst": "Tayas"
  },
  {
    "id": "qc-106",
    "runNumber": 14,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0094,
    "analyst": "Tayas"
  },
  {
    "id": "qc-107",
    "runNumber": 15,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0376,
    "analyst": "Tayas"
  },
  {
    "id": "qc-108",
    "runNumber": 16,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0372,
    "analyst": "Tayas"
  },
  {
    "id": "qc-109",
    "runNumber": 17,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0377,
    "analyst": "Tayas"
  },
  {
    "id": "qc-110",
    "runNumber": 18,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0096,
    "analyst": "Tayas"
  },
  {
    "id": "qc-111",
    "runNumber": 19,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 0.0098,
    "analyst": "Tayas"
  },
  {
    "id": "qc-112",
    "runNumber": 20,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Spesific Gravity ASTM D1298-24",
    "value": 1.0374,
    "analyst": "Tayas"
  },
  {
    "id": "qc-113",
    "runNumber": 1,
    "date": "2026-01-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.86,
    "analyst": "Angely"
  },
  {
    "id": "qc-114",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.83,
    "analyst": "Angely"
  },
  {
    "id": "qc-115",
    "runNumber": 3,
    "date": "2026-03-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.85,
    "analyst": "Angely"
  },
  {
    "id": "qc-116",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.87,
    "analyst": "Angely"
  },
  {
    "id": "qc-117",
    "runNumber": 5,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.86,
    "analyst": "Angely"
  },
  {
    "id": "qc-118",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.83,
    "analyst": "Angely"
  },
  {
    "id": "qc-119",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.84,
    "analyst": "Angely"
  },
  {
    "id": "qc-120",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.84,
    "analyst": "Angely"
  },
  {
    "id": "qc-121",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.83,
    "analyst": "Angely"
  },
  {
    "id": "qc-122",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Sulfat APHA 4500 SO4",
    "value": 16.87,
    "analyst": "Angely"
  },
  {
    "id": "qc-123",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6910.71,
    "analyst": "Angely"
  },
  {
    "id": "qc-124",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6925.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-125",
    "runNumber": 3,
    "date": "2026-03-26",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6905.73,
    "analyst": "Angely"
  },
  {
    "id": "qc-126",
    "runNumber": 4,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6934.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-127",
    "runNumber": 5,
    "date": "2026-05-22",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6908.72,
    "analyst": "Angely"
  },
  {
    "id": "qc-128",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6944.71,
    "analyst": "Angely"
  },
  {
    "id": "qc-129",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6896.73,
    "analyst": "Angely"
  },
  {
    "id": "qc-130",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6927.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-131",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6870.73,
    "analyst": "Angely"
  },
  {
    "id": "qc-132",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Air Formasi",
    "parameter": "Total Dissolved Solid APHA 2540 C",
    "value": 6935.7,
    "analyst": "Angely"
  },
  {
    "id": "qc-152",
    "runNumber": 1,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 46.13,
    "analyst": "Tayas"
  },
  {
    "id": "qc-153",
    "runNumber": 2,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 45.86,
    "analyst": "Tayas"
  },
  {
    "id": "qc-154",
    "runNumber": 3,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 45.73,
    "analyst": "Tayas"
  },
  {
    "id": "qc-155",
    "runNumber": 4,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 45.82,
    "analyst": "Tayas"
  },
  {
    "id": "qc-156",
    "runNumber": 5,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 46.32,
    "analyst": "Tayas"
  },
  {
    "id": "qc-157",
    "runNumber": 6,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 46.18,
    "analyst": "Tayas"
  },
  {
    "id": "qc-158",
    "runNumber": 7,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 45.91,
    "analyst": "Tayas"
  },
  {
    "id": "qc-159",
    "runNumber": 8,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 46.21,
    "analyst": "Tayas"
  },
  {
    "id": "qc-160",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Amine Content",
    "value": 45.99,
    "analyst": "Tayas"
  },
  {
    "id": "qc-133",
    "runNumber": 1,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 37.9142,
    "analyst": "Adittya"
  },
  {
    "id": "qc-134",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 38.0102,
    "analyst": "Adittya"
  },
  {
    "id": "qc-135",
    "runNumber": 3,
    "date": "2026-03-20",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 37.8532,
    "analyst": "Adittya"
  },
  {
    "id": "qc-136",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 38.1112,
    "analyst": "Adittya"
  },
  {
    "id": "qc-137",
    "runNumber": 5,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 38.0332,
    "analyst": "Adittya"
  },
  {
    "id": "qc-138",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 37.9922,
    "analyst": "Adittya"
  },
  {
    "id": "qc-139",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 38.0682,
    "analyst": "Adittya"
  },
  {
    "id": "qc-140",
    "runNumber": 8,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 37.9672,
    "analyst": "Adittya"
  },
  {
    "id": "qc-141",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 37.9153,
    "analyst": "Adittya"
  },
  {
    "id": "qc-142",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Chloride Content",
    "value": 38.0125,
    "analyst": "Adittya"
  },
  {
    "id": "qc-143",
    "runNumber": 1,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 80,
    "analyst": "Adittya"
  },
  {
    "id": "qc-144",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 70,
    "analyst": "Adittya"
  },
  {
    "id": "qc-145",
    "runNumber": 3,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 80,
    "analyst": "Adittya"
  },
  {
    "id": "qc-146",
    "runNumber": 4,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 70,
    "analyst": "Adittya"
  },
  {
    "id": "qc-147",
    "runNumber": 5,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 80,
    "analyst": "Adittya"
  },
  {
    "id": "qc-148",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 90,
    "analyst": "Adittya"
  },
  {
    "id": "qc-149",
    "runNumber": 7,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 80,
    "analyst": "Adittya"
  },
  {
    "id": "qc-150",
    "runNumber": 8,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 70,
    "analyst": "Adittya"
  },
  {
    "id": "qc-151",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Foaming Tendency",
    "value": 90,
    "analyst": "Adittya"
  },
  {
    "id": "qc-161",
    "runNumber": 1,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.01,
    "analyst": "Tayas"
  },
  {
    "id": "qc-162",
    "runNumber": 2,
    "date": "2026-03-27",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-163",
    "runNumber": 3,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.01,
    "analyst": "Tayas"
  },
  {
    "id": "qc-164",
    "runNumber": 4,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-165",
    "runNumber": 5,
    "date": "2026-05-27",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.01,
    "analyst": "Tayas"
  },
  {
    "id": "qc-166",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-167",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.01,
    "analyst": "Tayas"
  },
  {
    "id": "qc-168",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-169",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-170",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Amine",
    "parameter": "Water ASTM E203-24",
    "value": 10.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-171",
    "runNumber": 1,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 12.11846235,
    "analyst": "Tayas"
  },
  {
    "id": "qc-172",
    "runNumber": 2,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 12.09936167,
    "analyst": "Tayas"
  },
  {
    "id": "qc-173",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 12.0267295,
    "analyst": "Tayas"
  },
  {
    "id": "qc-174",
    "runNumber": 4,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 11.9148103,
    "analyst": "Tayas"
  },
  {
    "id": "qc-175",
    "runNumber": 5,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 12.09795345,
    "analyst": "Tayas"
  },
  {
    "id": "qc-176",
    "runNumber": 6,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Condranson Carbon Residue ASTM D189-19",
    "value": 12.0841,
    "analyst": "Tayas"
  },
  {
    "id": "qc-177",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.7881,
    "analyst": "Tayas"
  },
  {
    "id": "qc-178",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.788,
    "analyst": "Tayas"
  },
  {
    "id": "qc-179",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.7885,
    "analyst": "Tayas"
  },
  {
    "id": "qc-180",
    "runNumber": 4,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.788,
    "analyst": "Tayas"
  },
  {
    "id": "qc-181",
    "runNumber": 5,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.7881,
    "analyst": "Tayas"
  },
  {
    "id": "qc-182",
    "runNumber": 6,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.7884,
    "analyst": "Tayas"
  },
  {
    "id": "qc-183",
    "runNumber": 7,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Density at 15",
    "value": 0.7886,
    "analyst": "Tayas"
  },
  {
    "id": "qc-184",
    "runNumber": 1,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.4299,
    "analyst": "Tayas"
  },
  {
    "id": "qc-185",
    "runNumber": 2,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.428,
    "analyst": "Tayas"
  },
  {
    "id": "qc-186",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.3982,
    "analyst": "Tayas"
  },
  {
    "id": "qc-187",
    "runNumber": 4,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.394,
    "analyst": "Tayas"
  },
  {
    "id": "qc-188",
    "runNumber": 5,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.449,
    "analyst": "Tayas"
  },
  {
    "id": "qc-189",
    "runNumber": 6,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.428,
    "analyst": "Tayas"
  },
  {
    "id": "qc-190",
    "runNumber": 7,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.431,
    "analyst": "Tayas"
  },
  {
    "id": "qc-191",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.438,
    "analyst": "Tayas"
  },
  {
    "id": "qc-192",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.435,
    "analyst": "Tayas"
  },
  {
    "id": "qc-193",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.4397,
    "analyst": "Tayas"
  },
  {
    "id": "qc-194",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1865,
    "analyst": "Tayas"
  },
  {
    "id": "qc-195",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1748,
    "analyst": "Tayas"
  },
  {
    "id": "qc-196",
    "runNumber": 3,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1785,
    "analyst": "Tayas"
  },
  {
    "id": "qc-197",
    "runNumber": 4,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1863,
    "analyst": "Tayas"
  },
  {
    "id": "qc-198",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1853,
    "analyst": "Tayas"
  },
  {
    "id": "qc-199",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1892,
    "analyst": "Tayas"
  },
  {
    "id": "qc-200",
    "runNumber": 7,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1728,
    "analyst": "Tayas"
  },
  {
    "id": "qc-201",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1872,
    "analyst": "Tayas"
  },
  {
    "id": "qc-202",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1763,
    "analyst": "Tayas"
  },
  {
    "id": "qc-203",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Avtur",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1782,
    "analyst": "Tayas"
  },
  {
    "id": "qc-926",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6276,
    "analyst": "Angely"
  },
  {
    "id": "qc-927",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6318,
    "analyst": "Angely"
  },
  {
    "id": "qc-928",
    "runNumber": 3,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6257,
    "analyst": "Angely"
  },
  {
    "id": "qc-929",
    "runNumber": 4,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6288,
    "analyst": "Angely"
  },
  {
    "id": "qc-930",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6233,
    "analyst": "Angely"
  },
  {
    "id": "qc-931",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6226,
    "analyst": "Angely"
  },
  {
    "id": "qc-932",
    "runNumber": 7,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6339,
    "analyst": "Angely"
  },
  {
    "id": "qc-933",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6459,
    "analyst": "Angely"
  },
  {
    "id": "qc-934",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6457,
    "analyst": "Angely"
  },
  {
    "id": "qc-935",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Benzoic Acid",
    "parameter": "Oxygen Bomb Calorimeter ASTM D240",
    "value": 6343,
    "analyst": "Angely"
  },
  {
    "id": "qc-303",
    "runNumber": 1,
    "date": "2026-05-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0672,
    "analyst": "Tayas"
  },
  {
    "id": "qc-304",
    "runNumber": 2,
    "date": "2026-05-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0622,
    "analyst": "Tayas"
  },
  {
    "id": "qc-305",
    "runNumber": 3,
    "date": "2026-05-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0703,
    "analyst": "Tayas"
  },
  {
    "id": "qc-306",
    "runNumber": 4,
    "date": "2026-05-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0529,
    "analyst": "Tayas"
  },
  {
    "id": "qc-307",
    "runNumber": 5,
    "date": "2026-05-08",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0888,
    "analyst": "Tayas"
  },
  {
    "id": "qc-308",
    "runNumber": 6,
    "date": "2026-05-08",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0588,
    "analyst": "Tayas"
  },
  {
    "id": "qc-309",
    "runNumber": 7,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0864,
    "analyst": "Tayas"
  },
  {
    "id": "qc-310",
    "runNumber": 8,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0755,
    "analyst": "Tayas"
  },
  {
    "id": "qc-311",
    "runNumber": 9,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0686,
    "analyst": "Tayas"
  },
  {
    "id": "qc-312",
    "runNumber": 10,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0735,
    "analyst": "Tayas"
  },
  {
    "id": "qc-214",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0489,
    "analyst": "Tayas"
  },
  {
    "id": "qc-215",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 34.99,
    "analyst": "Tayas"
  },
  {
    "id": "qc-216",
    "runNumber": 3,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0489,
    "analyst": "Tayas"
  },
  {
    "id": "qc-217",
    "runNumber": 4,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0293,
    "analyst": "Tayas"
  },
  {
    "id": "qc-218",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 34.9705,
    "analyst": "Tayas"
  },
  {
    "id": "qc-219",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 34.9901,
    "analyst": "Tayas"
  },
  {
    "id": "qc-220",
    "runNumber": 7,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0489,
    "analyst": "Tayas"
  },
  {
    "id": "qc-221",
    "runNumber": 8,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0097,
    "analyst": "Tayas"
  },
  {
    "id": "qc-222",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0489,
    "analyst": "Tayas"
  },
  {
    "id": "qc-223",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "API Gravity ASTM D1298-12b",
    "value": 35.0097,
    "analyst": "Tayas"
  },
  {
    "id": "qc-224",
    "runNumber": 1,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "value": 17.28038836,
    "analyst": "Tayas"
  },
  {
    "id": "qc-225",
    "runNumber": 2,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "value": 17.2640306,
    "analyst": "Tayas"
  },
  {
    "id": "qc-226",
    "runNumber": 3,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "value": 17.27077688,
    "analyst": "Tayas"
  },
  {
    "id": "qc-227",
    "runNumber": 4,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "value": 17.25529729,
    "analyst": "Tayas"
  },
  {
    "id": "qc-228",
    "runNumber": 5,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Condranson Carbon Residue ASTM D-189",
    "value": 17.25129729,
    "analyst": "Tayas"
  },
  {
    "id": "qc-229",
    "runNumber": 1,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -13,
    "analyst": "Tayas"
  },
  {
    "id": "qc-230",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -13,
    "analyst": "Tayas"
  },
  {
    "id": "qc-231",
    "runNumber": 3,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -14,
    "analyst": "Tayas"
  },
  {
    "id": "qc-232",
    "runNumber": 4,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -13,
    "analyst": "Tayas"
  },
  {
    "id": "qc-233",
    "runNumber": 5,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -12,
    "analyst": "Tayas"
  },
  {
    "id": "qc-234",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-235",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -13,
    "analyst": "Tayas"
  },
  {
    "id": "qc-236",
    "runNumber": 8,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-237",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Could Point ASTM D2500-17a",
    "value": -12,
    "analyst": "Tayas"
  },
  {
    "id": "qc-238",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-239",
    "runNumber": 2,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-240",
    "runNumber": 3,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.5,
    "analyst": "Tayas"
  },
  {
    "id": "qc-241",
    "runNumber": 4,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-242",
    "runNumber": 5,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-243",
    "runNumber": 6,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-244",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-245",
    "runNumber": 8,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.5,
    "analyst": "Tayas"
  },
  {
    "id": "qc-246",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-247",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Density at 15",
    "value": 849.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-248",
    "runNumber": 1,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 362,
    "analyst": "Tayas"
  },
  {
    "id": "qc-249",
    "runNumber": 2,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 363,
    "analyst": "Tayas"
  },
  {
    "id": "qc-250",
    "runNumber": 3,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 360,
    "analyst": "Tayas"
  },
  {
    "id": "qc-251",
    "runNumber": 4,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 362,
    "analyst": "Tayas"
  },
  {
    "id": "qc-252",
    "runNumber": 5,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 363,
    "analyst": "Tayas"
  },
  {
    "id": "qc-253",
    "runNumber": 6,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 362,
    "analyst": "Tayas"
  },
  {
    "id": "qc-254",
    "runNumber": 7,
    "date": "2026-05-07",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 361,
    "analyst": "Tayas"
  },
  {
    "id": "qc-255",
    "runNumber": 8,
    "date": "2026-05-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 363,
    "analyst": "Tayas"
  },
  {
    "id": "qc-256",
    "runNumber": 9,
    "date": "2026-05-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Distillation ASTM D86",
    "value": 360,
    "analyst": "Tayas"
  },
  {
    "id": "qc-257",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-258",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-259",
    "runNumber": 3,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-260",
    "runNumber": 4,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-261",
    "runNumber": 5,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-262",
    "runNumber": 6,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-263",
    "runNumber": 7,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "FAME ASTM D7371-14",
    "value": 37.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-204",
    "runNumber": 1,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 73,
    "analyst": "Tayas"
  },
  {
    "id": "qc-205",
    "runNumber": 2,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 76,
    "analyst": "Tayas"
  },
  {
    "id": "qc-206",
    "runNumber": 3,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-207",
    "runNumber": 4,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 74,
    "analyst": "Tayas"
  },
  {
    "id": "qc-208",
    "runNumber": 5,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 78,
    "analyst": "Tayas"
  },
  {
    "id": "qc-209",
    "runNumber": 6,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 76,
    "analyst": "Tayas"
  },
  {
    "id": "qc-210",
    "runNumber": 7,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-211",
    "runNumber": 8,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 78,
    "analyst": "Tayas"
  },
  {
    "id": "qc-212",
    "runNumber": 9,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 73,
    "analyst": "Tayas"
  },
  {
    "id": "qc-213",
    "runNumber": 10,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 74,
    "analyst": "Tayas"
  },
  {
    "id": "qc-264",
    "runNumber": 1,
    "date": "2025-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7845,
    "analyst": "Tayas"
  },
  {
    "id": "qc-265",
    "runNumber": 2,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.8676,
    "analyst": "Tayas"
  },
  {
    "id": "qc-266",
    "runNumber": 3,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 44.055,
    "analyst": "Tayas"
  },
  {
    "id": "qc-267",
    "runNumber": 4,
    "date": "2026-04-24",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7214,
    "analyst": "Tayas"
  },
  {
    "id": "qc-268",
    "runNumber": 5,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7373,
    "analyst": "Tayas"
  },
  {
    "id": "qc-269",
    "runNumber": 6,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.8397,
    "analyst": "Tayas"
  },
  {
    "id": "qc-270",
    "runNumber": 7,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.78,
    "analyst": "Tayas"
  },
  {
    "id": "qc-271",
    "runNumber": 8,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7015,
    "analyst": "Tayas"
  },
  {
    "id": "qc-272",
    "runNumber": 9,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7595,
    "analyst": "Tayas"
  },
  {
    "id": "qc-273",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "GHV ASTM 240-19",
    "value": 43.7825,
    "analyst": "Tayas"
  },
  {
    "id": "qc-274",
    "runNumber": 1,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-275",
    "runNumber": 2,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-276",
    "runNumber": 3,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-277",
    "runNumber": 4,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-278",
    "runNumber": 5,
    "date": "2026-05-07",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-279",
    "runNumber": 6,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-280",
    "runNumber": 7,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-281",
    "runNumber": 8,
    "date": "2026-05-26",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-282",
    "runNumber": 9,
    "date": "2026-05-26",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Pour Point ASTM D97",
    "value": 3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-283",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8496,
    "analyst": "Tayas"
  },
  {
    "id": "qc-284",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8499,
    "analyst": "Tayas"
  },
  {
    "id": "qc-285",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8497,
    "analyst": "Tayas"
  },
  {
    "id": "qc-286",
    "runNumber": 4,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8496,
    "analyst": "Tayas"
  },
  {
    "id": "qc-287",
    "runNumber": 5,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8498,
    "analyst": "Tayas"
  },
  {
    "id": "qc-288",
    "runNumber": 6,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8496,
    "analyst": "Tayas"
  },
  {
    "id": "qc-289",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.85,
    "analyst": "Tayas"
  },
  {
    "id": "qc-290",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8499,
    "analyst": "Tayas"
  },
  {
    "id": "qc-291",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8496,
    "analyst": "Tayas"
  },
  {
    "id": "qc-292",
    "runNumber": 10,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Spesific Gravity",
    "value": 0.8498,
    "analyst": "Tayas"
  },
  {
    "id": "qc-293",
    "runNumber": 1,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0053,
    "analyst": "Tayas"
  },
  {
    "id": "qc-294",
    "runNumber": 2,
    "date": "2026-04-29",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0055,
    "analyst": "Tayas"
  },
  {
    "id": "qc-295",
    "runNumber": 3,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0064,
    "analyst": "Tayas"
  },
  {
    "id": "qc-296",
    "runNumber": 4,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.006,
    "analyst": "Tayas"
  },
  {
    "id": "qc-297",
    "runNumber": 5,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0058,
    "analyst": "Tayas"
  },
  {
    "id": "qc-298",
    "runNumber": 6,
    "date": "2026-05-02",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0062,
    "analyst": "Tayas"
  },
  {
    "id": "qc-299",
    "runNumber": 7,
    "date": "2026-05-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0056,
    "analyst": "Tayas"
  },
  {
    "id": "qc-300",
    "runNumber": 8,
    "date": "2026-05-05",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0068,
    "analyst": "Tayas"
  },
  {
    "id": "qc-301",
    "runNumber": 9,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0059,
    "analyst": "Tayas"
  },
  {
    "id": "qc-302",
    "runNumber": 10,
    "date": "2026-05-06",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0063,
    "analyst": "Tayas"
  },
  {
    "id": "qc-323",
    "runNumber": 1,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.073,
    "analyst": "Tayas"
  },
  {
    "id": "qc-324",
    "runNumber": 2,
    "date": "2026-05-23",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.082,
    "analyst": "Tayas"
  },
  {
    "id": "qc-325",
    "runNumber": 3,
    "date": "2026-05-27",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.069,
    "analyst": "Tayas"
  },
  {
    "id": "qc-326",
    "runNumber": 4,
    "date": "2026-05-27",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.058,
    "analyst": "Tayas"
  },
  {
    "id": "qc-327",
    "runNumber": 5,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.064,
    "analyst": "Tayas"
  },
  {
    "id": "qc-328",
    "runNumber": 6,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.052,
    "analyst": "Tayas"
  },
  {
    "id": "qc-329",
    "runNumber": 7,
    "date": "2026-05-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.082,
    "analyst": "Tayas"
  },
  {
    "id": "qc-330",
    "runNumber": 8,
    "date": "2026-05-30",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.076,
    "analyst": "Tayas"
  },
  {
    "id": "qc-331",
    "runNumber": 9,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.066,
    "analyst": "Tayas"
  },
  {
    "id": "qc-332",
    "runNumber": 10,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Viscosity ASTM D445",
    "value": 4.073,
    "analyst": "Tayas"
  },
  {
    "id": "qc-313",
    "runNumber": 1,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 334.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-314",
    "runNumber": 2,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 348.5,
    "analyst": "Tayas"
  },
  {
    "id": "qc-315",
    "runNumber": 3,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 364,
    "analyst": "Tayas"
  },
  {
    "id": "qc-316",
    "runNumber": 4,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 386.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-317",
    "runNumber": 5,
    "date": "2026-05-19",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 316.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-318",
    "runNumber": 6,
    "date": "2026-05-19",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 363.3,
    "analyst": "Tayas"
  },
  {
    "id": "qc-319",
    "runNumber": 7,
    "date": "2026-05-19",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 311.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-320",
    "runNumber": 8,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 324.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-321",
    "runNumber": 9,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 332,
    "analyst": "Tayas"
  },
  {
    "id": "qc-322",
    "runNumber": 10,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Biodiesel B30",
    "parameter": "Water Content ASTM D6304",
    "value": 318.1,
    "analyst": "Tayas"
  },
  {
    "id": "qc-1024",
    "runNumber": 1,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "value": 48.3,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1025",
    "runNumber": 2,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "value": 48.2,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1026",
    "runNumber": 3,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "value": 48.4,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1027",
    "runNumber": 4,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "value": 48.5,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1028",
    "runNumber": 5,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 0-100% )",
    "value": 48.6,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1045",
    "runNumber": 1,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 30-100% )",
    "value": 51.1,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1046",
    "runNumber": 2,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 30-100% )",
    "value": 51.2,
    "analyst": "Iwan"
  },
  {
    "id": "qc-1047",
    "runNumber": 3,
    "date": "2026-08-03",
    "department": "Petchem",
    "sample": "Biodiesel B50",
    "parameter": "FAME Content ( FAME 30-100% )",
    "value": 51.4,
    "analyst": "Iwan"
  },
  {
    "id": "qc-425",
    "runNumber": 1,
    "date": "2025-04-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3258,
    "analyst": "Tayas"
  },
  {
    "id": "qc-426",
    "runNumber": 2,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.337,
    "analyst": "Tayas"
  },
  {
    "id": "qc-427",
    "runNumber": 3,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3298,
    "analyst": "Tayas"
  },
  {
    "id": "qc-428",
    "runNumber": 4,
    "date": "2026-04-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3309,
    "analyst": "Tayas"
  },
  {
    "id": "qc-429",
    "runNumber": 5,
    "date": "2026-04-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3344,
    "analyst": "Tayas"
  },
  {
    "id": "qc-430",
    "runNumber": 6,
    "date": "2026-04-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.309,
    "analyst": "Tayas"
  },
  {
    "id": "qc-431",
    "runNumber": 7,
    "date": "2026-04-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3221,
    "analyst": "Tayas"
  },
  {
    "id": "qc-432",
    "runNumber": 8,
    "date": "2026-04-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3128,
    "analyst": "Tayas"
  },
  {
    "id": "qc-433",
    "runNumber": 9,
    "date": "2026-04-21",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3413,
    "analyst": "Tayas"
  },
  {
    "id": "qc-434",
    "runNumber": 10,
    "date": "2026-04-21",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Acid Number ASTM D664",
    "value": 0.3439,
    "analyst": "Tayas"
  },
  {
    "id": "qc-337",
    "runNumber": 1,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6311,
    "analyst": "Tayas"
  },
  {
    "id": "qc-338",
    "runNumber": 2,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6123,
    "analyst": "Tayas"
  },
  {
    "id": "qc-339",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.65,
    "analyst": "Tayas"
  },
  {
    "id": "qc-340",
    "runNumber": 4,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6311,
    "analyst": "Tayas"
  },
  {
    "id": "qc-341",
    "runNumber": 5,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6311,
    "analyst": "Tayas"
  },
  {
    "id": "qc-342",
    "runNumber": 6,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6123,
    "analyst": "Tayas"
  },
  {
    "id": "qc-343",
    "runNumber": 7,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6311,
    "analyst": "Tayas"
  },
  {
    "id": "qc-344",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.65,
    "analyst": "Tayas"
  },
  {
    "id": "qc-345",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6311,
    "analyst": "Tayas"
  },
  {
    "id": "qc-346",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "API ASTM 1298-12b",
    "value": 31.6123,
    "analyst": "Tayas"
  },
  {
    "id": "qc-347",
    "runNumber": 1,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.249,
    "analyst": "Angely"
  },
  {
    "id": "qc-348",
    "runNumber": 2,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.244,
    "analyst": "Angely"
  },
  {
    "id": "qc-349",
    "runNumber": 3,
    "date": "2026-03-19",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.256,
    "analyst": "Angely"
  },
  {
    "id": "qc-350",
    "runNumber": 4,
    "date": "2026-04-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.267,
    "analyst": "Angely"
  },
  {
    "id": "qc-351",
    "runNumber": 5,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.249,
    "analyst": "Angely"
  },
  {
    "id": "qc-352",
    "runNumber": 6,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.246,
    "analyst": "Angely"
  },
  {
    "id": "qc-353",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.276,
    "analyst": "Angely"
  },
  {
    "id": "qc-354",
    "runNumber": 8,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.292,
    "analyst": "Angely"
  },
  {
    "id": "qc-355",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.275,
    "analyst": "Angely"
  },
  {
    "id": "qc-356",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Asphaltene ASTM D8560",
    "value": 0.253,
    "analyst": "Angely"
  },
  {
    "id": "qc-333",
    "runNumber": 1,
    "date": "2026-01-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "value": 0.075,
    "analyst": "ZN"
  },
  {
    "id": "qc-334",
    "runNumber": 2,
    "date": "2026-01-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "value": 0.1,
    "analyst": "ZN"
  },
  {
    "id": "qc-335",
    "runNumber": 3,
    "date": "2026-01-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "value": 0.15,
    "analyst": "ZN"
  },
  {
    "id": "qc-336",
    "runNumber": 4,
    "date": "2026-01-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Base Sediment & Water ASTM D4007",
    "value": 0.125,
    "analyst": "ZN"
  },
  {
    "id": "qc-357",
    "runNumber": 1,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-358",
    "runNumber": 2,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-359",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.53,
    "analyst": "Tayas"
  },
  {
    "id": "qc-360",
    "runNumber": 4,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-361",
    "runNumber": 5,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-362",
    "runNumber": 6,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-363",
    "runNumber": 7,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-364",
    "runNumber": 8,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-365",
    "runNumber": 9,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-366",
    "runNumber": 10,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Density ASTM D 1298-17",
    "value": 866.53,
    "analyst": "Tayas"
  },
  {
    "id": "qc-367",
    "runNumber": 1,
    "date": "1936-10-23",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0028,
    "analyst": "Tayas"
  },
  {
    "id": "qc-368",
    "runNumber": 2,
    "date": "2026-05-09",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0074,
    "analyst": "Tayas"
  },
  {
    "id": "qc-369",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0093,
    "analyst": "Tayas"
  },
  {
    "id": "qc-370",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0073,
    "analyst": "Tayas"
  },
  {
    "id": "qc-371",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0024,
    "analyst": "Tayas"
  },
  {
    "id": "qc-372",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0152,
    "analyst": "Tayas"
  },
  {
    "id": "qc-373",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0126,
    "analyst": "Tayas"
  },
  {
    "id": "qc-374",
    "runNumber": 8,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0028,
    "analyst": "Tayas"
  },
  {
    "id": "qc-375",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0151,
    "analyst": "Tayas"
  },
  {
    "id": "qc-376",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Gross Heating Value",
    "value": 44.0026,
    "analyst": "Tayas"
  },
  {
    "id": "qc-387",
    "runNumber": 1,
    "date": "2026-01-09",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.8,
    "analyst": "Adittya"
  },
  {
    "id": "qc-388",
    "runNumber": 2,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.3,
    "analyst": "Adittya"
  },
  {
    "id": "qc-389",
    "runNumber": 3,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.6,
    "analyst": "Adittya"
  },
  {
    "id": "qc-390",
    "runNumber": 4,
    "date": "2026-02-05",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.8,
    "analyst": "Adittya"
  },
  {
    "id": "qc-391",
    "runNumber": 5,
    "date": "2026-02-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.3,
    "analyst": "Adittya"
  },
  {
    "id": "qc-392",
    "runNumber": 6,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.4,
    "analyst": "Adittya"
  },
  {
    "id": "qc-393",
    "runNumber": 7,
    "date": "2026-02-26",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.8,
    "analyst": "Adittya"
  },
  {
    "id": "qc-394",
    "runNumber": 8,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.6,
    "analyst": "Adittya"
  },
  {
    "id": "qc-395",
    "runNumber": 9,
    "date": "2026-03-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 37,
    "analyst": "Adittya"
  },
  {
    "id": "qc-396",
    "runNumber": 10,
    "date": "2026-03-19",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Mercury ASTM D7622-20",
    "value": 36.8,
    "analyst": "Adittya"
  },
  {
    "id": "qc-377",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.39698293,
    "analyst": "Tayas"
  },
  {
    "id": "qc-378",
    "runNumber": 2,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.335438043,
    "analyst": "Tayas"
  },
  {
    "id": "qc-379",
    "runNumber": 3,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.459816074,
    "analyst": "Tayas"
  },
  {
    "id": "qc-380",
    "runNumber": 4,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.258141382,
    "analyst": "Tayas"
  },
  {
    "id": "qc-381",
    "runNumber": 5,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.337100932,
    "analyst": "Tayas"
  },
  {
    "id": "qc-382",
    "runNumber": 6,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.33743549,
    "analyst": "Tayas"
  },
  {
    "id": "qc-383",
    "runNumber": 7,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.236779795,
    "analyst": "Tayas"
  },
  {
    "id": "qc-384",
    "runNumber": 8,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.318915687,
    "analyst": "Tayas"
  },
  {
    "id": "qc-385",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.319552626,
    "analyst": "Tayas"
  },
  {
    "id": "qc-386",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Micro Carbon Residue ASTM D4530-12(2020)",
    "value": 0.39698293,
    "analyst": "Tayas"
  },
  {
    "id": "qc-397",
    "runNumber": 1,
    "date": "2016-02-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -18,
    "analyst": "Tayas"
  },
  {
    "id": "qc-398",
    "runNumber": 2,
    "date": "2026-02-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-399",
    "runNumber": 3,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -21,
    "analyst": "Tayas"
  },
  {
    "id": "qc-400",
    "runNumber": 4,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-401",
    "runNumber": 5,
    "date": "2026-02-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -21,
    "analyst": "Tayas"
  },
  {
    "id": "qc-402",
    "runNumber": 6,
    "date": "2026-02-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -15,
    "analyst": "Tayas"
  },
  {
    "id": "qc-403",
    "runNumber": 7,
    "date": "2026-02-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -18,
    "analyst": "Tayas"
  },
  {
    "id": "qc-404",
    "runNumber": 8,
    "date": "2026-02-13",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -21,
    "analyst": "Tayas"
  },
  {
    "id": "qc-405",
    "runNumber": 9,
    "date": "2026-02-13",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Pour Point ASTM D97",
    "value": -18,
    "analyst": "Tayas"
  },
  {
    "id": "qc-445",
    "runNumber": 1,
    "date": "2026-02-02",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 70.652,
    "analyst": "Tayas"
  },
  {
    "id": "qc-446",
    "runNumber": 2,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 72.253,
    "analyst": "Tayas"
  },
  {
    "id": "qc-447",
    "runNumber": 3,
    "date": "2026-04-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 69.811,
    "analyst": "Tayas"
  },
  {
    "id": "qc-448",
    "runNumber": 4,
    "date": "2026-05-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 69.318,
    "analyst": "Tayas"
  },
  {
    "id": "qc-449",
    "runNumber": 5,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 73.088,
    "analyst": "Tayas"
  },
  {
    "id": "qc-450",
    "runNumber": 6,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 70.355,
    "analyst": "Tayas"
  },
  {
    "id": "qc-451",
    "runNumber": 7,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 68.245,
    "analyst": "Tayas"
  },
  {
    "id": "qc-452",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 69.993,
    "analyst": "Tayas"
  },
  {
    "id": "qc-453",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 68.769,
    "analyst": "Tayas"
  },
  {
    "id": "qc-454",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Salt Content ASTM D3230",
    "value": 70.776,
    "analyst": "Tayas"
  },
  {
    "id": "qc-406",
    "runNumber": 1,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8674,
    "analyst": "Tayas"
  },
  {
    "id": "qc-407",
    "runNumber": 2,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8675,
    "analyst": "Tayas"
  },
  {
    "id": "qc-408",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8673,
    "analyst": "Tayas"
  },
  {
    "id": "qc-409",
    "runNumber": 4,
    "date": "2026-05-28",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8674,
    "analyst": "Tayas"
  },
  {
    "id": "qc-410",
    "runNumber": 5,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8674,
    "analyst": "Tayas"
  },
  {
    "id": "qc-411",
    "runNumber": 6,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8675,
    "analyst": "Tayas"
  },
  {
    "id": "qc-412",
    "runNumber": 7,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8674,
    "analyst": "Tayas"
  },
  {
    "id": "qc-413",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8673,
    "analyst": "Tayas"
  },
  {
    "id": "qc-414",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8674,
    "analyst": "Tayas"
  },
  {
    "id": "qc-415",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Spesific Gravity at 15°C",
    "value": 0.8675,
    "analyst": "Tayas"
  },
  {
    "id": "qc-416",
    "runNumber": 1,
    "date": "2016-02-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.43,
    "analyst": "Tayas"
  },
  {
    "id": "qc-417",
    "runNumber": 2,
    "date": "2026-02-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.455,
    "analyst": "Tayas"
  },
  {
    "id": "qc-418",
    "runNumber": 3,
    "date": "2026-02-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.458,
    "analyst": "Tayas"
  },
  {
    "id": "qc-419",
    "runNumber": 4,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.427,
    "analyst": "Tayas"
  },
  {
    "id": "qc-420",
    "runNumber": 5,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.443,
    "analyst": "Tayas"
  },
  {
    "id": "qc-421",
    "runNumber": 6,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.469,
    "analyst": "Tayas"
  },
  {
    "id": "qc-422",
    "runNumber": 7,
    "date": "2026-02-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.427,
    "analyst": "Tayas"
  },
  {
    "id": "qc-423",
    "runNumber": 8,
    "date": "2026-02-12",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.443,
    "analyst": "Tayas"
  },
  {
    "id": "qc-424",
    "runNumber": 9,
    "date": "2026-02-14",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Total Sulphur ASTM D4294",
    "value": 1.432,
    "analyst": "Tayas"
  },
  {
    "id": "qc-435",
    "runNumber": 1,
    "date": "2026-02-27",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 4.98644225,
    "analyst": "Tayas"
  },
  {
    "id": "qc-436",
    "runNumber": 2,
    "date": "2026-02-27",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.02231399,
    "analyst": "Tayas"
  },
  {
    "id": "qc-437",
    "runNumber": 3,
    "date": "2026-03-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.00807345,
    "analyst": "Tayas"
  },
  {
    "id": "qc-438",
    "runNumber": 4,
    "date": "2026-03-03",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 4.97742925,
    "analyst": "Tayas"
  },
  {
    "id": "qc-439",
    "runNumber": 5,
    "date": "2026-03-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.00527942,
    "analyst": "Tayas"
  },
  {
    "id": "qc-440",
    "runNumber": 6,
    "date": "2026-03-11",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.01501346,
    "analyst": "Tayas"
  },
  {
    "id": "qc-441",
    "runNumber": 7,
    "date": "2026-03-27",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.02141269,
    "analyst": "Tayas"
  },
  {
    "id": "qc-442",
    "runNumber": 8,
    "date": "2026-03-27",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.00807345,
    "analyst": "Tayas"
  },
  {
    "id": "qc-443",
    "runNumber": 9,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 4.97715886,
    "analyst": "Tayas"
  },
  {
    "id": "qc-444",
    "runNumber": 10,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Viscosity ASTM D445",
    "value": 5.03484206,
    "analyst": "Tayas"
  },
  {
    "id": "qc-1029",
    "runNumber": 1,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1030",
    "runNumber": 2,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48.8,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1031",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48.6,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1032",
    "runNumber": 4,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48.1,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1033",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48.5,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1034",
    "runNumber": 6,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 48.3,
    "analyst": "Aditya"
  },
  {
    "id": "qc-1035",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Crude Oil",
    "parameter": "Wax Appearance Temperature",
    "value": 49.1,
    "analyst": "Aditya"
  },
  {
    "id": "qc-545",
    "runNumber": 1,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0434,
    "analyst": "Tayas"
  },
  {
    "id": "qc-546",
    "runNumber": 2,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0617,
    "analyst": "Tayas"
  },
  {
    "id": "qc-547",
    "runNumber": 3,
    "date": "2026-03-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0602,
    "analyst": "Tayas"
  },
  {
    "id": "qc-548",
    "runNumber": 4,
    "date": "2026-03-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0724,
    "analyst": "Tayas"
  },
  {
    "id": "qc-549",
    "runNumber": 5,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0622,
    "analyst": "Tayas"
  },
  {
    "id": "qc-550",
    "runNumber": 6,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0646,
    "analyst": "Tayas"
  },
  {
    "id": "qc-551",
    "runNumber": 7,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0622,
    "analyst": "Tayas"
  },
  {
    "id": "qc-552",
    "runNumber": 8,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0778,
    "analyst": "Tayas"
  },
  {
    "id": "qc-553",
    "runNumber": 9,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.073,
    "analyst": "Tayas"
  },
  {
    "id": "qc-554",
    "runNumber": 10,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Acid Number ASTM D664",
    "value": 0.0706,
    "analyst": "Tayas"
  },
  {
    "id": "qc-455",
    "runNumber": 1,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7359,
    "analyst": "Tayas"
  },
  {
    "id": "qc-456",
    "runNumber": 2,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7749,
    "analyst": "Tayas"
  },
  {
    "id": "qc-457",
    "runNumber": 3,
    "date": "2026-05-26",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7163,
    "analyst": "Tayas"
  },
  {
    "id": "qc-458",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7359,
    "analyst": "Tayas"
  },
  {
    "id": "qc-459",
    "runNumber": 5,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7359,
    "analyst": "Tayas"
  },
  {
    "id": "qc-460",
    "runNumber": 6,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7163,
    "analyst": "Tayas"
  },
  {
    "id": "qc-461",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.6968,
    "analyst": "Tayas"
  },
  {
    "id": "qc-462",
    "runNumber": 8,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7749,
    "analyst": "Tayas"
  },
  {
    "id": "qc-463",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7359,
    "analyst": "Tayas"
  },
  {
    "id": "qc-464",
    "runNumber": 10,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "API Gravity ASTM D1298-24",
    "value": 34.7163,
    "analyst": "Tayas"
  },
  {
    "id": "qc-473",
    "runNumber": 1,
    "date": "2026-01-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -10,
    "analyst": "Tayas"
  },
  {
    "id": "qc-474",
    "runNumber": 2,
    "date": "2026-01-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -12,
    "analyst": "Tayas"
  },
  {
    "id": "qc-475",
    "runNumber": 3,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -11,
    "analyst": "Tayas"
  },
  {
    "id": "qc-476",
    "runNumber": 4,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -10,
    "analyst": "Tayas"
  },
  {
    "id": "qc-477",
    "runNumber": 5,
    "date": "2026-03-20",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -12,
    "analyst": "Tayas"
  },
  {
    "id": "qc-478",
    "runNumber": 6,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -10,
    "analyst": "Tayas"
  },
  {
    "id": "qc-479",
    "runNumber": 7,
    "date": "2026-04-28",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -11,
    "analyst": "Tayas"
  },
  {
    "id": "qc-480",
    "runNumber": 8,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -12,
    "analyst": "Tayas"
  },
  {
    "id": "qc-481",
    "runNumber": 9,
    "date": "2026-05-14",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Cloud Point ASTM D2500",
    "value": -11,
    "analyst": "Tayas"
  },
  {
    "id": "qc-465",
    "runNumber": 1,
    "date": "2026-05-27",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.09940845,
    "analyst": "Tayas"
  },
  {
    "id": "qc-466",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.10305131,
    "analyst": "Tayas"
  },
  {
    "id": "qc-467",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.11061868,
    "analyst": "Tayas"
  },
  {
    "id": "qc-468",
    "runNumber": 4,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.11828661,
    "analyst": "Tayas"
  },
  {
    "id": "qc-469",
    "runNumber": 5,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.13491767,
    "analyst": "Tayas"
  },
  {
    "id": "qc-470",
    "runNumber": 6,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.09847446,
    "analyst": "Tayas"
  },
  {
    "id": "qc-471",
    "runNumber": 7,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.10326632,
    "analyst": "Tayas"
  },
  {
    "id": "qc-472",
    "runNumber": 8,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Condranson Carbon Residue ASTM 189-06",
    "value": 12.15222014,
    "analyst": "Tayas"
  },
  {
    "id": "qc-482",
    "runNumber": 1,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-483",
    "runNumber": 2,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-484",
    "runNumber": 3,
    "date": "2026-05-26",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-485",
    "runNumber": 4,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-486",
    "runNumber": 5,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-487",
    "runNumber": 6,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-488",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-489",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.9,
    "analyst": "Tayas"
  },
  {
    "id": "qc-490",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-491",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Density at 15",
    "value": 850.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-492",
    "runNumber": 1,
    "date": "2026-01-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 328,
    "analyst": "Tayas"
  },
  {
    "id": "qc-493",
    "runNumber": 2,
    "date": "2026-01-20",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 330,
    "analyst": "Tayas"
  },
  {
    "id": "qc-494",
    "runNumber": 3,
    "date": "2026-01-28",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 331,
    "analyst": "Tayas"
  },
  {
    "id": "qc-495",
    "runNumber": 4,
    "date": "2026-01-28",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 332,
    "analyst": "Tayas"
  },
  {
    "id": "qc-496",
    "runNumber": 5,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 331,
    "analyst": "Tayas"
  },
  {
    "id": "qc-497",
    "runNumber": 6,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 328,
    "analyst": "Tayas"
  },
  {
    "id": "qc-498",
    "runNumber": 7,
    "date": "2026-02-11",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 331,
    "analyst": "Tayas"
  },
  {
    "id": "qc-499",
    "runNumber": 8,
    "date": "2026-02-14",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 329,
    "analyst": "Tayas"
  },
  {
    "id": "qc-500",
    "runNumber": 9,
    "date": "2026-02-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 332,
    "analyst": "Tayas"
  },
  {
    "id": "qc-501",
    "runNumber": 10,
    "date": "2026-02-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Distillation ASTM D86",
    "value": 330,
    "analyst": "Tayas"
  },
  {
    "id": "qc-502",
    "runNumber": 1,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 66,
    "analyst": "Tayas"
  },
  {
    "id": "qc-503",
    "runNumber": 2,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 65,
    "analyst": "Tayas"
  },
  {
    "id": "qc-504",
    "runNumber": 3,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 67,
    "analyst": "Tayas"
  },
  {
    "id": "qc-505",
    "runNumber": 4,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 64,
    "analyst": "Tayas"
  },
  {
    "id": "qc-506",
    "runNumber": 5,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 65,
    "analyst": "Tayas"
  },
  {
    "id": "qc-507",
    "runNumber": 6,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 66,
    "analyst": "Tayas"
  },
  {
    "id": "qc-508",
    "runNumber": 7,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 68,
    "analyst": "Tayas"
  },
  {
    "id": "qc-509",
    "runNumber": 8,
    "date": "2026-03-12",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Flash Point ASTM D93-Procedure A",
    "value": 67,
    "analyst": "Tayas"
  },
  {
    "id": "qc-510",
    "runNumber": 1,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.625,
    "analyst": "Tayas"
  },
  {
    "id": "qc-511",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.7951,
    "analyst": "Tayas"
  },
  {
    "id": "qc-512",
    "runNumber": 3,
    "date": "2026-02-26",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.66,
    "analyst": "Tayas"
  },
  {
    "id": "qc-513",
    "runNumber": 4,
    "date": "2026-02-26",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.885,
    "analyst": "Tayas"
  },
  {
    "id": "qc-514",
    "runNumber": 5,
    "date": "2026-02-27",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.72,
    "analyst": "Tayas"
  },
  {
    "id": "qc-515",
    "runNumber": 6,
    "date": "2026-02-27",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.65,
    "analyst": "Tayas"
  },
  {
    "id": "qc-516",
    "runNumber": 7,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.72,
    "analyst": "Tayas"
  },
  {
    "id": "qc-517",
    "runNumber": 8,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.745,
    "analyst": "Tayas"
  },
  {
    "id": "qc-518",
    "runNumber": 9,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.55,
    "analyst": "Tayas"
  },
  {
    "id": "qc-519",
    "runNumber": 10,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "GHV ASTM 240-19",
    "value": 45.645,
    "analyst": "Tayas"
  },
  {
    "id": "qc-520",
    "runNumber": 1,
    "date": "2026-01-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "value": -21,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-521",
    "runNumber": 2,
    "date": "2026-01-20",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "value": -24,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-522",
    "runNumber": 3,
    "date": "2026-01-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "value": -24,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-523",
    "runNumber": 4,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "value": -24,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-524",
    "runNumber": 5,
    "date": "2026-01-28",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Pour Point ASTM D97",
    "value": -24,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-525",
    "runNumber": 1,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8512,
    "analyst": "Tayas"
  },
  {
    "id": "qc-526",
    "runNumber": 2,
    "date": "2026-05-21",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.851,
    "analyst": "Tayas"
  },
  {
    "id": "qc-527",
    "runNumber": 3,
    "date": "2026-05-26",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8513,
    "analyst": "Tayas"
  },
  {
    "id": "qc-528",
    "runNumber": 4,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8512,
    "analyst": "Tayas"
  },
  {
    "id": "qc-529",
    "runNumber": 5,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.851,
    "analyst": "Tayas"
  },
  {
    "id": "qc-530",
    "runNumber": 6,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8512,
    "analyst": "Tayas"
  },
  {
    "id": "qc-531",
    "runNumber": 7,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8514,
    "analyst": "Tayas"
  },
  {
    "id": "qc-532",
    "runNumber": 8,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8513,
    "analyst": "Tayas"
  },
  {
    "id": "qc-533",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8513,
    "analyst": "Tayas"
  },
  {
    "id": "qc-534",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Spesific Gravity at 15",
    "value": 0.8512,
    "analyst": "Tayas"
  },
  {
    "id": "qc-535",
    "runNumber": 1,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0057,
    "analyst": "Tayas"
  },
  {
    "id": "qc-536",
    "runNumber": 2,
    "date": "2026-01-16",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0056,
    "analyst": "Tayas"
  },
  {
    "id": "qc-537",
    "runNumber": 3,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0058,
    "analyst": "Tayas"
  },
  {
    "id": "qc-538",
    "runNumber": 4,
    "date": "2026-01-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0053,
    "analyst": "Tayas"
  },
  {
    "id": "qc-539",
    "runNumber": 5,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0055,
    "analyst": "Tayas"
  },
  {
    "id": "qc-540",
    "runNumber": 6,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0056,
    "analyst": "Tayas"
  },
  {
    "id": "qc-541",
    "runNumber": 7,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0052,
    "analyst": "Tayas"
  },
  {
    "id": "qc-542",
    "runNumber": 8,
    "date": "2026-02-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0056,
    "analyst": "Tayas"
  },
  {
    "id": "qc-543",
    "runNumber": 9,
    "date": "2026-03-03",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0055,
    "analyst": "Tayas"
  },
  {
    "id": "qc-544",
    "runNumber": 10,
    "date": "2026-03-03",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.0057,
    "analyst": "Tayas"
  },
  {
    "id": "qc-555",
    "runNumber": 1,
    "date": "2026-01-22",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8752,
    "analyst": "Tayas"
  },
  {
    "id": "qc-556",
    "runNumber": 2,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8534,
    "analyst": "Tayas"
  },
  {
    "id": "qc-557",
    "runNumber": 3,
    "date": "2026-02-10",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.872,
    "analyst": "Tayas"
  },
  {
    "id": "qc-558",
    "runNumber": 4,
    "date": "2026-02-18",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8583,
    "analyst": "Tayas"
  },
  {
    "id": "qc-559",
    "runNumber": 5,
    "date": "2026-03-19",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8667,
    "analyst": "Tayas"
  },
  {
    "id": "qc-560",
    "runNumber": 6,
    "date": "2026-04-08",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8543,
    "analyst": "Tayas"
  },
  {
    "id": "qc-561",
    "runNumber": 7,
    "date": "2026-04-08",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8541,
    "analyst": "Tayas"
  },
  {
    "id": "qc-562",
    "runNumber": 8,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8667,
    "analyst": "Tayas"
  },
  {
    "id": "qc-563",
    "runNumber": 9,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8557,
    "analyst": "Tayas"
  },
  {
    "id": "qc-564",
    "runNumber": 10,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Viscosity ASTM D445",
    "value": 2.8537,
    "analyst": "Tayas"
  },
  {
    "id": "qc-565",
    "runNumber": 1,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 61.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-566",
    "runNumber": 2,
    "date": "2026-02-25",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 64.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-567",
    "runNumber": 3,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 64.4,
    "analyst": "Tayas"
  },
  {
    "id": "qc-568",
    "runNumber": 4,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 68.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-569",
    "runNumber": 5,
    "date": "2026-03-27",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 77.6,
    "analyst": "Tayas"
  },
  {
    "id": "qc-570",
    "runNumber": 6,
    "date": "2026-03-27",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 55.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-571",
    "runNumber": 7,
    "date": "2026-04-09",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 68.5,
    "analyst": "Tayas"
  },
  {
    "id": "qc-572",
    "runNumber": 8,
    "date": "2026-04-09",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 77.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-573",
    "runNumber": 9,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 75.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-574",
    "runNumber": 10,
    "date": "2026-04-30",
    "department": "Petchem",
    "sample": "Diesel Fuel",
    "parameter": "Water Content ASTM D6304",
    "value": 68,
    "analyst": "Tayas"
  },
  {
    "id": "qc-575",
    "runNumber": 1,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.727,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-576",
    "runNumber": 2,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.7276,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-577",
    "runNumber": 3,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.7268,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-578",
    "runNumber": 4,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.7273,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-579",
    "runNumber": 5,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.7273,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-580",
    "runNumber": 6,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Density at 15°c ASTM D 1298-12b",
    "value": 0.727,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-581",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "value": 156,
    "analyst": "Tayas"
  },
  {
    "id": "qc-582",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "value": 160,
    "analyst": "Tayas"
  },
  {
    "id": "qc-583",
    "runNumber": 3,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "value": 158,
    "analyst": "Tayas"
  },
  {
    "id": "qc-584",
    "runNumber": 4,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation ASTM D86",
    "value": 160,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-632",
    "runNumber": 1,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 100,
    "analyst": "Tayas"
  },
  {
    "id": "qc-633",
    "runNumber": 2,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 102,
    "analyst": "Tayas"
  },
  {
    "id": "qc-634",
    "runNumber": 3,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 97,
    "analyst": "Tayas"
  },
  {
    "id": "qc-635",
    "runNumber": 4,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 98,
    "analyst": "Tayas"
  },
  {
    "id": "qc-636",
    "runNumber": 5,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 102,
    "analyst": "Tayas"
  },
  {
    "id": "qc-637",
    "runNumber": 6,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 100,
    "analyst": "Tayas"
  },
  {
    "id": "qc-638",
    "runNumber": 7,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 99,
    "analyst": "Tayas"
  },
  {
    "id": "qc-639",
    "runNumber": 8,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 102,
    "analyst": "Tayas"
  },
  {
    "id": "qc-640",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 98,
    "analyst": "Tayas"
  },
  {
    "id": "qc-641",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Distillation IBP",
    "value": 100,
    "analyst": "Tayas"
  },
  {
    "id": "qc-642",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 30,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-643",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 20,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-644",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 30,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-645",
    "runNumber": 4,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 30,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-646",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 20,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-647",
    "runNumber": 6,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 20,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-648",
    "runNumber": 7,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 30,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-649",
    "runNumber": 8,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Foaming ASTM D892 - 18",
    "value": 30,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-585",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.386,
    "analyst": "Tayas"
  },
  {
    "id": "qc-586",
    "runNumber": 2,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.3982,
    "analyst": "Tayas"
  },
  {
    "id": "qc-587",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.431,
    "analyst": "Tayas"
  },
  {
    "id": "qc-588",
    "runNumber": 4,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.435,
    "analyst": "Tayas"
  },
  {
    "id": "qc-589",
    "runNumber": 5,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.394,
    "analyst": "Tayas"
  },
  {
    "id": "qc-590",
    "runNumber": 6,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.395,
    "analyst": "Tayas"
  },
  {
    "id": "qc-591",
    "runNumber": 7,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.428,
    "analyst": "Tayas"
  },
  {
    "id": "qc-592",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.399,
    "analyst": "Tayas"
  },
  {
    "id": "qc-593",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.396,
    "analyst": "Tayas"
  },
  {
    "id": "qc-594",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "GHV ASTM D 240-19",
    "value": 26.416,
    "analyst": "Tayas"
  },
  {
    "id": "qc-615",
    "runNumber": 1,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.4602881,
    "analyst": "Tayas"
  },
  {
    "id": "qc-616",
    "runNumber": 2,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.47415805,
    "analyst": "Tayas"
  },
  {
    "id": "qc-617",
    "runNumber": 3,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.45297375,
    "analyst": "Tayas"
  },
  {
    "id": "qc-618",
    "runNumber": 4,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.46304995,
    "analyst": "Tayas"
  },
  {
    "id": "qc-619",
    "runNumber": 5,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.452215,
    "analyst": "Tayas"
  },
  {
    "id": "qc-620",
    "runNumber": 6,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.44174425,
    "analyst": "Tayas"
  },
  {
    "id": "qc-621",
    "runNumber": 7,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Kinematic Viskositas",
    "value": 0.4428,
    "analyst": "Tayas"
  },
  {
    "id": "qc-650",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-651",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-652",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.04,
    "analyst": "Tayas"
  },
  {
    "id": "qc-653",
    "runNumber": 4,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-654",
    "runNumber": 5,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-655",
    "runNumber": 6,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.04,
    "analyst": "Tayas"
  },
  {
    "id": "qc-656",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-657",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-658",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.03,
    "analyst": "Tayas"
  },
  {
    "id": "qc-659",
    "runNumber": 10,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "pH ASTM E70-24",
    "value": 6.02,
    "analyst": "Tayas"
  },
  {
    "id": "qc-917",
    "runNumber": 1,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.84,
    "analyst": "Tayas"
  },
  {
    "id": "qc-918",
    "runNumber": 2,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.94,
    "analyst": "Tayas"
  },
  {
    "id": "qc-919",
    "runNumber": 3,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.95,
    "analyst": "Tayas"
  },
  {
    "id": "qc-920",
    "runNumber": 4,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.92,
    "analyst": "Tayas"
  },
  {
    "id": "qc-921",
    "runNumber": 5,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.86,
    "analyst": "Tayas"
  },
  {
    "id": "qc-922",
    "runNumber": 6,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 5.04,
    "analyst": "Tayas"
  },
  {
    "id": "qc-923",
    "runNumber": 7,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.88,
    "analyst": "Tayas"
  },
  {
    "id": "qc-924",
    "runNumber": 8,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 5.08,
    "analyst": "Tayas"
  },
  {
    "id": "qc-925",
    "runNumber": 9,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Shulfur Content ASTM D5453",
    "value": 4.9,
    "analyst": "Tayas"
  },
  {
    "id": "qc-605",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 44,
    "analyst": "Tayas"
  },
  {
    "id": "qc-606",
    "runNumber": 2,
    "date": "2026-06-03",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 48,
    "analyst": "Tayas"
  },
  {
    "id": "qc-607",
    "runNumber": 3,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 58,
    "analyst": "Tayas"
  },
  {
    "id": "qc-608",
    "runNumber": 4,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 46,
    "analyst": "Tayas"
  },
  {
    "id": "qc-609",
    "runNumber": 5,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 43,
    "analyst": "Tayas"
  },
  {
    "id": "qc-610",
    "runNumber": 6,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 50,
    "analyst": "Tayas"
  },
  {
    "id": "qc-611",
    "runNumber": 7,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 53,
    "analyst": "Tayas"
  },
  {
    "id": "qc-612",
    "runNumber": 8,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 53,
    "analyst": "Tayas"
  },
  {
    "id": "qc-613",
    "runNumber": 9,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 59,
    "analyst": "Tayas"
  },
  {
    "id": "qc-614",
    "runNumber": 10,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Sulfur Content ASTM D 4294-16e",
    "value": 54,
    "analyst": "Tayas"
  },
  {
    "id": "qc-595",
    "runNumber": 1,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1785,
    "analyst": "Tayas"
  },
  {
    "id": "qc-596",
    "runNumber": 2,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1863,
    "analyst": "Tayas"
  },
  {
    "id": "qc-597",
    "runNumber": 3,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1753,
    "analyst": "Tayas"
  },
  {
    "id": "qc-598",
    "runNumber": 4,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1863,
    "analyst": "Tayas"
  },
  {
    "id": "qc-599",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1853,
    "analyst": "Tayas"
  },
  {
    "id": "qc-600",
    "runNumber": 6,
    "date": "2026-06-11",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1862,
    "analyst": "Tayas"
  },
  {
    "id": "qc-601",
    "runNumber": 7,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1729,
    "analyst": "Tayas"
  },
  {
    "id": "qc-602",
    "runNumber": 8,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1789,
    "analyst": "Tayas"
  },
  {
    "id": "qc-603",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1835,
    "analyst": "Tayas"
  },
  {
    "id": "qc-604",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Total Acid Number ASTM D664-18",
    "value": 1.1867,
    "analyst": "Tayas"
  },
  {
    "id": "qc-660",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "value": 10370.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-661",
    "runNumber": 2,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "value": 10416.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-662",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "value": 10322,
    "analyst": "Tayas"
  },
  {
    "id": "qc-663",
    "runNumber": 4,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water ASTM E203-24",
    "value": 10379.1,
    "analyst": "Tayas"
  },
  {
    "id": "qc-622",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 439.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-623",
    "runNumber": 2,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 411.9,
    "analyst": "Tayas"
  },
  {
    "id": "qc-624",
    "runNumber": 3,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 494.1,
    "analyst": "Tayas"
  },
  {
    "id": "qc-625",
    "runNumber": 4,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 474.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-626",
    "runNumber": 5,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 489.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-627",
    "runNumber": 6,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 518.9,
    "analyst": "Tayas"
  },
  {
    "id": "qc-628",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 580.8,
    "analyst": "Tayas"
  },
  {
    "id": "qc-629",
    "runNumber": 8,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 465.7,
    "analyst": "Tayas"
  },
  {
    "id": "qc-630",
    "runNumber": 9,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 472.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-631",
    "runNumber": 10,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Gasoline",
    "parameter": "Water Content ASTM D6304-20",
    "value": 478.2,
    "analyst": "Tayas"
  },
  {
    "id": "qc-689",
    "runNumber": 1,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1277,
    "analyst": "Tayas"
  },
  {
    "id": "qc-690",
    "runNumber": 2,
    "date": "2026-03-06",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1352,
    "analyst": "Tayas"
  },
  {
    "id": "qc-691",
    "runNumber": 3,
    "date": "2026-03-07",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1556,
    "analyst": "Tayas"
  },
  {
    "id": "qc-692",
    "runNumber": 4,
    "date": "2026-03-07",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1539,
    "analyst": "Tayas"
  },
  {
    "id": "qc-693",
    "runNumber": 5,
    "date": "2026-03-10",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1458,
    "analyst": "Tayas"
  },
  {
    "id": "qc-694",
    "runNumber": 6,
    "date": "2026-03-10",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1484,
    "analyst": "Tayas"
  },
  {
    "id": "qc-695",
    "runNumber": 7,
    "date": "2026-03-11",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1506,
    "analyst": "Tayas"
  },
  {
    "id": "qc-696",
    "runNumber": 8,
    "date": "2026-03-12",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1532,
    "analyst": "Tayas"
  },
  {
    "id": "qc-697",
    "runNumber": 9,
    "date": "2026-03-12",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1691,
    "analyst": "Tayas"
  },
  {
    "id": "qc-698",
    "runNumber": 10,
    "date": "2026-03-13",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Acid Number ASTM D664",
    "value": 0.1201,
    "analyst": "Tayas"
  },
  {
    "id": "qc-664",
    "runNumber": 1,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "value": 17.77765439,
    "analyst": "Tayas"
  },
  {
    "id": "qc-665",
    "runNumber": 2,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "value": 17.65995439,
    "analyst": "Tayas"
  },
  {
    "id": "qc-666",
    "runNumber": 3,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "value": 17.77725439,
    "analyst": "Tayas"
  },
  {
    "id": "qc-667",
    "runNumber": 4,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "value": 17.85068085,
    "analyst": "Tayas"
  },
  {
    "id": "qc-668",
    "runNumber": 5,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Condranson Carbon Residue ASTM D189-06",
    "value": 18.16377878,
    "analyst": "Tayas"
  },
  {
    "id": "qc-669",
    "runNumber": 1,
    "date": "2026-03-25",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-670",
    "runNumber": 2,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-671",
    "runNumber": 3,
    "date": "2026-04-17",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 76,
    "analyst": "Tayas"
  },
  {
    "id": "qc-672",
    "runNumber": 4,
    "date": "2026-05-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 77,
    "analyst": "Tayas"
  },
  {
    "id": "qc-673",
    "runNumber": 5,
    "date": "2026-05-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 75,
    "analyst": "Tayas"
  },
  {
    "id": "qc-674",
    "runNumber": 6,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 76,
    "analyst": "Tayas"
  },
  {
    "id": "qc-675",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 74,
    "analyst": "Tayas"
  },
  {
    "id": "qc-676",
    "runNumber": 8,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 77,
    "analyst": "Tayas"
  },
  {
    "id": "qc-677",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 76,
    "analyst": "Tayas"
  },
  {
    "id": "qc-678",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Flash Point ASTM D-93 method B",
    "value": 74,
    "analyst": "Tayas"
  },
  {
    "id": "qc-679",
    "runNumber": 1,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.5437,
    "analyst": "Tayas"
  },
  {
    "id": "qc-680",
    "runNumber": 2,
    "date": "2026-03-04",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.5238,
    "analyst": "Tayas"
  },
  {
    "id": "qc-681",
    "runNumber": 3,
    "date": "2026-03-26",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.3567,
    "analyst": "Tayas"
  },
  {
    "id": "qc-682",
    "runNumber": 4,
    "date": "2026-03-26",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.5526,
    "analyst": "Tayas"
  },
  {
    "id": "qc-683",
    "runNumber": 5,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.3645,
    "analyst": "Tayas"
  },
  {
    "id": "qc-684",
    "runNumber": 6,
    "date": "2026-04-10",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.4426,
    "analyst": "Tayas"
  },
  {
    "id": "qc-685",
    "runNumber": 7,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.4527,
    "analyst": "Tayas"
  },
  {
    "id": "qc-686",
    "runNumber": 8,
    "date": "2026-04-23",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.5367,
    "analyst": "Tayas"
  },
  {
    "id": "qc-687",
    "runNumber": 9,
    "date": "2026-05-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.3648,
    "analyst": "Tayas"
  },
  {
    "id": "qc-688",
    "runNumber": 10,
    "date": "2026-05-15",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "GHV ASTM 240-19",
    "value": 43.4426,
    "analyst": "Tayas"
  },
  {
    "id": "qc-699",
    "runNumber": 1,
    "date": "2026-03-11",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.0297,
    "analyst": "Tayas"
  },
  {
    "id": "qc-700",
    "runNumber": 2,
    "date": "2026-03-11",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.1261,
    "analyst": "Tayas"
  },
  {
    "id": "qc-701",
    "runNumber": 3,
    "date": "2026-04-11",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.1689,
    "analyst": "Tayas"
  },
  {
    "id": "qc-702",
    "runNumber": 4,
    "date": "2026-04-11",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 12.9715,
    "analyst": "Tayas"
  },
  {
    "id": "qc-703",
    "runNumber": 5,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.1753,
    "analyst": "Tayas"
  },
  {
    "id": "qc-704",
    "runNumber": 6,
    "date": "2026-05-13",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 12.9429,
    "analyst": "Tayas"
  },
  {
    "id": "qc-705",
    "runNumber": 7,
    "date": "2026-06-07",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.0652,
    "analyst": "Tayas"
  },
  {
    "id": "qc-706",
    "runNumber": 8,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 12.9094,
    "analyst": "Tayas"
  },
  {
    "id": "qc-707",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.0641,
    "analyst": "Tayas"
  },
  {
    "id": "qc-708",
    "runNumber": 10,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Glycol",
    "parameter": "Viscosity ASTM D445",
    "value": 13.2647,
    "analyst": "Tayas"
  },
  {
    "id": "qc-709",
    "runNumber": 1,
    "date": "2026-06-02",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.2,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-710",
    "runNumber": 2,
    "date": "2026-06-05",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.4,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-711",
    "runNumber": 3,
    "date": "2026-06-09",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.8,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-712",
    "runNumber": 4,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.7,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-713",
    "runNumber": 5,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.6,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-714",
    "runNumber": 6,
    "date": "2026-06-14",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.2,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-715",
    "runNumber": 7,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.4,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-716",
    "runNumber": 8,
    "date": "2026-06-16",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.8,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-717",
    "runNumber": 9,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.6,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-718",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Distillation ASTM D86",
    "value": 172.4,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-719",
    "runNumber": 1,
    "date": "2026-06-04",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.018,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-720",
    "runNumber": 2,
    "date": "2026-06-06",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.016,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-721",
    "runNumber": 3,
    "date": "2026-06-08",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.016,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-722",
    "runNumber": 4,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.014,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-723",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.018,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-724",
    "runNumber": 6,
    "date": "2026-06-12",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.014,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-725",
    "runNumber": 7,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.018,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-726",
    "runNumber": 8,
    "date": "2026-06-13",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.016,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-727",
    "runNumber": 9,
    "date": "2026-06-15",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.018,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-728",
    "runNumber": 10,
    "date": "2026-06-17",
    "department": "Petchem",
    "sample": "Mogas",
    "parameter": "Sulphur Content ASTM D4294",
    "value": 0.014,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-1036",
    "runNumber": 1,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 996,
    "analyst": "Angely"
  },
  {
    "id": "qc-1037",
    "runNumber": 2,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 1000,
    "analyst": "Angely"
  },
  {
    "id": "qc-1038",
    "runNumber": 3,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 998,
    "analyst": "Angely"
  },
  {
    "id": "qc-1039",
    "runNumber": 4,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 997,
    "analyst": "Angely"
  },
  {
    "id": "qc-1040",
    "runNumber": 5,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 991,
    "analyst": "Angely"
  },
  {
    "id": "qc-1041",
    "runNumber": 6,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 999,
    "analyst": "Angely"
  },
  {
    "id": "qc-1042",
    "runNumber": 7,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 1001,
    "analyst": "Angely"
  },
  {
    "id": "qc-1043",
    "runNumber": 8,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 995,
    "analyst": "Angely"
  },
  {
    "id": "qc-1044",
    "runNumber": 9,
    "date": "2026-02-06",
    "department": "Petchem",
    "sample": "Standard",
    "parameter": "Water Content 1000 ppm (997 ± 12)",
    "value": 993,
    "analyst": "Angely"
  },
  {
    "id": "qc-877",
    "runNumber": 1,
    "date": "2026-04-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.301,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-878",
    "runNumber": 2,
    "date": "2026-05-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.303,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-879",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.297,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-880",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.303,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-881",
    "runNumber": 5,
    "date": "2026-06-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.3,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-882",
    "runNumber": 6,
    "date": "2026-06-07",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.303,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-883",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.299,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-884",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.299,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-885",
    "runNumber": 9,
    "date": "2026-06-12",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.301,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-886",
    "runNumber": 10,
    "date": "2026-06-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol DEG Impurities ASTM E2409-20a",
    "value": 0.298,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-887",
    "runNumber": 1,
    "date": "2026-04-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.111,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-888",
    "runNumber": 2,
    "date": "2026-05-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.109,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-889",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.107,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-890",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.107,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-891",
    "runNumber": 5,
    "date": "2026-06-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.108,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-892",
    "runNumber": 6,
    "date": "2026-06-07",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.109,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-893",
    "runNumber": 7,
    "date": "2026-06-09",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.108,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-894",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.108,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-895",
    "runNumber": 9,
    "date": "2026-06-14",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.111,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-896",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol MEG Impurites ASTM E2409-20a",
    "value": 0.109,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-897",
    "runNumber": 1,
    "date": "2026-04-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.548,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-898",
    "runNumber": 2,
    "date": "2026-05-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.546,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-899",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.545,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-900",
    "runNumber": 4,
    "date": "2026-06-08",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.55,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-901",
    "runNumber": 5,
    "date": "2026-06-10",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.547,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-902",
    "runNumber": 6,
    "date": "2026-06-11",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.55,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-903",
    "runNumber": 7,
    "date": "2026-06-12",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.552,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-904",
    "runNumber": 8,
    "date": "2026-06-15",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.553,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-905",
    "runNumber": 9,
    "date": "2026-06-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.55,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-906",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TEG Impurities ASTM E2409-20a",
    "value": 99.546,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-907",
    "runNumber": 1,
    "date": "2026-04-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.053,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-908",
    "runNumber": 2,
    "date": "2026-05-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.05,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-909",
    "runNumber": 3,
    "date": "2026-05-28",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.046,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-910",
    "runNumber": 4,
    "date": "2026-06-02",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.047,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-911",
    "runNumber": 5,
    "date": "2026-06-04",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.048,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-912",
    "runNumber": 6,
    "date": "2026-06-06",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.046,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-913",
    "runNumber": 7,
    "date": "2026-06-10",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.053,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-914",
    "runNumber": 8,
    "date": "2026-06-11",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.045,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-915",
    "runNumber": 9,
    "date": "2026-06-14",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.048,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-916",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Glycol TTEG Impurities ASTM E2409-20a",
    "value": 0.05,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-867",
    "runNumber": 1,
    "date": "2026-06-05",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1085.5,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-868",
    "runNumber": 2,
    "date": "2026-06-08",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1084.8,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-869",
    "runNumber": 3,
    "date": "2026-06-10",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1084.9,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-870",
    "runNumber": 4,
    "date": "2026-06-12",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1086.1,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-871",
    "runNumber": 5,
    "date": "2026-06-13",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1084.8,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-872",
    "runNumber": 6,
    "date": "2026-06-14",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1083.5,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-873",
    "runNumber": 7,
    "date": "2026-06-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1083.3,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-874",
    "runNumber": 8,
    "date": "2026-06-16",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1084.4,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-875",
    "runNumber": 9,
    "date": "2026-06-18",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1086.8,
    "analyst": "Analis Lab"
  },
  {
    "id": "qc-876",
    "runNumber": 10,
    "date": "2026-06-18",
    "department": "PVT",
    "sample": "Glycol",
    "parameter": "Gross Heating Value",
    "value": 1085.1,
    "analyst": "Analis Lab"
  }
];
