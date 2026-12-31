import {
  AccountingIcon,
  CoordinationIcon,
  ExhibitionsIcon,
  MuseumIcon,
} from "../components/home/AreaIcons";

/** Cards of the home page. `path` is the page that each card opens. */
export const areas = [
  {
    name: "Coordinación General",
    description: "Resultados, autorizaciones y control de toda la operación.",
    path: "/monthly-profit",
    icon: CoordinationIcon,
  },
  {
    name: "Dirección Administrativa y Contable",
    description: "Facturación, cajas, costos y reportes contables.",
    path: "/global-invoice",
    icon: AccountingIcon,
  },
  {
    name: "Museo MMAPO",
    description: "Artesanos, obras, existencias y venta en tienda.",
    path: "/products",
    icon: MuseumIcon,
  },
  {
    name: "Exposiciones",
    description: "Planeación, selección de piezas y montaje.",
    path: "/exhibitions",
    icon: ExhibitionsIcon,
  },
];

export const stores = [
  { name: "MMAPO", type: "matriz" },
  { name: "TLALLI", type: "sucursal" },
];
