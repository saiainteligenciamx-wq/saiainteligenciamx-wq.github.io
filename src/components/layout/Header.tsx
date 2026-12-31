import { Link } from "react-router-dom";
import { ChevronDown, Menu, RefreshCw, Search, X } from "lucide-react";
import ImageWithFallback from "../common/ImageWithFallback";

interface HeaderProps {
  onMenuClick: () => void;
  isMenuOpen: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
}

export default function Header({
  onMenuClick,
  isMenuOpen,
  search,
  onSearchChange,
  searchLabel,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Menú"
          aria-expanded={isMenuOpen}
        >
          <Menu size={22} />
        </button>

        <Link to="/" className="header-home" title="Ir al inicio">
          <ImageWithFallback
            src="/images/logo2.png"
            alt=""
            className="header-logo"
            fallback={<span className="header-logo header-logo-empty">M</span>}
          />
          <span className="header-title">POS MUSA APP</span>
        </Link>
      </div>

      <div className="header-search">
        <Search size={20} />
        <input
          type="text"
          placeholder={searchLabel}
          aria-label={searchLabel}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            aria-label="Limpiar búsqueda"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="header-actions">
        <div className="sync-group">
          <button aria-label="Sincronizar">
            <RefreshCw size={16} />
          </button>
          <button aria-label="Opciones de sincronización">
            <ChevronDown size={14} />
          </button>
        </div>

        <button className="profile-button" aria-label="Usuario">
          V
        </button>
      </div>
    </header>
  );
}
