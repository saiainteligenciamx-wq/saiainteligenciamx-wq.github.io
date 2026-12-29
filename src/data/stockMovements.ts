export interface StockMovement {
  id: number;
  folio: string;
  /** MM/DD/YYYY, as shown in AppSheet. */
  date: string;
  /** Positive for entries, negative for exits. */
  totalPieces: number;
}

const rows: [folio: string, date: string, totalPieces: number][] = [
  // Real folios, taken from the AppSheet screenshots.
  ["MA-CD-16-12-2026-142", "12/16/2026", 60],
  ["MA-CD-15-12-2026-141", "12/15/2026", 12],
  ["MA-CD-15-12-2026-140", "12/15/2026", 3],
  ["MA-CD-12-12-2026-139", "12/12/2026", 5],
  ["MA-CD-12-12-2026-138", "12/12/2026", 18],
  ["MA-SL-11-12-2026-60", "12/11/2026", -1],
  ["MA-SL-11-12-2026-59", "12/11/2026", -18],
  ["MA-SL-11-12-2026-58", "12/11/2026", -15],
  // Made-up examples, except MA-CN-5-12-2026-466.
  ["MA-SL-10-12-2026-57", "12/10/2026", -4],
  ["MA-CD-10-12-2026-137", "12/10/2026", 24],
  ["MA-CD-9-12-2026-136", "12/9/2026", 10],
  ["MA-SL-9-12-2026-56", "12/9/2026", -2],
  ["MA-CD-8-12-2026-135", "12/8/2026", 36],
  ["MA-SL-8-12-2026-55", "12/8/2026", -7],
  ["MA-CN-5-12-2026-466", "12/5/2026", 50],
  ["MA-CN-5-12-2026-465", "12/5/2026", 15],
  ["MA-CD-4-12-2026-134", "12/4/2026", 8],
  ["MA-SL-3-12-2026-54", "12/3/2026", -12],
  ["MA-CN-2-12-2026-464", "12/2/2026", 20],
  ["MA-CD-1-12-2026-133", "12/1/2026", 6],
];

export const stockMovements: StockMovement[] = rows.map(
  ([folio, date, totalPieces], index) => ({
    id: index + 1,
    folio,
    date,
    totalPieces,
  }),
);
