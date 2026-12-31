import type { RecordField } from "../components/records/types";

export interface GlobalInvoice {
  id: number;
  name: string;
  /** MM/DD/YYYY, as shown in AppSheet. */
  date: string;
  total: number;
  /** Only known for the invoice opened in the screenshot. */
  details?: RecordField[];
}

const rows: [name: string, date: string, total: number][] = [
  // Real invoices, taken from the AppSheet screenshot.
  ["B-5599 M 2026-12-22", "12/22/2026", 5257],
  ["B- T 2026-12-20-5598", "12/20/2026", 2500],
  ["B- T 2026-12-20-5597", "12/20/2026", 3754],
  ["B-5596 M 2026-12-20", "12/20/2026", 2677],
  ["B- T 2026-12-19-5595", "12/19/2026", 12026],
  ["B-5594 M 2026-12-19", "12/19/2026", 2064.8],
  ["B- T 2026-12-19-5593", "12/19/2026", 48074.4],
  ["B-5592 M 2026-12-18", "12/18/2026", 10564.8],
  // Made-up examples.
  ["B- T 2026-12-18-5591", "12/18/2026", 3120],
  ["B-5590 M 2026-12-17", "12/17/2026", 1845],
  ["B- T 2026-12-17-5589", "12/17/2026", 6230.4],
  ["B-5588 M 2026-12-16", "12/16/2026", 980],
  ["B- T 2026-12-16-5587", "12/16/2026", 4415],
  ["B-5586 M 2026-12-15", "12/15/2026", 2290.8],
  ["B- T 2026-12-15-5585", "12/15/2026", 7650],
  ["B-5584 M 2026-12-13", "12/13/2026", 1372],
  ["B- T 2026-12-13-5583", "12/13/2026", 5108],
  ["B-5582 M 2026-12-12", "12/12/2026", 3466.4],
  ["B- T 2026-12-12-5581", "12/12/2026", 8925],
  ["B-5580 M 2026-12-11", "12/11/2026", 1590],
];

const knownDetails: Record<string, RecordField[]> = {
  "B- T 2026-12-20-5598": [
    {
      label: "Agregar Ventas a Mostrador (Al finalizar unicamente)",
      value: "VENTAS A MOSTRADOR",
      icon: "reference",
    },
    { label: "NoDeNotas", value: "2" },
    { label: "PrecioCDTotal", value: "$ 87.00" },
    { label: "PrecioCNTotal", value: "$ 2,413.00" },
    { label: "PrecioTotal", value: "$ 2,500.00" },
    { label: "CostoCDTotal", value: "$ 66.54" },
    { label: "CostoCNTotal", value: "$ 1,856.00" },
    { label: "CostoTotal", value: "$ 1,922.54" },
    { label: "UtilidadCDTotal", value: "$ 20.46" },
    { label: "UtilidadCNTotal", value: "$ 557.00" },
  ],
};

export const globalInvoices: GlobalInvoice[] = rows.map(
  ([name, date, total], index) => ({
    id: index + 1,
    name,
    date,
    total,
    details: knownDetails[name],
  }),
);
