import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "No hay información disponible",
  description = "Todavía no existen registros para mostrar.",
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Inbox size={38} strokeWidth={1.5} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
