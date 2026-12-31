interface RequisitionData {
  /** MM/DD/YYYY, as shown in AppSheet. */
  date: string;
  folioDate: string;
  name: string;
  /** Last 5 characters of the CFDI. */
  cfdi: string;
}

export interface Requisition extends RequisitionData {
  id: number;
  folio: string;
}

// PRIVACY: names and CFDI codes are in private/requisitions.json, which git
// ignores. Without that file, the list is empty.
// Only on this computer (npm run dev): a published build must never include it.
const privateData =
  (import.meta.env.DEV
    ? Object.values(
        import.meta.glob<RequisitionData[]>("./private/requisitions.json", {
          eager: true,
          import: "default",
        }),
      )[0]
    : undefined) ?? [];

export const requisitions: Requisition[] = privateData.map((item, index) => ({
  id: index + 1,
  folio: `${item.folioDate} ${item.name} ${item.cfdi}`,
  ...item,
}));
