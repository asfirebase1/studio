export type PriceRecord = {
  date: string; // YYYY-MM-DD
  price: number;
};

export type CityData = {
  id: string;
  name: string;
  prices: PriceRecord[];
};
