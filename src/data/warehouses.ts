export interface WarehouseTable {
  /** Number of records in AppSheet. Only some of the rows are loaded. */
  total: number;
  rows: string[][];
}

type TableName =
  | "crafts"
  | "contracts"
  | "notes"
  | "invoices"
  | "reports"
  | "requisitions"
  | "discounts"
  | "payments";

interface WarehouseData {
  fields: { label: string; value: string }[];
  tables?: Record<TableName, WarehouseTable>;
}

export interface Warehouse extends WarehouseData {
  id: number;
}

// PRIVACY: names, employee numbers and CFDI codes are in private/warehouses.json,
// which git ignores. Without that file, only this basic data is shown.
const basicData: Record<string, WarehouseData> = {
  "1": {
    fields: [
      { label: "Clave", value: "M" },
      { label: "Iteracion", value: "MMAPOM" },
      { label: "Nombre", value: "MMAPO" },
    ],
  },
  "2": {
    fields: [
      { label: "Clave", value: "T" },
      { label: "Iteracion", value: "TLALLI" },
      { label: "Nombre", value: "Tlalli" },
    ],
  },
};

// Only on this computer (npm run dev): a published build must never include it.
const privateData = import.meta.env.DEV
  ? Object.values(
      import.meta.glob<Record<string, WarehouseData>>(
        "./private/warehouses.json",
        { eager: true, import: "default" },
      ),
    )[0]
  : undefined;

export const warehouses: Warehouse[] = Object.entries(
  privateData ?? basicData,
).map(([id, data]) => ({ id: Number(id), ...data }));
