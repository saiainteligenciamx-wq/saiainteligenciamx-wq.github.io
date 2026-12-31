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
  /** "icons": the value lists icon names, such as "location document". */
  type?: "money" | "number" | "icons";
  hasDocument?: boolean;
}
