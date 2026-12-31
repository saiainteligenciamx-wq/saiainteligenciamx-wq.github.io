import type { Contract } from "../../data/contracts";
import "../../styles/contracts.css";

// Sample wording only: replace it with the institution's approved contract.
const clauses = [
  {
    title: "PRIMERA. Objeto",
    text: "EL ARTESANO entrega a LA INSTITUCIÓN las piezas artesanales descritas en el anexo, para su exhibición y venta.",
  },
  {
    title: "SEGUNDA. Precio",
    text: "El costo de cada pieza y su precio de venta serán los indicados en el anexo, aceptados por ambas partes.",
  },
  {
    title: "TERCERA. Pago",
    text: "LA INSTITUCIÓN pagará a EL ARTESANO las piezas vendidas en un plazo de [número] días, previa entrega del comprobante correspondiente.",
  },
  {
    title: "CUARTA. Cuidado y devolución",
    text: "LA INSTITUCIÓN resguardará las piezas mientras estén en su poder y devolverá las no vendidas al terminar la vigencia.",
  },
  {
    title: "QUINTA. Vigencia",
    text: "Este contrato estará vigente del [fecha de inicio] al [fecha de término].",
  },
];

export default function ContractDocument({ contract }: { contract: Contract }) {
  const number = String(contract.id).padStart(3, "0");

  return (
    <div className="contract-background">
      <article className="contract-sheet">
        <p className="contract-sample"></p>

        <header>
          <span>No. {number}</span>
          <h3>{contract.type}</h3>
          <p>[Lugar], a [fecha de firma]</p>
        </header>

        <p>
          Contrato que celebran, por una parte,{" "}
          <b>[Nombre de la institución]</b>, representada por{" "}
          <b>[Nombre del representante]</b>, en adelante “LA INSTITUCIÓN”; y por
          la otra, <b>[Nombre del artesano]</b>, en adelante “EL ARTESANO”,
          conforme a las siguientes:
        </p>

        <h4>Cláusulas</h4>
        {clauses.map((clause) => (
          <p key={clause.title}>
            <b>{clause.title}.</b> {clause.text}
          </p>
        ))}

        <p>
          Leído el contrato y enteradas las partes de su contenido, lo firman de
          conformidad.
        </p>

        <footer>
          <div>
            <b>LA INSTITUCIÓN</b>
            [Nombre y firma]
          </div>
          <div>
            <b>EL ARTESANO</b>
            [Nombre y firma]
          </div>
        </footer>
      </article>
    </div>
  );
}
