import { useState } from "react";
import {
  CircleChevronRight,
  Image,
  SquarePen,
  Trash2,
} from "lucide-react";
import ImageWithFallback from "../components/common/ImageWithFallback";
import { ReadOnlyField } from "../components/records/EditDrawer";
import {
  ImageField,
  NumberField,
  SelectField,
  TextField,
} from "../components/records/EditFields";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import {
  inventory,
  lines,
  movements,
  type InventoryItem,
} from "../data/inventory";
import { amount, money } from "../utils/format";

const consecutive = (item: InventoryItem) => item.id.toLocaleString("en-US");

// Assumed from the screenshots: counted pieces compared with the stock.
const percentage = ({ inWarehouse, inStore, stock }: InventoryItem) =>
  stock === 0 ? 100 : ((inWarehouse + inStore) / stock) * 100;

const status = (item: InventoryItem) =>
  percentage(item) === 100 ? "Completo" : "Incompleto";

function InventoryForm({ item }: { item: InventoryItem }) {
  return (
    <>
      <ImageField label="Imágen" src={item.image} />
      <ReadOnlyField label="Consecutivo" value={consecutive(item)} required />
      <TextField label="Producto" name="product" defaultValue={item.product} />
      <NumberField
        label="En bodega"
        name="inWarehouse"
        defaultValue={item.inWarehouse}
      />
      <NumberField
        label="En Tienda"
        name="inStore"
        defaultValue={item.inStore}
      />
      <ReadOnlyField label="Estatus-Cierre" value={status(item)} />
      <SelectField
        label="Línea"
        name="line"
        defaultValue={item.line}
        options={lines}
      />
      <TextField label="Artesano" name="artisan" defaultValue={item.artisan} />
      <SelectField
        label="Movimiento"
        name="movement"
        defaultValue={item.movement}
        options={movements}
      />
      <ReadOnlyField label="Existencias" value={String(item.stock)} />
      <NumberField
        label="Precio Final"
        name="price"
        defaultValue={item.price}
        prefix="$"
        allowDecimals
      />
      <ReadOnlyField label="Porcentaje" value={amount(percentage(item))} />
      <TextField label="Notas" name="notes" defaultValue={item.notes} />
    </>
  );
}

export default function Inventory() {
  // Changes last until the page is reloaded or closed: there is no backend yet.
  const [items, setItems] = useState(inventory);

  const handleSave = (item: InventoryItem, data: FormData) => {
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const updated: InventoryItem = {
      ...item,
      product: text("product"),
      inWarehouse: Number(text("inWarehouse")),
      inStore: Number(text("inStore")),
      line: text("line"),
      artisan: text("artisan"),
      movement: text("movement"),
      price: Number(text("price")),
      notes: text("notes"),
    };
    setItems((current) =>
      current.map((other) => (other.id === item.id ? updated : other)),
    );
  };

  return (
    <RecordWorkspace
      title="Inventario semestral"
      records={items}
      getTitle={(item) => String(item.id)}
      getSearchText={(item) =>
        `${item.id} ${consecutive(item)} ${item.product} ${item.artisan}`
      }
      renderRow={(item) => (
        <>
          {item.image ? (
            <ImageWithFallback
              src={item.image}
              alt=""
              className="record-thumbnail"
              fallback={
                <span className="record-thumbnail thumbnail-empty">
                  <Image size={26} strokeWidth={1.5} />
                </span>
              }
            />
          ) : (
            <span className="record-thumbnail" />
          )}
          <span className="record-information align-top">
            <strong>{consecutive(item)}</strong>
            <span>{item.product}</span>
          </span>
          <span className="record-price align-top">
            {amount(percentage(item))}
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
          <button title="Acción 1">
            <CircleChevronRight size={17} />
          </button>
          <button title="Acción 2">
            <CircleChevronRight size={17} />
          </button>
        </>
      )}
      renderDetail={(item) => (
        <section className="detail-section">
          {item.image && (
            <div className="detail-cover">
              <ImageWithFallback
                src={item.image}
                alt={item.product}
                fallback={
                  <span className="thumbnail-empty">
                    <Image size={48} strokeWidth={1.2} />
                  </span>
                }
              />
            </div>
          )}
          <FieldList
            fields={[
              { label: "Producto", value: item.product },
              { label: "En bodega", value: String(item.inWarehouse) },
              { label: "En Tienda", value: String(item.inStore) },
              { label: "Estatus-Cierre", value: status(item) },
              { label: "Línea", value: item.line, icon: "reference" },
              { label: "Artesano", value: item.artisan },
              { label: "Movimiento", value: item.movement },
              { label: "Existencias", value: String(item.stock) },
              { label: "Precio Final", value: money(item.price) },
              { label: "Porcentaje", value: amount(percentage(item)) },
              ...(item.notes ? [{ label: "Notas", value: item.notes }] : []),
            ]}
          />
        </section>
      )}
      renderEditForm={(item) => <InventoryForm item={item} />}
      onSave={handleSave}
    />
  );
}
