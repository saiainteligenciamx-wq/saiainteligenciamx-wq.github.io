import { FileText, SquarePen, Trash2 } from "lucide-react";
import CulturaLogo from "../components/common/CulturaLogo";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { stockMovements } from "../data/stockMovements";

export default function StockMovements() {
  return (
    <RecordWorkspace
      title="Entradas y Salidas"
      records={stockMovements}
      getTitle={(movement) => movement.folio}
      getSearchText={(movement) => `${movement.folio} ${movement.date}`}
      renderRow={(movement) => (
        <>
          <CulturaLogo />
          <span className="record-information align-top">
            <strong>{movement.folio}</strong>
            <span>{movement.date}</span>
          </span>
          <span className="record-price align-top">{movement.totalPieces}</span>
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
          <button title="Ver documento">
            <FileText size={17} />
          </button>
        </>
      )}
      renderDetail={(movement) => (
        <section className="detail-section">
          <FieldList
            fields={[
              {
                label: "Folio de movimiento para reporte mensual",
                value: movement.folio,
                icon: "document",
              },
              { label: "Fecha", value: movement.date },
              { label: "Total PZ", value: String(movement.totalPieces) },
            ]}
          />
        </section>
      )}
    />
  );
}
