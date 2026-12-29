export const money = (value: number) =>
  `$ ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
