export interface Contract {
  id: number;
  title: string;
  type: string;
}

// Sample contracts. AppSheet only shows their number in the list.
export const contracts: Contract[] = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  title: `Contrato ${index + 1}`,
  type: "Contrato de consignación",
}));
