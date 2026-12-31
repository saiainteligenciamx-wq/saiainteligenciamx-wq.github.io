import { CircleChevronRight, SquarePen, Trash2 } from "lucide-react";
import { ReadOnlyField } from "../components/records/EditDrawer";
import { FieldList, RelatedTable } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import type { Column, RecordField } from "../components/records/types";
import { payments, type Payment } from "../data/payments";
import { amount, money } from "../utils/format";

// The names ending in "…" were cut off in the screenshots.
const historyColumns: Column[] = [
  { label: "PagoArtesano-ID", width: 206 },
  { label: "Estatus del pago", width: 125, type: "number" },
  { label: "PagoArtesano", width: 207 },
  { label: "Concepto (Cambiar si…", width: 207 },
  { label: "Facturado (intro…", width: 140, type: "number" },
  { label: "Monto en deuda al proveedor…", width: 215, type: "money" },
  { label: "contador2", width: 111, type: "number" },
  { label: "Nota (en caso d…", width: 135, type: "number" },
  { label: "Origen", width: 110 },
];

const moneyOrDash = (value: number) => (value === 0 ? "$  -" : money(value));

const summary = ({ notes, status, debt, pieces }: Payment) =>
  `${notes} notas, ${status} | $${debt} | ${pieces ?? ""} piezas en tienda`;

const detailFields = (payment: Payment): RecordField[] => [
  { label: "PagoArtesano", value: payment.name },
  { label: "Estatus", value: payment.status },
  ...(payment.cuts
    ? [{ label: "Se ha pagado", value: money(payment.cuts.paidAmount) }]
    : []),
  { label: "Se debe", value: moneyOrDash(payment.debt) },
  ...(payment.cuts
    ? [
        { label: "Cortes totales", value: String(payment.cuts.total) },
        { label: "Cortes pagados", value: String(payment.cuts.paid) },
        { label: "Cortes faltantes", value: String(payment.cuts.missing) },
      ]
    : []),
  ...(payment.pieces !== undefined
    ? [{ label: "Obra en MMAPO", value: String(payment.pieces) }]
    : []),
];

function PaymentForm({ payment }: { payment: Payment }) {
  const { cuts, pieces } = payment;

  return (
    <>
      <div className="edit-field">
        <span>
          PagoArtesano<sup>*</sup>
        </span>
        <span className="edit-chip">{payment.name}</span>
      </div>
      <ReadOnlyField label="Estatus" value={payment.status} />
      {cuts && (
        <ReadOnlyField
          label="Se ha pagado"
          value={amount(cuts.paidAmount)}
          required
          isMoney
        />
      )}
      <ReadOnlyField
        label="Se debe"
        value={amount(payment.debt)}
        required
        isMoney
      />
      {cuts && (
        <>
          <ReadOnlyField
            label="Cortes totales"
            value={String(cuts.total)}
            required
          />
          <ReadOnlyField
            label="Cortes pagados"
            value={String(cuts.paid)}
            required
          />
          <ReadOnlyField
            label="Cortes faltantes"
            value={String(cuts.missing)}
            required
          />
        </>
      )}
      {pieces !== undefined && (
        <ReadOnlyField label="Obra en MMAPO" value={String(pieces)} />
      )}
      <ReadOnlyField label="Title" value={summary(payment)} />
    </>
  );
}

export default function PaymentHistory() {
  return (
    <RecordWorkspace
      title="Historial de pagos"
      records={payments}
      getTitle={(payment) => payment.name}
      getSearchText={(payment) => `${payment.name} ${summary(payment)}`}
      renderRow={(payment) => (
        <>
          <span className="record-information align-top">
            <strong>{payment.name}</strong>
            <span>{summary(payment)}</span>
          </span>
          <span className="record-price align-top">
            {moneyOrDash(payment.debt)}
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
          <button title="Acción">
            <CircleChevronRight size={17} />
          </button>
        </>
      )}
      renderDetail={(payment) => (
        <>
          <section className="detail-section">
            <FieldList fields={detailFields(payment)} />
          </section>
          <RelatedTable
            title="Related DetalleHistorialPagos"
            columns={historyColumns}
            rows={payment.history}
          />
          <section className="detail-section">
            <FieldList fields={[{ label: "Title", value: summary(payment) }]} />
          </section>
        </>
      )}
      renderEditForm={(payment) => <PaymentForm payment={payment} />}
    />
  );
}
