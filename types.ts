
export interface Farmer {
  id: string;
  name: string;
  village: string;
}

export interface MilkLog {
  id: string;
  farmerId: string;
  date: Date;
  quantityLiters: number;
  fatPercentage: number;
  ratePerLiter: number;
  totalPayment: number;
}

export interface Transaction {
  id: string;
  farmerId: string;
  date: Date;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
}
