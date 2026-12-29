export interface Sale {
  id: number;
  folio: string;
  store: string;
  /** MM/DD/YYYY, as shown in AppSheet. */
  date: string;
  total: number;
}

const rows: [folio: string, date: string, total: number][] = [
  // Real sales, taken from the AppSheet screenshot.
  ["11136", "12/29/2026", 412],
  ["B-5610", "12/27/2026", 302],
  ["B-5609", "12/27/2026", 3619],
  ["11135", "12/27/2026", 677],
  ["11134", "12/27/2026", 174],
  ["11133", "12/27/2026", 106],
  ["11132", "12/27/2026", 483],
  ["11131", "12/27/2026", 247],
  // Made-up examples.
  ["11130", "12/26/2026", 350],
  ["B-5608", "12/26/2026", 1280],
  ["11129", "12/26/2026", 95],
  ["11128", "12/26/2026", 720],
  ["11127", "12/24/2026", 540],
  ["B-5607", "12/24/2026", 2150],
  ["11126", "12/24/2026", 189],
  ["11125", "12/23/2026", 865],
  ["11124", "12/23/2026", 130],
  ["B-5606", "12/23/2026", 498],
  ["11123", "12/22/2026", 1045],
  ["11122", "12/22/2026", 260],
];

export const sales: Sale[] = rows.map(([folio, date, total], index) => ({
  id: index + 1,
  folio,
  store: "MMAPO",
  date,
  total,
}));
