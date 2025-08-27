export type PriceRecord = {
  date: string; // YYYY-MM-DD
  price: number;
};

export type StateData = {
  id: string;
  name: string;
  prices: PriceRecord[];
};
