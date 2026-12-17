export const catalog: Record<string, string[]> = {
  Books: ["Atlas", "Field notes"],
  Games: ["Orbit", "Domino"],
};
export type Order = {
  id: number;
  customer: string;
  product: string;
  note: string;
};
export type Desk = {
  team: string;
  role: string;
  write: boolean;
  orders: Order[];
};
