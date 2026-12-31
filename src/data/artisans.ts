import type { RecordField } from "../components/records/types";

export interface Artisan {
  id: number;
  name: string;
  hasPhone: boolean;
  photo?: string;
  fields?: RecordField[];
  crafts?: string[][];
  movements?: string[][];
}

const documentImage = { width: 132, height: 177 };
const idCardImage = { width: 275, height: 177 };

// PRIVACY: this file goes to GitHub and to every visitor's browser. The CURP,
// ID, RFC, birth date, address, phone, email and cédula below are made up.
// Real values must come from a backend with login, never from this file.
export const artisans: Artisan[] = [
  {
    id: 634,
    name: "ALMA VELIA PINTO FIERROS",
    hasPhone: true,
    photo: "/images/ppl1.png",
    fields: [
      { label: "Padrón que autoriza", value: "ORGULLO", icon: "reference" },
      {
        label: "Cédula",
        value: "EJEMPLO-CEDULA-000000000000",
        icon: "document",
      },
      { label: "Artesano", value: "ALMA VELIA PINTO FIERROS" },
      {
        label: "FotoPerfil",
        image: { src: "/images/ppl1.png", ...documentImage },
      },
      { label: "Estatus", value: "Activo", icon: "reference" },
      { label: "Fecha de nacimiento", value: "1/1/1900" },
      { label: "Sexo", value: "Femenino", icon: "reference" },
      { label: "CURP", value: "XXXX000000XXXXXX00" },
      { label: "CURPIMG", image: documentImage },
      { label: "Número de identificación oficial", value: "IDMEX0000000000" },
      {
        label: "Tipo de identificación oficial",
        value: "INE",
        icon: "reference",
      },
      { label: "IDFrente", image: idCardImage },
      { label: "IDPosterior", image: idCardImage },
      {
        label: "Domicilio",
        value:
          "Calle EJEMPLO, No. 0 Int. -, Manzana-, Lote- COLONIA EJEMPLO, , Cuautla, Morelos, C.P. 00000.",
        icon: "location",
      },
      { label: "Municipio", value: "Cuautla", icon: "reference" },
      { label: "Estado", value: "Morelos" },
      { label: "ComorDomicilio", image: documentImage },
      { label: "Teléfono principal", value: "0000000000", icon: "phone" },
      { label: "Email", value: "ejemplo@example.com" },
      { label: "FotoProducto", image: { width: 148, height: 148 } },
      {
        label: "Rama artesanal",
        value: "SALSAS Y ADEREZOS",
        icon: "reference",
      },
      { label: "Producto", value: "SALSAS" },
      { label: "Número de proveedor de acuerdo a SAE", value: "634" },
      { label: "RFC", value: "XXXX000000XX0" },
      {
        label: "Regimen",
        value: "RÉGIMEN SIMPLIFICADO DE CONFIANZA",
        icon: "reference",
      },
      {
        label: "DomicilioFiscal",
        value: "CALLE EJEMPLO 0, COLONIA EJEMPLO, CUAUTLA, CP. 00000",
      },
      { label: "RFC1", image: documentImage },
      { label: "RFC2", image: documentImage },
    ],
    crafts: [
      [
        "T1437 SALSA CHOCOLATE CON HIGO",
        "1,200.00",
        "20,263,386",
        "SALSAS Y ADEREZOS",
        "10",
        "120.00",
        "Tasa 16",
        "103.45",
      ],
      [
        "T1438 SALSA CHAPULIN",
        "1,080.00",
        "20,263,387",
        "SALSAS Y ADEREZOS",
        "9",
        "120.00",
        "Tasa 16",
        "103.45",
      ],
      [
        "T1439 SALSA DE PLATANO",
        "1,080.00",
        "20,263,388",
        "SALSAS Y ADEREZOS",
        "9",
        "120.00",
        "Tasa 16",
        "103.45",
      ],
      [
        "T1440 SALSA DE GUAYABA",
        "1,080.00",
        "20,263,389",
        "SALSAS Y ADEREZOS",
        "9",
        "120.00",
        "Tasa 16",
        "103.45",
      ],
      [
        "T1441 SALSA DE CHILE MORITA",
        "960.00",
        "20,263,390",
        "SALSAS Y ADEREZOS",
        "8",
        "120.00",
        "Tasa 16",
        "103.45",
      ],
    ],
    movements: [
      ["MA-CN-5-12-2026-466", "50", "ALMA VELIA PINTO FIERROS", "12/5/2026"],
    ],
  },
  {
    id: 633,
    name: "MARCO ANTONIO CASTAÑEDA REYNOSO",
    hasPhone: true,
    photo: "/images/ppl6.png",
  },
  {
    id: 632,
    name: "MARIA FERNANDA SOLANO LUCERO",
    hasPhone: true,
    photo: "/images/ppl7.png",
  },
  {
    id: 631,
    name: "APOLINAR NEPOMUCENO GONZALEZ",
    hasPhone: true,
    photo: "/images/ppl8.png",
  },
  {
    id: 630,
    name: "RUBEN AZAMAR VELAZQUEZ VALDEZ",
    hasPhone: true,
    photo: "/images/ppl2.png",
  },
  {
    id: 629,
    name: "MIRIAM GUZMAN MARTINEZ",
    hasPhone: true,
    photo: "/images/ppl3.png",
  },
  {
    id: 628,
    name: "NADIA KARINA BENITEZ ROSALES",
    hasPhone: true,
    photo: "/images/ppl9.png",
  },
  {
    id: 627,
    name: "GREGORIA ANTUNEZ VILLALOBOS",
    hasPhone: true,
    photo: "/images/ppl4.png",
  },
  {
    id: 626,
    name: "TERESA RUIZ RIVERA",
    hasPhone: true,
    photo: "/images/ppl5.png",
  },
];
