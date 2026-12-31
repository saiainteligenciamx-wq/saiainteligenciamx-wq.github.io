import { amount } from "../utils/format";

export interface Payment {
  id: number;
  name: string;
  notes: number;
  status: "CONTROL" | "POR PAGAR" | "Sin Deuda";
  debt: number;
  pieces?: number;
  cuts?: { paidAmount: number; total: number; paid: number; missing: number };
  history?: string[][];
}

// PRIVACY: this file goes to GitHub and shows debts, so the real names are in
// private/paymentNames.json, which git ignores. Without it, "ARTESANO 1" is shown.
// Only on this computer (npm run dev): a published build must never include it.
const privateNames = import.meta.env.DEV
  ? Object.values(
      import.meta.glob<Record<string, string>>("./private/paymentNames.json", {
        eager: true,
        import: "default",
      }),
    )[0]
  : undefined;

const realName = (number: number) =>
  privateNames?.[number] ?? `ARTESANO ${number}`;

const rows: Omit<Payment, "id">[] = [
  // Real amounts, taken from the AppSheet screenshots.
  { name: "MMAPO", notes: 61, status: "CONTROL", debt: 46608.8 },
  { name: realName(1), notes: 3, status: "POR PAGAR", debt: 1577.6, pieces: 21 },
  {
    name: realName(2),
    notes: 0,
    status: "Sin Deuda",
    debt: 0,
    pieces: 14,
    // Real numbers, taken from the screenshots.
    cuts: { paidAmount: 2098, total: 4, paid: 4, missing: 0 },
  },
  { name: realName(3), notes: 0, status: "Sin Deuda", debt: 0, pieces: 51 },
  { name: realName(4), notes: 0, status: "Sin Deuda", debt: 0, pieces: 105 },
  { name: realName(5), notes: 0, status: "Sin Deuda", debt: 0, pieces: 37 },
  { name: realName(6), notes: 0, status: "Sin Deuda", debt: 0, pieces: 10 },
  { name: realName(7), notes: 0, status: "Sin Deuda", debt: 0, pieces: 67 },
  { name: realName(8), notes: 2, status: "POR PAGAR", debt: 1113.6, pieces: 13 },
  // Made-up people and amounts.
  { name: "BEATRIZ OLVERA CAMPOS", notes: 0, status: "Sin Deuda", debt: 0, pieces: 42 },
  { name: "CARLOS IVAN MEDRANO RIOS", notes: 1, status: "POR PAGAR", debt: 480, pieces: 8 },
  { name: "CECILIA BARRERA LUNA", notes: 0, status: "Sin Deuda", debt: 0, pieces: 29 },
  { name: "DAVID ONTIVEROS PRADO", notes: 0, status: "Sin Deuda", debt: 0, pieces: 73 },
  { name: "ELENA QUIROZ MALDONADO", notes: 4, status: "POR PAGAR", debt: 2350.4, pieces: 36 },
  { name: "FERNANDO ARCE VILLEGAS", notes: 0, status: "Sin Deuda", debt: 0, pieces: 5 },
  { name: "GABRIELA TOVAR ESCAMILLA", notes: 0, status: "Sin Deuda", debt: 0, pieces: 18 },
  { name: "HECTOR BELTRAN OCAMPO", notes: 1, status: "POR PAGAR", debt: 725, pieces: 24 },
  { name: "IRENE SALDAÑA CORTES", notes: 0, status: "Sin Deuda", debt: 0, pieces: 60 },
  { name: "JULIAN ROBLEDO NAVA", notes: 0, status: "Sin Deuda", debt: 0, pieces: 11 },
  { name: "KARLA ESPARZA MEJIA", notes: 0, status: "Sin Deuda", debt: 0, pieces: 33 },
];

/** Made-up payment cuts: one is missing for each unpaid note. */
const exampleCuts = (row: Omit<Payment, "id">, index: number) => {
  const paid = 1 + ((index * 3) % 5);
  return {
    paidAmount: paid * (350 + index * 45),
    total: paid + row.notes,
    paid,
    missing: row.notes,
  };
};

/** One row per cut. The unpaid rows add up to the debt. */
const exampleHistory = (
  { name, debt }: Omit<Payment, "id">,
  { total, paid, missing }: NonNullable<Payment["cuts"]>,
) =>
  Array.from({ length: total }, (_, index) => {
    const isPaid = index < paid;
    const share = Math.floor((debt * 100) / missing) / 100;
    const owed =
      index === total - 1 ? debt - share * (missing - 1) : share;

    return [
      `${name}-${index + 1}`,
      isPaid ? "Pagado" : "Por pagar",
      name,
      "PRODUCTOS DE ARTES…",
      "",
      isPaid ? "-" : amount(owed),
      "1",
      "",
      "M",
    ];
  });

export const payments: Payment[] = rows.map((row, index) => {
  const id = index + 1;
  // MMAPO is the store's own control record, not an artisan.
  if (row.status === "CONTROL") return { id, ...row };

  const cuts = row.cuts ?? exampleCuts(row, index);
  return { id, ...row, cuts, history: exampleHistory(row, cuts) };
});
