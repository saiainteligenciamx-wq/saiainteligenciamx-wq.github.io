export interface Discount {
  id: number;
  folio: string;
  note: string;
  /** YYYY-M-D, as used in the AppSheet folio. */
  date: string;
  amount: number;
  customer: string;
}

const rows: [note: string, date: string, amount: number][] = [
  // Real folios, taken from the AppSheet screenshot.
  ["7515", "2025-8-9", -10],
  ["7632", "2025-8-29", -10],
  ["7745", "2025-9-24", -10],
  ["7753", "2025-9-26", -10],
  ["7791", "2025-9-30", -10],
  ["7842", "2025-10-10", -10],
  ["7894", "2025-10-23", -10],
  // Made-up examples.
  ["7951", "2025-11-4", -10],
  ["8003", "2025-11-15", -10],
  ["8067", "2025-11-28", -10],
  ["8120", "2025-12-6", -10],
  ["8188", "2025-12-19", -10],
  ["8254", "2026-1-9", -10],
  ["8319", "2026-1-24", -10],
  ["8402", "2026-2-12", -10],
  ["8476", "2026-2-27", -10],
  ["8560", "2026-3-14", -10],
  ["8633", "2026-3-31", -10],
  ["8719", "2026-4-18", -10],
  ["8805", "2026-5-6", -10],
];

// PRIVACY: this file goes to GitHub, so customer names are examples.
// Real names must come from a backend with login.
export const discounts: Discount[] = rows.map(
  ([note, date, amount], index) => ({
    id: index + 1,
    folio: `${note}_${date}_${amount}`,
    note,
    date,
    amount,
    customer: `CLIENTE DE EJEMPLO ${index + 1}`,
  }),
);
