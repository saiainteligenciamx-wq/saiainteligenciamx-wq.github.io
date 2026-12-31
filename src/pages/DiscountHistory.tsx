import { CircleChevronRight, SquarePen, Trash2 } from "lucide-react";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { discounts } from "../data/discounts";

export default function DiscountHistory() {
  return (
    <RecordWorkspace
      title="Historial de descuentos"
      records={discounts}
      getTitle={(discount) => discount.folio}
      getSearchText={(discount) => `${discount.folio} ${discount.customer}`}
      renderRow={(discount) => (
        <span className="record-information align-top">
          <strong>{discount.folio}</strong>
          <span>{discount.customer}</span>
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
          {[1, 2, 3].map((action) => (
            <button key={action} title={`Acción ${action}`}>
              <CircleChevronRight size={17} />
            </button>
          ))}
        </>
      )}
      renderDetail={(discount) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Folio", value: discount.folio },
              { label: "Nota ID", value: discount.note },
              { label: "Fecha", value: discount.date },
              { label: "Nombre", value: discount.customer },
              { label: "Descuento", value: String(discount.amount) },
            ]}
          />
        </section>
      )}
    />
  );
}
