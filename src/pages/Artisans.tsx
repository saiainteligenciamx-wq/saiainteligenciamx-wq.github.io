import { FileText, MapPin, Phone, UserRound } from "lucide-react";
import ImageWithFallback from "../components/common/ImageWithFallback";
import { FieldList, RelatedTable } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import type { Column, RecordField } from "../components/records/types";
import { artisans, type Artisan } from "../data/artisans";

const craftColumns: Column[] = [
  {
    label:
      "Producto (escribir despues del código, ejemplo 'P0001 Máscaras de cartonería...')",
    width: 292,
  },
  { label: "Costo Total", width: 124, type: "number" },
  { label: "Movimiento No.", width: 161, type: "number" },
  { label: "Línea", width: 207 },
  { label: "Existencias", width: 126, type: "number" },
  { label: "Costo en nota", width: 137, type: "money" },
  { label: "IVA Porcentaje", width: 148 },
  { label: "Costo", width: 127, type: "money" },
];

const movementColumns: Column[] = [
  {
    label: "Folio de movimiento para reporte mensual",
    width: 262,
    hasDocument: true,
  },
  { label: "Total PZ", width: 157, type: "number" },
  { label: "Artesano", width: 207 },
  { label: "Fecha (DD-MM-AAAA)", width: 180 },
];

const basicFields = (artisan: Artisan): RecordField[] => [
  { label: "Artesano", value: artisan.name },
  ...(artisan.photo
    ? [
        {
          label: "FotoPerfil",
          image: { src: artisan.photo, width: 132, height: 177 },
        },
      ]
    : []),
  { label: "Número de proveedor de acuerdo a SAE", value: String(artisan.id) },
];

export default function Artisans() {
  return (
    <RecordWorkspace
      title="Artesanos y proveedores"
      records={artisans}
      getTitle={(artisan) => artisan.name}
      getSearchText={(artisan) => `${artisan.id} ${artisan.name}`}
      renderRow={(artisan) => (
        <>
          {artisan.photo ? (
            <ImageWithFallback
              src={artisan.photo}
              alt=""
              className="record-thumbnail"
              fallback={
                <span className="record-thumbnail thumbnail-empty">
                  <UserRound size={30} strokeWidth={1.5} />
                </span>
              }
            />
          ) : (
            <span className="record-thumbnail" />
          )}
          <span className="record-information align-top">
            <strong>{artisan.name}</strong>
            <span>{artisan.id}</span>
          </span>
        </>
      )}
      renderRowActions={(artisan) => (
        <>
          {artisan.hasPhone && (
            <button title="Llamar">
              <Phone size={17} />
            </button>
          )}
          <button title="Ver ubicación">
            <MapPin size={17} />
          </button>
          <button title="Ver cédula">
            <FileText size={17} />
          </button>
        </>
      )}
      renderDetail={(artisan) => (
        <>
          <section className="detail-section">
            <FieldList fields={artisan.fields ?? basicFields(artisan)} />
          </section>
          <RelatedTable
            title="Related Artesanías"
            columns={craftColumns}
            rows={artisan.crafts}
          />
          <RelatedTable
            title="Related Movimientos"
            columns={movementColumns}
            rows={artisan.movements}
          />
          <RelatedTable title="Related HistorialPagos" />
        </>
      )}
    />
  );
}
