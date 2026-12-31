/** Price and cost of what was sold, by type of purchase. */
interface ProfitBreakdown {
  consignmentPrice: number;
  consignmentCost: number;
  directPrice: number;
  directCost: number;
  initialPrice: number;
  initialCost: number;
  donationPrice: number;
  donationCost: number;
}

export interface MonthlyProfit {
  id: number;
  month: string;
  /** MM/DD/YYYY, as shown in AppSheet. */
  date: string;
  price: number;
  cost: number;
  /** "Utilidad Real": price minus the cost of consignment sales only. */
  profit: number;
  /** Only known for the months whose form was in the screenshots. */
  breakdown?: ProfitBreakdown;
  hasDocument: boolean;
}

// Real data, taken from the AppSheet screenshots.
export const monthlyProfits: MonthlyProfit[] = [
  { id: 22, month: "2026 Enero", date: "1/1/2026", price: 92028, cost: 70975.68, profit: 33171.92, hasDocument: true },
  {
    id: 23,
    month: "2026 Febrero",
    date: "2/1/2026",
    price: 169836.3,
    cost: 131372.8,
    profit: 78706.18,
    hasDocument: true,
    breakdown: {
      consignmentPrice: 117855.4,
      consignmentCost: 91130.12,
      directPrice: 51980.9,
      directCost: 40242.68,
      initialPrice: 0,
      initialCost: 0,
      donationPrice: 0,
      donationCost: 0,
    },
  },
  { id: 24, month: "2026 Marzo", date: "3/1/2026", price: 141647.7, cost: 109150.65, profit: 59387.89, hasDocument: true },
  { id: 25, month: "2026 Abril", date: "4/1/2026", price: 148894.2, cost: 114543.21, profit: 64782.35, hasDocument: true },
  { id: 26, month: "2026 Mayo", date: "5/1/2026", price: 149338.3, cost: 117194.75, profit: 53277.05, hasDocument: true },
  { id: 27, month: "2026 Junio", date: "6/1/2026", price: 133889.1, cost: 103643.44, profit: 47845.46, hasDocument: true },
  { id: 28, month: "2026 Julio", date: "7/1/2026", price: 157795.02, cost: 123270.12, profit: 52109.8, hasDocument: true },
  { id: 29, month: "2026 Agosto", date: "8/1/2026", price: 126109.4, cost: 97304.98, profit: 40277.12, hasDocument: true },
  { id: 30, month: "2026 Septiembre", date: "9/1/2026", price: 115933.8, cost: 89986.34, profit: 60827.64, hasDocument: false },
  { id: 31, month: "2026 Octubre", date: "10/1/2026", price: 189454.7, cost: 146141.62, profit: 83175.5, hasDocument: false },
  { id: 32, month: "2026 Noviembre", date: "11/1/2026", price: 170408, cost: 138992.4, profit: 68604.35, hasDocument: false },
  { id: 33, month: "2026 Diciembre", date: "12/1/2026", price: 248280, cost: 202967.38, profit: 113551.9, hasDocument: false },
];
