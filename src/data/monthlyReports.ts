export interface MonthlyReport {
  id: number;
  name: string;
  /** M = MMAPO, T = Tlalli. */
  store: string;
  /** YYYY-MM-DD */
  from: string;
  /** YYYY-MM-DD */
  to: string;
  /** Only known for the report whose form was in the screenshots. */
  total?: number;
  cost?: number;
  /** "Utilidad real (CD completa)": its value was cut off in the screenshots. */
  realProfit?: number;
}

// Real data, taken from the AppSheet screenshots.
export const monthlyReports: MonthlyReport[] = [
  { id: 104, name: "104 Reporte Tlalli del mes 12 del 2026", store: "T", from: "2026-01-28", to: "2026-12-23" },
  { id: 103, name: "103 Reporte Tlalli del mes 12 del 2026", store: "T", from: "2026-01-28", to: "2026-12-23" },
  { id: 102, name: "102 Reporte Tlalli del mes 11 del 2026", store: "T", from: "2026-11-01", to: "2026-11-30" },
  { id: 101, name: "101 Reporte MMAPO del mes 11 del 2026", store: "M", from: "2026-11-01", to: "2026-11-30", total: 85243.2, cost: 66639.84 },
  { id: 100, name: "100 Reporte Tlalli del mes 11 del 2026", store: "T", from: "2026-01-01", to: "2026-11-17" },
  { id: 99, name: "99 Reporte Tlalli del mes 10 del 2026", store: "T", from: "2026-10-01", to: "2026-10-31" },
  { id: 98, name: "98 Reporte Tlalli del mes 10 del 2026", store: "T", from: "2026-10-01", to: "2026-10-31" },
  { id: 97, name: "97 Reporte MMAPO del mes 10 del 2026", store: "M", from: "2026-10-01", to: "2026-10-31" },
];
