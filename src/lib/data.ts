import type { StateData } from '@/types';

// Data is sorted with the most recent date first.
const data: StateData[] = [
  { id: 'AN', name: 'Andaman & Nicobar Islands', prices: [{ date: '2024-07-24', price: 79.74 }, { date: '2024-07-23', price: 79.74 }] },
  { id: 'AP', name: 'Andhra Pradesh', prices: [{ date: '2024-07-24', price: 97.26 }, { date: '2024-07-23', price: 97.21 }] },
  { id: 'AR', name: 'Arunachal Pradesh', prices: [{ date: '2024-07-24', price: 82.51 }, { date: '2024-07-23', price: 82.51 }] },
  { id: 'AS', name: 'Assam', prices: [{ date: '2024-07-24', price: 90.57 }, { date: '2024-07-23', price: 90.62 }] },
  { id: 'BR', name: 'Bihar', prices: [{ date: '2024-07-24', price: 92.96 }, { date: '2024-07-23', price: 93.01 }] },
  { id: 'CH', name: 'Chandigarh', prices: [{ date: '2024-07-24', price: 82.40 }, { date: '2024-07-23', price: 82.40 }] },
  { id: 'CG', name: 'Chhattisgarh', prices: [{ date: '2024-07-24', price: 94.56 }, { date: '2024-07-23', price: 94.61 }] },
  { id: 'DH', name: 'Dadra & Nagar Haveli and Daman & Diu', prices: [{ date: '2024-07-24', price: 87.96 }, { date: '2024-07-23', price: 88.02 }] },
  { id: 'DL', name: 'Delhi', prices: [{ date: '2024-07-24', price: 87.62 }, { date: '2024-07-23', price: 87.60 }] },
  { id: 'GA', name: 'Goa', prices: [{ date: '2024-07-24', price: 87.49 }, { date: '2024-07-23', price: 87.49 }] },
  { id: 'GJ', name: 'Gujarat', prices: [{ date: '2024-07-24', price: 90.33 }, { date: '2024-07-23', price: 90.38 }] },
  { id: 'HR', name: 'Haryana', prices: [{ date: '2024-07-24', price: 88.42 }, { date: '2024-07-23', price: 88.45 }] },
  { id: 'HP', name: 'Himachal Pradesh', prices: [{ date: '2024-07-24', price: 85.06 }, { date: '2024-07-23', price: 85.11 }] },
  { id: 'JK', name: 'Jammu & Kashmir', prices: [{ date: '2024-07-24', price: 83.26 }, { date: '2024-07-23', price: 83.26 }] },
  { id: 'JH', name: 'Jharkhand', prices: [{ date: '2024-07-24', price: 92.44 }, { date: '2024-07-23', price: 92.51 }] },
  { id: 'KA', name: 'Karnataka', prices: [{ date: '2024-07-24', price: 88.94 }, { date: '2024-07-23', price: 88.94 }] },
  { id: 'KL', name: 'Kerala', prices: [{ date: '2024-07-24', price: 95.82 }, { date: '2024-07-23', price: 95.91 }] },
  { id: 'LA', name: 'Ladakh', prices: [{ date: '2024-07-24', price: 88.30 }, { date: '2024-07-23', price: 88.30 }] },
  { id: 'LD', name: 'Lakshadweep', prices: [{ date: '2024-07-24', price: 80.20 }, { date: '2024-07-23', price: 80.20 }] },
  { id: 'MP', name: 'Madhya Pradesh', prices: [{ date: '2024-07-24', price: 91.85 }, { date: '2024-07-23', price: 91.90 }] },
  { id: 'MH', name: 'Maharashtra', prices: [{ date: '2024-07-24', price: 95.50 }, { date: '2024-07-23', price: 92.13 }] },
  { id: 'MN', name: 'Manipur', prices: [{ date: '2024-07-24', price: 84.89 }, { date: '2024-07-23', price: 84.89 }] },
  { id: 'ML', name: 'Meghalaya', prices: [{ date: '2024-07-24', price: 85.34 }, { date: '2024-07-23', price: 85.38 }] },
  { id: 'MZ', name: 'Mizoram', prices: [{ date: '2024-07-24', price: 80.38 }, { date: '2024-07-23', price: 80.38 }] },
  { id: 'NL', name: 'Nagaland', prices: [{ date: '2024-07-24', price: 86.04 }, { date: '2024-07-23', price: 86.04 }] },
  { id: 'OR', name: 'Odisha', prices: [{ date: '2024-07-24', price: 95.63 }, { date: '2024-07-23', price: 95.69 }] },
  { id: 'PY', name: 'Puducherry', prices: [{ date: '2024-07-24', price: 84.14 }, { date: '2024-07-23', price: 84.14 }] },
  { id: 'PB', name: 'Punjab', prices: [{ date: '2024-07-24', price: 86.75 }, { date: '2024-07-23', price: 86.81 }] },
  { id: 'RJ', name: 'Rajasthan', prices: [{ date: '2024-07-24', price: 90.36 }, { date: '2024-07-23', price: 90.41 }] },
  { id: 'SK', name: 'Sikkim', prices: [{ date: '2024-07-24', price: 87.05 }, { date: '2024-07-23', price: 87.05 }] },
  { id: 'TN', name: 'Tamil Nadu', prices: [{ date: '2024-07-24', price: 92.34 }, { date: '2024-07-23', price: 92.34 }] },
  { id: 'TG', name: 'Telangana', prices: [{ date: '2024-07-24', price: 95.65 }, { date: '2024-07-23', price: 95.65 }] },
  { id: 'TR', name: 'Tripura', prices: [{ date: '2024-07-24', price: 86.50 }, { date: '2024-07-23', price: 86.50 }] },
  { id: 'UP', name: 'Uttar Pradesh', prices: [{ date: '2024-07-24', price: 87.76 }, { date: '2024-07-23', price: 87.81 }] },
  { id: 'UK', name: 'Uttarakhand', prices: [{ date: '2024-07-24', price: 88.19 }, { date: '2024-07-23', price: 88.24 }] },
  { id: 'WB', name: 'West Bengal', prices: [{ date: '2024-07-24', price: 90.76 }, { date: '2024-07-23', price: 90.76 }] },
];

export const getDieselPrices = async (): Promise<StateData[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return data;
};
