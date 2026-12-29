import {
  Banknote,
  Boxes,
  Building2,
  CalendarDays,
  ChartPie,
  Earth,
  HandCoins,
  Info,
  List,
  Luggage,
  MessageSquareWarning,
  Percent,
  Users,
} from "lucide-react";

export const mainMenu = [
  { label: "Productos", path: "/products", icon: Boxes },
  { label: "Artesanos y proveedores", path: "/artisans", icon: Users },
  { label: "Entradas y Salidas", path: "/stock-movements", icon: Luggage },
  { label: "Ventas", path: "/sales", icon: HandCoins },
  {
    label: "Factura Global (reporte diario)",
    path: "/global-invoice",
    icon: Earth,
  },
  { label: "Contratos", path: "/contracts", icon: List },
  {
    label: "Historial de descuentos",
    path: "/discount-history",
    icon: Percent,
  },
  { label: "Historial de pagos", path: "/payment-history", icon: CalendarDays },
  { label: "Inventario semestral", path: "/inventory", icon: List },
  { label: "Personal Multialmacén", path: "/warehouse-staff", icon: Building2 },
  { label: "Requisiciones", path: "/requisitions", icon: Banknote },
  { label: "Utilidad Mensual", path: "/monthly-profit", icon: ChartPie },
  { label: "Reporte Mensual", path: "/monthly-report", icon: List },
];

export const secondaryMenu = [
  { label: "Acerca de", path: "/about", icon: Info },
  { label: "Retroalimentación", path: "/feedback", icon: MessageSquareWarning },
];
