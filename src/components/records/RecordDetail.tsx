import {
  CircleChevronRight,
  FileText,
  Image,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import ImageWithFallback from "../common/ImageWithFallback";
import type { Column, RecordField } from "./types";

const fieldIcons = {
  reference: [CircleChevronRight],
  document: [FileText],
  location: [MapPin],
  phone: [Phone, MessageCircle],
};

export function FieldList({ fields }: { fields: RecordField[] }) {
  return (
    <dl className="detail-fields">
      {fields.map((field) => (
        <div key={field.label}>
          <dt>{field.label}</dt>
          {field.image !== undefined ? (
            <dd
              className="detail-image"
              style={{ width: field.image.width, height: field.image.height }}
            >
              <ImageWithFallback
                key={field.image.src}
                src={field.image.src}
                alt={field.label}
                fallback={
                  <span className="thumbnail-empty">
                    <Image size={32} strokeWidth={1.2} />
                  </span>
                }
              />
            </dd>
          ) : (
            <dd>
              <span>{field.value}</span>
              {field.icon && (
                <span className="field-icons">
                  {fieldIcons[field.icon].map((Icon, index) => (
                    <Icon key={index} size={17} />
                  ))}
                </span>
              )}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

interface RelatedTableProps {
  title: string;
  columns?: Column[];
  rows?: string[][];
}

export function RelatedTable({ title, columns = [], rows = [] }: RelatedTableProps) {
  return (
    <section className="detail-section">
      <h3>
        {title}
        <span className="detail-count">{rows.length}</span>
      </h3>

      {rows.length === 0 ? (
        <div className="detail-empty">No items</div>
      ) : (
        <div className="detail-table-wrapper">
          <table
            style={{ width: columns.reduce((sum, c) => sum + c.width, 0) }}
          >
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.label}
                    className={column.type && "align-right"}
                    style={{ width: column.width }}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {columns.map((column, index) => (
                    <td key={column.label} className={column.hasDocument ? "document" : column.type}>
                      {column.type === "money" ? (
                        <div>
                          <span>$</span>
                          <span>{row[index]}</span>
                        </div>
                      ) : column.hasDocument ? (
                        <div>
                          <span>{row[index]}</span>
                          <FileText size={15} />
                        </div>
                      ) : (
                        row[index]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="detail-section-footer">
        {rows.length > 0 && <button>Expand</button>}
        <button>Agregar</button>
      </div>
    </section>
  );
}
