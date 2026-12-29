import type { ReactNode } from "react";

interface PageContainerProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function PageContainer({
  title,
  description,
  children,
}: PageContainerProps) {
  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>{title}</h1>

          {description && <p className="page-description">{description}</p>}
        </div>
      </div>

      <div className="page-body">{children}</div>
    </section>
  );
}
