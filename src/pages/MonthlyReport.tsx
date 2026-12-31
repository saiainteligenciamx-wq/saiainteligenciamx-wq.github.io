import { useState } from "react";
import { CircleChevronRight, FileText, SquarePen, Trash2 } from "lucide-react";
import { ReadOnlyField } from "../components/records/EditDrawer";
import { ChoiceField, DateField } from "../components/records/EditFields";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import {
  monthlyReports,
  type MonthlyReport as Report,
} from "../data/monthlyReports";
import { amount, money } from "../utils/format";

/** 2026-11-01 -> 11/1/2026 */
const shortDate = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  return `${month}/${day}/${year}`;
};

/** Amounts in the order of the AppSheet form. Unknown ones are undefined. */
const amounts = ({ total, cost, realProfit }: Report) => [
  { label: "Da click aquí para actualizar el total", value: total },
  { label: "CostoTotal", value: cost },
  {
    label: "Utilidad según SAE",
    value: total !== undefined && cost !== undefined ? total - cost : undefined,
  },
  { label: "Utilidad real (CD completa)", value: realProfit },
];

function ReportForm({ report }: { report: Report }) {
  return (
    <>
      <ChoiceField
        label="Tienda"
        name="store"
        defaultValue={report.store}
        options={["M", "T"]}
      />
      <ReadOnlyField label="ID" value={report.name} required />
      <DateField label="Desde" name="from" defaultValue={report.from} />
      <DateField label="Hasta" name="to" defaultValue={report.to} />
      {amounts(report).map(({ label, value }) => (
        <ReadOnlyField
          key={label}
          label={label}
          value={value === undefined ? "" : amount(value)}
          isMoney
        />
      ))}
    </>
  );
}

export default function MonthlyReport() {
  // Changes are lost when leaving the page: there is no backend yet.
  const [reports, setReports] = useState(monthlyReports);

  const handleSave = (report: Report, data: FormData) => {
    const updated: Report = {
      ...report,
      store: String(data.get("store")),
      from: String(data.get("from")),
      to: String(data.get("to")),
    };
    setReports((current) =>
      current.map((other) => (other.id === report.id ? updated : other)),
    );
  };

  return (
    <RecordWorkspace
      title="Reporte Mensual"
      records={reports}
      getTitle={(report) => report.name}
      getSearchText={(report) =>
        `${report.name} ${shortDate(report.from)} ${shortDate(report.to)}`
      }
      renderRow={(report) => (
        <>
          <span className="record-information align-top">
            <strong>{report.name}</strong>
            <span>{shortDate(report.to)}</span>
          </span>
          <span className="record-price align-top">
            {shortDate(report.from)}
          </span>
        </>
      )}
      renderRowActions={(_, onEdit) => (
        <>
          <button title="Eliminar">
            <Trash2 size={17} />
          </button>
          <button title="Editar" onClick={onEdit}>
            <SquarePen size={17} />
          </button>
          <button title="Ver documento">
            <FileText size={17} />
          </button>
          <button title="Acción">
            <CircleChevronRight size={17} />
          </button>
        </>
      )}
      renderDetail={(report) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Tienda", value: report.store },
              { label: "ID", value: report.name, icon: "document" },
              { label: "Desde", value: shortDate(report.from) },
              { label: "Hasta", value: shortDate(report.to) },
              ...amounts(report).flatMap(({ label, value }) =>
                value === undefined ? [] : [{ label, value: money(value) }],
              ),
            ]}
          />
        </section>
      )}
      renderEditForm={(report) => <ReportForm report={report} />}
      onSave={handleSave}
    />
  );
}
