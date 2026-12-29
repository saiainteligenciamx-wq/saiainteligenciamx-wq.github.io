import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { mainMenu, secondaryMenu } from "./menuItems";

export interface LayoutContext {
  search: string;
}

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

export default function MainLayout() {
  const { pathname } = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(isDesktop);
  const [search, setSearch] = useState("");

  const currentPage = [...mainMenu, ...secondaryMenu].find(
    (item) => item.path === pathname,
  );

  // Open on desktop, closed on tablet and phone, also when resizing.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => setIsSidebarOpen(query.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isDesktop()) setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleNavigate = () => {
    setSearch("");
    if (!isDesktop()) setIsSidebarOpen(false);
  };

  return (
    <div className={`app-layout ${isSidebarOpen ? "with-sidebar" : ""}`}>
      <Header
        onMenuClick={() => setIsSidebarOpen((previous) => !previous)}
        isMenuOpen={isSidebarOpen}
        search={search}
        onSearchChange={setSearch}
        searchLabel={`Buscar ${currentPage?.label ?? ""}`.trim()}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={handleNavigate}
      />

      <main className="main-content">
        <Outlet context={{ search } satisfies LayoutContext} />
      </main>
    </div>
  );
}
