import { Image } from "lucide-react";
import ImageWithFallback from "../components/common/ImageWithFallback";
import { FieldList, RelatedTable } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import type { Column, RecordField } from "../components/records/types";
import { products, type Product } from "../data/products";

const movementColumns: Column[] = [
  { label: "DetalleOrdenEntradaID", width: 205 },
  { label: "ConsecutivoMovsD", width: 162, type: "number" },
  { label: "OrdenEntradaID", width: 176 },
  { label: "Producto", width: 207 },
  { label: "Cantidad", width: 111, type: "number" },
  { label: "Costo", width: 127, type: "money" },
  { label: "Total", width: 127, type: "money" },
];

const noteColumns: Column[] = [
  { label: "DetalleNotaID", width: 140 },
  { label: "UtilidadDN", width: 120, type: "money" },
  { label: "Nota ID", width: 101 },
  { label: "Producto", width: 207 },
  { label: "Cantidad", width: 111, type: "number" },
  { label: "PrecioFinal", width: 127, type: "money" },
  { label: "PrecioFinalTotal", width: 155, type: "money" },
  { label: "Costo", width: 127, type: "money" },
  { label: "CostoTotal", width: 127, type: "money" },
  { label: "Utilidad", width: 127, type: "money" },
  { label: "Fecha", width: 118 },
  { label: "MovimientoNota", width: 186 },
  { label: "CostoConsigna", width: 150, type: "money" },
  { label: "CostoDirecta", width: 135, type: "money" },
  { label: "UtilidadConsigna", width: 155, type: "money" },
  { label: "UtilidadDirecta", width: 148, type: "money" },
  { label: "Artesano", width: 207 },
  { label: "CostoINI", width: 109, type: "money" },
  { label: "CostoDN", width: 109, type: "money" },
  { label: "PrecioINI", width: 112, type: "money" },
  { label: "PrecioDN", width: 112, type: "money" },
  { label: "UtilidadINI", width: 120, type: "money" },
  { label: "porcentajeIVA", width: 143, type: "money" },
  { label: "countfecha", width: 120 },
];

const money = (value: number) =>
  `$ ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const summary = (product: Product) =>
  `${product.quantity} pz. | ${product.category} | ${product.artisan}`;

const basicFields = (product: Product): RecordField[] => [
  { label: "Producto", value: `${product.code} ${product.name}` },
  { label: "Artesano", value: product.artisan, icon: "reference" },
  { label: "Existencias", value: String(product.quantity) },
  { label: "Precio final", value: money(product.price) },
];

const detailFields = (product: Product): RecordField[] => [
  ...(product.fields ?? basicFields(product)),
  { label: "Imágen", image: { src: product.image, width: 320, height: 180 } },
  ...(product.extraFields ?? [{ label: "Show", value: summary(product) }]),
];

export default function Products() {
  return (
    <RecordWorkspace
      title="Productos"
      records={products}
      initialId={products[0].id}
      getTitle={(product) => `${product.code} ${product.name}`}
      getSearchText={(product) =>
        `${product.code} ${product.name} ${product.artisan}`
      }
      renderRow={(product) => (
        <>
          <ImageWithFallback
            src={product.image}
            alt=""
            className="record-thumbnail"
            fallback={
              <span className="record-thumbnail thumbnail-empty">
                <Image size={26} strokeWidth={1.5} />
              </span>
            }
          />
          <span className="record-information">
            <strong>
              {product.code} {product.name}
            </strong>
            <span>{summary(product)}</span>
          </span>
          <span className="record-price">{money(product.price)}</span>
        </>
      )}
      renderDetail={(product) => (
        <>
          <section className="detail-section">
            <FieldList fields={detailFields(product)} />
          </section>
          <RelatedTable
            title="Related DetalleMovimientos"
            columns={movementColumns}
            rows={product.movements}
          />
          <RelatedTable
            title="Related DetalleMovimientos By i"
            columns={movementColumns}
            rows={product.movements}
          />
          {product.claveCV && (
            <section className="detail-section">
              <FieldList
                fields={[{ label: "ClaveCV", value: product.claveCV }]}
              />
            </section>
          )}
          <RelatedTable
            title="Related DetalledeNotas"
            columns={noteColumns}
            rows={product.notes}
          />
          <RelatedTable title="Related DetalleFactura3s" />
          <RelatedTable title="Related Firmantes" />
        </>
      )}
    />
  );
}
