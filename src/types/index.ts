export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  category: string;
  description?: string;
  date: string; // ISO string for easy storage (e.g. new Date().toISOString())
}

