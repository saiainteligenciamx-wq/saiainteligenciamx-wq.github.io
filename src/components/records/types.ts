export interface RecordField {
  label: string;
  value?: string;
  icon?: "reference" | "document" | "location" | "phone";
  /** Shows an image instead of a value. Without src, a placeholder. */
  image?: { src?: string; width: number; height?: number };
}

export interface Column {
  label: string;
  width: number;
  type?: "money" | "number";
  hasDocument?: boolean;
}
