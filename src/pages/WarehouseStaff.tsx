import { useState } from "react";
import { Share2, Trash2 } from "lucide-react";
import { TextField } from "../components/records/EditFields";
import { FieldList, RelatedTable } from "../components/records/RecordDetail";
import RecordWorkspace, {
  type CardActions,
} from "../components/records/RecordWorkspace";
import type { Column } from "../components/records/types";
import { warehouses, type Warehouse } from "../data/warehouses";
import "../styles/warehouse-staff.css";

const titleColumns: Column[] = [
  { label: "Title4", width: 222 },
  { label: "Title5", width: 222 },
  { label: "Title6", width: 222 },
];

// Column names ending in "…" were cut off in the screenshots.
const craftColumns: Column[] = [
  { label: "Producto (escribir despues del código, eje…", width: 292 },
  { label: "Costo Total", width: 124, type: "number" },
  { label: "Movimiento No.", width: 150, type: "number" },
  { label: "Línea", width: 207 },
];

const contractColumns: Column[] = [
  { label: "Consecutivo", width: 130, type: "number" },
  { label: "", width: 86, type: "icons" },
  { label: "Tipo", width: 80 },
  { label: "Artesano", width: 207 },
  { label: "Beneficiario", width: 207 },
];

const noteColumns: Column[] = [
  { label: "Nota ID: (en venta nor…", width: 198, hasDocument: true },
  { label: "NUtilidadDN", width: 130, type: "money" },
  { label: "Tipo de nota: (Si venta normal->'Nota Di…", width: 271 },
  { label: "FechadeOrde…", width: 130 },
];

const invoiceColumns: Column[] = [
  { label: "Nombre del Archivo (No mover)", width: 283, hasDocument: true },
  { label: "UtilidadDNTotal", width: 156, type: "money" },
  { label: "Fechaglobal", width: 130 },
  { label: "Agregar Ventas a Mostrador (Al finalizar unicamente)", width: 207 },
  { label: "PrecioINITotal", width: 141, type: "money" },
  { label: "PrecioDNTotal", width: 142, type: "money" },
  { label: "CostoINITotal", width: 138, type: "money" },
  { label: "CostoDNTotal", width: 139, type: "money" },
  { label: "UtilidadINITotal", width: 156, type: "money" },
  ...titleColumns,
];

const reportColumns: Column[] = [
  { label: "ID", width: 245, hasDocument: true },
  { label: "Desde", width: 118 },
  { label: "Hasta", width: 118 },
  { label: "Da click aquí para actualizar el…", width: 226, type: "money" },
  { label: "TotalEFE", width: 120, type: "money" },
  { label: "TotalTarjeta", width: 128, type: "money" },
  { label: "TotalINI", width: 102, type: "money" },
  { label: "TotalDN", width: 104, type: "money" },
  { label: "TotalCD", width: 127, type: "money" },
  { label: "TotalCN", width: 127, type: "money" },
  ...titleColumns,
];

const requisitionColumns: Column[] = [
  { label: "CFDI (Completo, en el formato XXXXXXXX-…", width: 300 },
  { label: "CFDI (Solo se muestra…", width: 165 },
  { label: "ConceptoCompra", width: 207 },
  ...titleColumns,
];

const discountColumns: Column[] = [
  { label: "IDNota", width: 170 },
  { label: "Nota", width: 85 },
  { label: "Nombre", width: 207 },
  { label: "NEmpleado", width: 125 },
  { label: "Dependencia", width: 207 },
];

const paymentColumns: Column[] = [
  { label: "PagoArtesano-ID", width: 206 },
  { label: "Estatus del pago", width: 125, type: "number" },
  { label: "PagoArtesano", width: 250 },
  { label: "Concepto (Cambiar si…", width: 207 },
];

const valueOf = (warehouse: Warehouse, label: string) =>
  warehouse.fields.find((field) => field.label === label)?.value ?? "";

function WarehouseCard({
  warehouse,
  actions,
}: {
  warehouse: Warehouse;
  actions: CardActions;
}) {
  const { isSelected, onOpen, onEdit } = actions;

  return (
    <article className={`warehouse-card ${isSelected ? "selected" : ""}`}>
      <h2>
        <button onClick={onOpen} aria-current={isSelected || undefined}>
          {valueOf(warehouse, "Nombre")}
        </button>
      </h2>
      <p className="warehouse-key">{valueOf(warehouse, "Iteracion")}</p>
      <p className="warehouse-origin">{valueOf(warehouse, "Clave")}</p>
      <p className="warehouse-manager">
        {valueOf(warehouse, "Autoriza la requisición")}
      </p>
      <p className="warehouse-position">
        {valueOf(warehouse, "Cargo de quien autoriza la requisición")}
      </p>

      <footer>
        <button className="text-action">Agregar</button>
        <button className="text-action" onClick={onEdit}>
          Editar
        </button>
        <button className="icon-action" title="Eliminar">
          <Trash2 size={18} />
        </button>
        <button className="icon-action" title="Compartir">
          <Share2 size={18} />
        </button>
      </footer>
    </article>
  );
}

export default function WarehouseStaff() {
  // Changes are lost when leaving the page: there is no backend yet.
  const [items, setItems] = useState(warehouses);

  const handleSave = (warehouse: Warehouse, data: FormData) => {
    const fields = warehouse.fields.map((field, index) => ({
      ...field,
      value: String(data.get(`field-${index}`) ?? "").trim(),
    }));
    setItems((current) =>
      current.map((item) =>
        item.id === warehouse.id ? { ...item, fields } : item,
      ),
    );
  };

  return (
    <RecordWorkspace
      title="Personal Multialmacén"
      records={items}
      getTitle={(warehouse) => valueOf(warehouse, "Clave")}
      getSearchText={(warehouse) =>
        warehouse.fields.map((field) => field.value).join(" ")
      }
      renderCard={(warehouse, actions) => (
        <WarehouseCard warehouse={warehouse} actions={actions} />
      )}
      renderDetail={({ fields, tables }) => (
        <>
          <section className="detail-section">
            <FieldList fields={fields} />
          </section>
          {tables && (
            <>
              <RelatedTable
                title="Related Artesanías"
                columns={craftColumns}
                {...tables.crafts}
              />
              <RelatedTable
                title="Related Contratos"
                columns={contractColumns}
                {...tables.contracts}
              />
              <RelatedTable
                title="Related Notas"
                columns={noteColumns}
                {...tables.notes}
              />
              <RelatedTable
                title="Related FacturaGlobals"
                columns={invoiceColumns}
                hasRowArrow
                {...tables.invoices}
              />
              <RelatedTable
                title="Related Reporte Mensuals"
                columns={reportColumns}
                hasRowArrow
                {...tables.reports}
              />
              <RelatedTable
                title="Related Requisiciones"
                columns={requisitionColumns}
                hasRowArrow
                {...tables.requisitions}
              />
              <RelatedTable
                title="Related Descuentos"
                columns={discountColumns}
                {...tables.discounts}
              />
              <RelatedTable
                title="Related DetalleHistorialPagos"
                columns={paymentColumns}
                {...tables.payments}
              />
            </>
          )}
        </>
      )}
      renderEditForm={(warehouse) =>
        warehouse.fields.map((field, index) => (
          <TextField
            key={field.label}
            label={field.label}
            name={`field-${index}`}
            defaultValue={field.value}
          />
        ))
      }
      onSave={handleSave}
    />
  );
}
