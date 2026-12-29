import { Grip } from "lucide-react";
import { NavLink } from "react-router-dom";
import { mainMenu, secondaryMenu } from "./menuItems";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: () => void;
}

export default function Sidebar({ isOpen, onClose, onNavigate }: SidebarProps) {
  const renderLinks = (items: typeof mainMenu) =>
    items.map(({ label, path, icon: Icon }) => (
      <NavLink
        key={path}
        to={path}
        onClick={onNavigate}
        className="sidebar-link"
      >
        <Icon size={20} />
        <span>{label}</span>
      </NavLink>
    ));

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "overlay-visible" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <nav className="sidebar-nav" aria-label="Menú principal">
          {renderLinks(mainMenu)}
          <hr />
          {renderLinks(secondaryMenu)}
          <hr />
          <a
            className="sidebar-link"
            href="https://www.appsheet.com"
            target="_blank"
            rel="noreferrer"
          >
            <Grip size={20} />
            <span>AppSheet</span>
          </a>
        </nav>
      </aside>
    </>
  );
}
