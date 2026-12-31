import { FileText, SquarePen, Trash2 } from "lucide-react";
import { ReadOnlyField } from "../components/records/EditDrawer";
import { ChoiceField } from "../components/records/EditFields";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import {
  monthlyProfits,
  type MonthlyProfit as Profit,
} from "../data/monthlyProfits";
import { amount, money } from "../utils/format";

const title = (item: Profit) => `${item.id} ${item.month}`;

const summary = (item: Profit) =>
  `P: $${item.price} | C: $${item.cost} | U: $${item.profit}`;

const dateParts = ({ date }: Profit) => {
  const [month, day, year] = date.split("/");
  return { month, year, MM: month.padStart(2, "0"), DD: day.padStart(2, "0") };
};

const dateCode = (item: Profit) => {
  const { month, year } = dateParts(item);
  return `${year}${month}`;
};

/** Amounts in the order of the AppSheet form. Unknown ones are undefined. */
const amounts = (item: Profit): { label: string; value?: number }[] => {
  const { price, cost, profit, breakdown } = item;
  return [
    { label: "Precio Total (Lo vendido al público)", value: price },
    {
      label:
        "Costo Total (Lo que le cuesta al MMAPO adquir las obras y que debería pagarse al artesano, contempla INI, DN, CD y CN)",
      value: cost,
    },
    {
      label:
        "Utilidad Compuesta (lo que resulta de restar costo total al precio total, resultado de guardar lo que se deberá pagar al artesano, sin embargo se contempla que se debe todo INI, DN, CD y CN)",
      value: price - cost,
    },
    {
      label:
        "Utilidad Real (el resultado de restar el costo de CN al Precio Total, esta sería la utilidad real ya que INI, DN y CD ya están pagadas)",
      value: profit,
    },
    {
      label: "Precio vendido por Consignación",
      value: breakdown?.consignmentPrice,
    },
    {
      // Follows from the definition of Utilidad Real.
      label: "Costo vendido por Consignación",
      value: breakdown?.consignmentCost ?? price - profit,
    },
    {
      label: "Precio vendido por Compra Directa",
      value: breakdown?.directPrice,
    },
    { label: "Costo vendido por Compra Directa", value: breakdown?.directCost },
    { label: "Precio vendido por Inv. Inical", value: breakdown?.initialPrice },
    { label: "Costo vendido por Inv. Inical", value: breakdown?.initialCost },
    { label: "Precio vendido por Donaciones", value: breakdown?.donationPrice },
    { label: "Costo vendido por Donaciones", value: breakdown?.donationCost },
  ];
};

function ProfitForm({ item }: { item: Profit }) {
  const { year, MM, DD } = dateParts(item);

  return (
    <>
      <ChoiceField label="Print" name="print" options={["Print"]} />
      <ReadOnlyField
        label="Fecha"
        value={`${DD}/${MM}/${year}`}
        required
        isDate
      />
      <ReadOnlyField label="Código de fecha" value={dateCode(item)} required />
      {amounts(item).map(({ label, value }) => (
        <ReadOnlyField
          key={label}
          label={label}
          value={value === undefined ? "" : amount(value)}
          required
          isMoney
        />
      ))}
    </>
  );
}

export default function MonthlyProfit() {
  return (
    <RecordWorkspace
      title="Utilidad Mensual"
      records={monthlyProfits}
      getTitle={title}
      getEditTitle={(item) => {
        const { year, MM, DD } = dateParts(item);
        return `${MM}/${DD}/${year}`;
      }}
      getSearchText={(item) => `${title(item)} ${item.date} ${summary(item)}`}
      renderRow={(item) => (
        <>
          <span className="record-information align-top">
            <strong>{title(item)}</strong>
            <span>{summary(item)}</span>
          </span>
          <span className="record-price align-top">{item.date}</span>
        </>
      )}
      renderRowActions={(item, onEdit) => (
        <>
          <button title="Eliminar">
            <Trash2 size={17} />
          </button>
          <button title="Editar" onClick={onEdit}>
            <SquarePen size={17} />
          </button>
          {item.hasDocument && (
            <button title="Ver documento">
              <FileText size={17} />
            </button>
          )}
        </>
      )}
      renderDetail={(item) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Mes", value: item.month },
              { label: "Fecha", value: item.date },
              { label: "Código de fecha", value: dateCode(item) },
              ...amounts(item).flatMap(({ label, value }) =>
                value === undefined ? [] : [{ label, value: money(value) }],
              ),
            ]}
          />
        </section>
      )}
      renderEditForm={(item) => <ProfitForm item={item} />}
    />
  );
}
