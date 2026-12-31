import { CircleChevronRight, SquarePen, Trash2 } from "lucide-react";
import ContractDocument from "../components/contracts/ContractDocument";
import RecordWorkspace from "../components/records/RecordWorkspace";
import { contracts } from "../data/contracts";

export default function Contracts() {
  return (
    <RecordWorkspace
      title="Contratos"
      records={contracts}
      getTitle={(contract) => contract.title}
      getSearchText={(contract) => `${contract.title} ${contract.type}`}
      renderRow={(contract) => (
        <span className="record-information align-top">
          <strong>{contract.title}</strong>
          <span>{contract.type}</span>
        </span>
      )}
      renderRowActions={() => (
        <>
          <button title="Eliminar">
            <Trash2 size={17} />
          </button>
          <button title="Editar">
            <SquarePen size={17} />
          </button>
          <button title="Acción">
            <CircleChevronRight size={17} />
          </button>
        </>
      )}
      renderDetail={(contract) => <ContractDocument contract={contract} />}
    />
  );
}
