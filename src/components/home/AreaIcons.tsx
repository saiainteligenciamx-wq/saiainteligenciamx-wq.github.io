import type { ReactNode } from "react";

interface AreaIconProps {
  viewBox: string;
  children: ReactNode;
}

function AreaIcon({ viewBox, children }: AreaIconProps) {
  return (
    <svg
      className="home-icon"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function CoordinationIcon() {
  return (
    <AreaIcon viewBox="0 0 66 66">
      <circle cx="32.5" cy="12" r="10" />
      <path d="M32.5 22v27M8.5 49V39h48v10" />
      <circle cx="8.5" cy="56" r="7" />
      <circle cx="32.5" cy="56" r="7" />
      <circle cx="56.5" cy="56" r="7" />
    </AreaIcon>
  );
}

export function AccountingIcon() {
  return (
    <AreaIcon viewBox="0 0 52 66">
      <path d="M1.5 1.5h48v62h-48zM12 12h28v12H12z" />
      <path d="M11 36.5h29M11 44.5h29M11 52.5h29" strokeDasharray="5 7" />
    </AreaIcon>
  );
}

export function MuseumIcon() {
  return (
    <AreaIcon viewBox="0 0 70 66">
      <path d="M35 4 3 21h64zM9.5 21v31M26 21v31M43 21v31M60 21v31M5 53h60M1 63.5h68" />
    </AreaIcon>
  );
}

export function ExhibitionsIcon() {
  return (
    <AreaIcon viewBox="0 0 66 66">
      <path d="M1.5 3.5h63v48h-63zM12 13.5h42v28H12zM33 51.5v12M19 63.5h28" />
      <path d="m18 41 12-14 8 10 5-6 9 10" />
    </AreaIcon>
  );
}
