import { useEffect, useId, useRef, type ReactNode } from "react";
import { CalendarDays, X } from "lucide-react";
import "../../styles/edit-drawer.css";

interface EditDrawerProps {
  title: string;
  onClose: () => void;
  onSave?: (data: FormData) => void;
  children: ReactNode;
}

/** Panel that slides over the page from the right. Escape also closes it. */
export default function EditDrawer({
  title,
  onClose,
  onSave,
  children,
}: EditDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="edit-drawer"
      aria-label={`Editar ${title}`}
      onClose={onClose}
      onClick={(event) => {
        // Only the dark area outside the panel targets the dialog itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="edit-drawer-panel">
        <header>
          <button className="icon-button" title="Cerrar" onClick={onClose}>
            <X size={20} />
          </button>
          <h2>{title}</h2>
          <button className="secondary-button" onClick={onClose}>
            Cancelar
          </button>
          <button className="primary-button" type="submit" form={formId}>
            Guardar
          </button>
        </header>
        <form
          id={formId}
          className="edit-drawer-content"
          onSubmit={(event) => {
            event.preventDefault();
            onSave?.(new FormData(event.currentTarget));
            onClose();
          }}
        >
          {children}
        </form>
      </div>
    </dialog>
  );
}

interface ReadOnlyFieldProps {
  label: string;
  value: string;
  required?: boolean;
  isMoney?: boolean;
  isDate?: boolean;
}

/** Calculated value: shown in gray and not editable, as in AppSheet. */
export function ReadOnlyField({
  label,
  value,
  required,
  isMoney,
  isDate,
}: ReadOnlyFieldProps) {
  return (
    <label className="edit-field">
      <span>
        {label}
        {required && <sup>*</sup>}
      </span>
      <span className="edit-input">
        {isMoney && <span>$</span>}
        <input value={value} readOnly />
        {isDate && <CalendarDays size={18} />}
      </span>
    </label>
  );
}
