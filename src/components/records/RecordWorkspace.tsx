import { useState, type ReactNode } from "react";
import { useOutletContext } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Maximize2,
  Minimize2,
  Plus,
  SquareCheck,
  SquarePen,
  Trash2,
  X,
} from "lucide-react";
import type { LayoutContext } from "../layout/MainLayout";
import "../../styles/records.css";

interface RecordWorkspaceProps<T> {
  title: string;
  records: T[];
  /** Opened at first on desktop. Without it, the page starts with only the list. */
  initialId?: number;
  getTitle: (record: T) => string;
  getSearchText: (record: T) => string;
  renderRow: (record: T) => ReactNode;
  /** Buttons shown at the bottom right of each row. */
  renderRowActions?: (record: T) => ReactNode;
  renderDetail: (record: T) => ReactNode;
}

type View = "split" | "list" | "detail";

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

export default function RecordWorkspace<T extends { id: number }>({
  title,
  records,
  initialId,
  getTitle,
  getSearchText,
  renderRow,
  renderRowActions,
  renderDetail,
}: RecordWorkspaceProps<T>) {
  const { search } = useOutletContext<LayoutContext>();
  const [selectedId, setSelectedId] = useState<number | null>(() =>
    initialId !== undefined && isDesktop() ? initialId : null,
  );
  const [view, setView] = useState<View>("split");

  const term = search.trim().toLowerCase();
  const visible = records.filter((record) =>
    getSearchText(record).toLowerCase().includes(term),
  );

  const selected = records.find(({ id }) => id === selectedId);
  const position = visible.findIndex(({ id }) => id === selectedId);
  const previous = position > 0 ? visible[position - 1] : undefined;
  const next = position >= 0 ? visible[position + 1] : undefined;
  const currentView = selected ? view : "list";

  return (
    <div className={`records-workspace view-${currentView}`}>
      <section className="records-list-panel">
        <div className="panel-toolbar">
          <h1>{title}</h1>

          <button className="primary-button">
            <Plus size={16} strokeWidth={2.5} />
            Agregar
          </button>
          <span className="toolbar-divider" />
          <button className="icon-button" title="Filtros">
            <ListFilter size={18} />
          </button>
          <button className="icon-button" title="Selección">
            <SquareCheck size={20} />
          </button>
          {selected && (
            <button
              className="icon-button expand-button"
              title={view === "list" ? "Mostrar detalle" : "Ampliar lista"}
              onClick={() => setView(view === "list" ? "split" : "list")}
            >
              {view === "list" ? (
                <Minimize2 size={17} />
              ) : (
                <Maximize2 size={17} />
              )}
            </button>
          )}
        </div>

        <div className="records-list">
          {visible.map((record) => (
            <div
              key={record.id}
              className={`record-row ${record.id === selectedId ? "selected" : ""}`}
            >
              <button
                className="record-open"
                aria-current={record.id === selectedId || undefined}
                onClick={() => {
                  setSelectedId(record.id);
                  setView("split");
                }}
              >
                {renderRow(record)}
              </button>
              {renderRowActions && (
                <div className="record-actions">{renderRowActions(record)}</div>
              )}
            </div>
          ))}

          {visible.length === 0 && (
            <p className="records-no-results">No se encontraron resultados.</p>
          )}
        </div>
      </section>

      {selected && (
        <aside className="record-detail-panel">
          <div className="panel-toolbar">
            <h2>{getTitle(selected)}</h2>

            <button className="icon-button outlined" title="Eliminar">
              <Trash2 size={18} />
            </button>
            <button className="primary-button">
              <SquarePen size={16} />
              Editar
            </button>
            <span className="toolbar-divider" />
            <button
              className="icon-button"
              title="Anterior"
              disabled={!previous}
              onClick={() => previous && setSelectedId(previous.id)}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="icon-button"
              title="Siguiente"
              disabled={!next}
              onClick={() => next && setSelectedId(next.id)}
            >
              <ChevronRight size={22} />
            </button>
            <button
              className="icon-button expand-button"
              title={view === "detail" ? "Mostrar lista" : "Ampliar detalle"}
              onClick={() => setView(view === "detail" ? "split" : "detail")}
            >
              {view === "detail" ? (
                <Minimize2 size={17} />
              ) : (
                <Maximize2 size={17} />
              )}
            </button>
            <button
              className="icon-button"
              title="Cerrar detalle"
              onClick={() => setSelectedId(null)}
            >
              <X size={20} />
            </button>
          </div>

          {/* The key resets the scroll position when the record changes. */}
          <div className="record-detail-content" key={selected.id}>
            {renderDetail(selected)}
          </div>
        </aside>
      )}
    </div>
  );
}
