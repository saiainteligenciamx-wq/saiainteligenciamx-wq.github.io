import { FileText } from "lucide-react";
import ImageWithFallback from "../components/common/ImageWithFallback";
import { FieldList } from "../components/records/RecordDetail";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { sales } from "../data/sales";
import { money } from "../utils/format";

export default function Sales() {
  return (
    <RecordWorkspace
      title="Ventas"
      records={sales}
      getTitle={(sale) => `${sale.folio} | ${sale.store}`}
      getSearchText={(sale) => `${sale.folio} ${sale.store} ${sale.date}`}
      renderRow={(sale) => (
        <>
          <ImageWithFallback
            src="/images/mmapo.png"
            alt=""
            className="record-thumbnail record-store-logo"
            fallback={
              <span className="record-thumbnail store-logo-fallback">
                <span />
                MMAPO
              </span>
            }
          />
          <span className="record-information align-top">
            <strong>
              {sale.folio} | {sale.store}
            </strong>
            <span>{sale.date}</span>
          </span>
          <span className="record-price align-top">{money(sale.total)}</span>
        </>
      )}
      renderRowActions={() => (
        <button title="Ver nota">
          <FileText size={17} />
        </button>
      )}
      renderDetail={(sale) => (
        <section className="detail-section">
          <FieldList
            fields={[
              { label: "Nota ID", value: sale.folio, icon: "document" },
              { label: "Fecha", value: sale.date },
              { label: "Total", value: money(sale.total) },
            ]}
          />
        </section>
      )}
    />
  );
}
