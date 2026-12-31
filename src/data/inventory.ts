export interface InventoryItem {
  id: number;
  product: string;
  image?: string;
  inWarehouse: number;
  inStore: number;
  line: string;
  artisan: string;
  movement: string;
  stock: number;
  price: number;
  notes: string;
}

export const lines = [
  "FIBRAS VEGETALES",
  "BARRO",
  "CARTONERÍA",
  "CERA",
  "MADERA",
  "SALSAS Y ADEREZOS",
  "TEXTILES",
];

export const movements = ["Compra Directa", "Consignación"];

type Row = [
  product: string,
  hasImage: boolean,
  inWarehouse: number,
  inStore: number,
  line: string,
  artisan: string,
  movement: string,
  price: number,
];

const rows: Row[] = [
  // Real products from the screenshots. Only 623 CASITA DE POCHOTE has real
  // details: the other quantities, lines, artisans and prices are made up.
  ["06 CENTRO DE MESA OVALADO EN", false, 2, 1, "FIBRAS VEGETALES", "ROSA ELVIRA MONTIEL SERNA", "Consignación", 320],
  ["07 CENTRO DE MESA", false, 1, 2, "FIBRAS VEGETALES", "ROSA ELVIRA MONTIEL SERNA", "Consignación", 280],
  ["160 CANASTO DE PAN DE CARRIZO", false, 3, 1, "FIBRAS VEGETALES", "TOMAS URIBE ZARAGOZA", "Compra Directa", 195],
  ["166 BOLSA DE MANTA CON LOGO", true, 10, 5, "TEXTILES", "NORMA LETICIA PAZ RIVAS", "Compra Directa", 120],
  ["264 CANASTA DE SAUCE NO. 4", false, 0, 2, "FIBRAS VEGETALES", "TOMAS URIBE ZARAGOZA", "Compra Directa", 410],
  ["618 SEPARADOR MMAPO", false, 25, 15, "TEXTILES", "NORMA LETICIA PAZ RIVAS", "Compra Directa", 35],
  ["623 CASITA DE POCHOTE", true, 1, 0, "FIBRAS VEGETALES", "ARTURO CARRILLO CAMPOS", "Compra Directa", 1056],
  ["697 MASCARA DE CARTÓN VARIOS DISEÑOS", true, 4, 3, "CARTONERÍA", "OSCAR DANIEL LEYVA FRANCO", "Consignación", 260],
  ["992 VASIJA DE BARRO BRUÑIDA", false, 1, 1, "BARRO", "PATRICIA ANGULO MERCADO", "Consignación", 540],
  ["1157 CHINELO DECORATIVO EN BASE DE MADER", false, 2, 2, "MADERA", "RAMIRO CUEVAS BONILLA", "Consignación", 385],
  ["1400 CUCHARERO PUNTOS CARDINALES DE CERA", true, 1, 1, "CERA", "SILVIA NAJERA POLANCO", "Compra Directa", 230],
  ["1401 PORTAINCIENSOS QUETZALCOATL DE CERA", true, 2, 1, "CERA", "SILVIA NAJERA POLANCO", "Compra Directa", 210],
  // Made-up products.
  ["1455 TORTILLERO DE PALMA", false, 3, 2, "FIBRAS VEGETALES", "TOMAS URIBE ZARAGOZA", "Compra Directa", 150],
  ["1502 JARRO DE BARRO CHICO", false, 8, 6, "BARRO", "PATRICIA ANGULO MERCADO", "Consignación", 75],
  ["1533 CAMINO DE MESA BORDADO", false, 1, 1, "TEXTILES", "NORMA LETICIA PAZ RIVAS", "Consignación", 690],
  ["1610 ALEBRIJE DE CARTÓN MEDIANO", false, 0, 1, "CARTONERÍA", "OSCAR DANIEL LEYVA FRANCO", "Consignación", 880],
  ["1648 CHAROLA DE MADERA TALLADA", false, 2, 1, "MADERA", "RAMIRO CUEVAS BONILLA", "Compra Directa", 465],
  ["1702 VELA DECORADA CON FLORES", false, 5, 5, "CERA", "SILVIA NAJERA POLANCO", "Compra Directa", 95],
  ["1759 SALSA MACHA 250 G", false, 12, 8, "SALSAS Y ADEREZOS", "VICTOR HUGO PINEDA SOLIS", "Consignación", 110],
  ["1820 SOMBRERO DE PALMA FINA", false, 1, 2, "FIBRAS VEGETALES", "ROSA ELVIRA MONTIEL SERNA", "Consignación", 520],
];

// Images: public/images/inventory4.png is 20,260,004, and so on.
export const inventory: InventoryItem[] = rows.map(
  (
    [product, hasImage, inWarehouse, inStore, line, artisan, movement, price],
    index,
  ) => ({
    id: 20260001 + index,
    product,
    image: hasImage ? `/images/inventory${index + 1}.png` : undefined,
    inWarehouse,
    inStore,
    line,
    artisan,
    movement,
    stock: inWarehouse + inStore,
    price,
    notes: "",
  }),
);
