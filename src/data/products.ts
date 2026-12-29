import type { RecordField } from "../components/records/types";

export interface Product {
  id: number;
  code: string;
  name: string;
  quantity: number;
  category: string;
  artisan: string;
  price: number;
  image: string;
  /** Fields shown before and after the product image. */
  fields?: RecordField[];
  extraFields?: RecordField[];
  claveCV?: string;
  movements?: string[][];
  notes?: string[][];
}

const PEDRAZA = "MAIRA ISABEL PEDRAZA RAMIREZ";
const ZAGAL = "J TRINIDAD ZAGAL SILVA";

// Sample data taken from the AppSheet screenshots, until there is a backend.
// Images: public/images/product1.png, product2.png, ...
export const products: Product[] = [
  {
    id: 1,
    code: "T1479",
    name: "JUEGO DE 6 ESFERAS PALMA",
    quantity: 7,
    category: "CD",
    artisan: "JACINTO ANTONIO NICOLAS RAVELO",
    price: 99,
    image: "/images/product1.png",
    claveCV: "08",
    fields: [
      {
        label:
          "Producto (escribir despues del código, ejemplo 'P0001 Máscaras de cartonería...')",
        value: "T1479 JUEGO DE 6 ESFERAS PALMA",
      },
      { label: "Movimiento No.", value: "20,263,428" },
      { label: "Línea", value: "FIBRAS VEGETALES", icon: "reference" },
      { label: "Línea CV", value: "08" },
      { label: "Clave", value: "TLALLI08000T1479" },
      {
        label: "Artesano",
        value: "JACINTO ANTONIO NICOLAS RAVELO",
        icon: "reference",
      },
      { label: "Comunidad", value: "Cuernavaca" },
      { label: "Movimiento", value: "Compra Directa", icon: "reference" },
      { label: "No.Proveedor", value: "624" },
      { label: "Existencias", value: "7" },
      { label: "Costo en nota", value: "$ 76.00" },
      { label: "IVA Porcentaje", value: "Tasa 16", icon: "reference" },
      { label: "Costo", value: "$ 65.52" },
      { label: "IVA", value: "$ 10.48" },
      { label: "Precio", value: "$ 98.80" },
      {
        label: "Precio final (tomar esta cifra para el etiquetado)",
        value: "$ 99.00",
      },
    ],
    extraFields: [
      { label: "Origen (M= MMAPO | T= Tlalli)", value: "T", icon: "reference" },
      { label: "Costo Total", value: "532.00" },
      { label: "token3", value: "11,480" },
      { label: "multiIVA", value: "1.16" },
      { label: "Show", value: "7 pz. | CD | JACINTO ANTONIO NICOLAS RAVELO" },
    ],
    movements: [
      [
        "MA-CD-16-12-2026-142-9734",
        "10",
        "MA-CD-16-12-2026-142",
        "T1479 JUEGO DE 6 ESFERAS PALMA",
        "8",
        "76.00",
        "608.00",
      ],
    ],
    notes: [
      [
        "11046-49",
        "-",
        "11046",
        "T1479 JUEGO DE 6 ESFERAS PALMA",
        "1",
        "99.00",
        "79.20",
        "76.00",
        "76.00",
        "3.20",
        "12/19/2026",
        "Compra Directa",
        "-",
        "76.00",
        "-",
        "3.20",
        "JACINTO ANTONIO NICOLAS RAVELO",
        "-",
        "-",
        "-",
        "-",
        "-",
        "1.16",
        "202612",
      ],
    ],
  },
  ...(
    [
      ["T1455", "MORRAL TEÑIDO DE NOGAL", 0, PEDRAZA, 845],
      ["T1454", "CAPA 3 EN 1 NEGRA RAYAS CON PERICON Y BLANCO NATURAL", 1, PEDRAZA, 5460],
      ["T1453", "CAPA 3 EN 1 BLANCA ORILLA VARIOS COLORES GRANA PERICON NOGAL Y AÑIL", 0, PEDRAZA, 5590],
      ["T1452", "REBOZO TEÑIDO CON GRANA VARIOS TONOS CASCARA DE NUEZ PERICON GRAN...", 1, PEDRAZA, 5850],
      ["T1451", "QUEXQUEMETL TEÑIDO CON GRANA NOGAL PERICON Y AÑIL", 0, PEDRAZA, 5850],
      ["T1450", "CAPA 3 EN 1 MORADO DEGRADADO TEÑIDO CON GRANA Y AÑIL", 1, PEDRAZA, 5850],
      ["T1449", "GABAN GRIS CON LINEAS EN AÑIL", 1, PEDRAZA, 6240],
      ["T1448", "CAPA 3 EN 1 VARIOS TONOS EN CAFE HILADO EN MALACATE", 1, PEDRAZA, 12220],
      ["T1447", "ARETE ABULON Y NACAR CON ARILLO DE PLATA", 6, ZAGAL, 494],
      ["T1446", "ARETE LARGO DE OBSIDIANA NEGRA OBSIDIANA DORADA Y CROSOCOLA CON AR...", 7, ZAGAL, 715],
      ["T1445", "ARETE LARGO CON POSTE DE PLATA", 1, ZAGAL, 780],
    ] as [string, string, number, string, number][]
  ).map(([code, name, quantity, artisan, price], index) => ({
    id: index + 2,
    code,
    name,
    quantity,
    category: "CN",
    artisan,
    price,
    image: `/images/product${index + 2}.png`,
  })),
];
