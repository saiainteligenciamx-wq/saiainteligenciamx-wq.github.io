import {
  CircleChevronRight,
  FileText,
  SquarePen,
  Trash2,
} from "lucide-react";
import CulturaLogo from "../components/common/CulturaLogo";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { globalInvoices } from "../data/globalInvoices";
import { money } from "../utils/format";

export default function GlobalInvoice() {
  return (
    <RecordWorkspace
      title="Factura Global (reporte diario)"
      records={globalInvoices}
      getTitle={(invoice) => invoice.name}
      getSearchText={(invoice) => `${invoice.name} ${invoice.date}`}
      renderRow={(invoice) => (
        <>
          <CulturaLogo />
          <span className="record-information align-top">
            <strong>{invoice.name}</strong>
            <span>{invoice.date}</span>
          </span>
          <span className="record-price align-top">{money(invoice.total)}</span>
        </>
      )}
      renderRowActions={() => (
        <>
          <button title="Eliminar">
            <Trash2 size={17} />
          </button>
          <button title="Editar">
            <SquarePen size={17} />
          </button>
          <button title="Acción 1">
            <CircleChevronRight size={17} />
          </button>
          <button title="Ver documento">
            <FileText size={17} />
          </button>
          <button title="Acción 2">
            <CircleChevronRight size={17} />
          </button>
        </>
      )}
      renderDetail={(invoice) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Nombre del Archivo (No mover)", value: invoice.name },
              { label: "Fechaglobal", value: invoice.date },
              ...(invoice.details ?? [
                { label: "PrecioTotal", value: money(invoice.total) },
              ]),
            ]}
          />
        </section>
      )}
    />
  );
}
