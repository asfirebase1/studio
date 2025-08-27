import type { CityData } from '@/types';

// Data is sorted with the most recent date first.
const data: CityData[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    prices: [
      { date: '2024-07-24', price: 87.62 },
      { date: '2024-07-23', price: 87.60 },
      { date: '2024-07-22', price: 87.58 },
      { date: '2024-07-21', price: 87.62 },
      { date: '2024-07-20', price: 87.62 },
    ],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    prices: [
      { date: '2024-07-24', price: 95.50 }, // Anomalous jump
      { date: '2024-07-23', price: 92.13 },
      { date: '2024-07-22', price: 92.10 },
      { date: '2024-07-21', price: 92.15 },
      { date: '2024-07-20', price: 92.15 },
    ],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    prices: [
      { date: '2024-07-24', price: 90.76 },
      { date: '2024-07-23', price: 90.76 },
      { date: '2024-07-22', price: 90.76 },
      { date: '2024-07-21', price: 90.80 },
      { date: '2024-07-20', price: 90.78 },
    ],
  },
  {
    id: 'chennai',
    name: 'Chennai',
    prices: [
      { date: '2024-07-24', price: 92.34 },
      { date: '2024-07-23', price: 92.34 },
      { date: '2024-07-22', price: 92.40 },
      { date: '2024-07-21', price: 92.35 },
      { date: '2024-07-20', price: 92.33 },
    ],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    prices: [
      { date: '2024-07-24', price: 85.01 },
      { date: '2024-07-23', price: 85.01 },
      { date: '2024-07-22', price: 85.05 },
      { date: '2024-07-21', price: 85.01 },
      { date: '2024-07-20', price: 85.03 },
    ],
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    prices: [
      { date: '2024-07-24', price: 95.65 },
      { date: '2024-07-23', price: 95.65 },
      { date: '2024-07-22', price: 95.70 },
      { date: '2024-07-21', price: 95.65 },
      { date: '2024-07-20', price: 95.68 },
    ],
  },
   {
    id: 'pune',
    name: 'Pune',
    prices: [
      { date: '2024-07-24', price: 90.01 },
      { date: '2024-07-23', price: 90.05 },
      { date: '2024-07-22', price: 90.01 },
      { date: '2024-07-21', price: 90.03 },
      { date: '2024-07-20', price: 90.00 },
    ],
  },
];

export const getDieselPrices = async (): Promise<CityData[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return data;
};
