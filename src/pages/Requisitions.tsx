import { FileText, SquarePen, Trash2 } from "lucide-react";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { requisitions } from "../data/requisitions";

export default function Requisitions() {
  return (
    <RecordWorkspace
      title="Requisiciones"
      records={requisitions}
      getTitle={(requisition) => requisition.folio}
      getSearchText={(requisition) =>
        `${requisition.date} ${requisition.folio}`
      }
      renderRow={(requisition) => (
        <span className="record-information align-top">
          <strong>{requisition.date}</strong>
          <span>{requisition.folio}</span>
        </span>
      )}
      renderRowActions={() => (
        <>
          <button title="Eliminar">
            <Trash2 size={17} />
          </button>
          <button title="Editar">
            <SquarePen size={17} />
          </button>
          <button title="Ver documento">
            <FileText size={17} />
          </button>
        </>
      )}
      renderDetail={(requisition) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Folio", value: requisition.folio, icon: "document" },
              { label: "Fecha", value: requisition.date },
              { label: "Artesano", value: requisition.name },
              { label: "CFDI (últimos 5 caracteres)", value: requisition.cfdi },
            ]}
          />
        </section>
      )}
    />
  );
}
