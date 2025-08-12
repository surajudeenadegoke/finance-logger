import { useEffect, useState } from "react";
import { Transaction, TransactionType } from "../types";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const STORAGE_KEY = "finance_logger_transactions_v1";

type NewTransactionInput = Omit<Transaction, "id" | "date">;

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadFromStorage<Transaction[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEY, transactions);
  }, [transactions]);

  const addTransaction = (input: NewTransactionInput) => {
    const newTx: Transaction = {
      ...input,
      id: Date.now(),
      date: new Date().toISOString(),
    };
    setTransactions((prev) => [...prev, newTx]);
  };

  const removeTransaction = (id: number) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = (updated: Transaction) => {
    setTransactions((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const getBalance = () =>
    transactions.reduce((sum, t) => (t.type === "income" ? sum + t.amount : sum - t.amount), 0);

  const summaryByCategory = () =>
    transactions.reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + (t.type === "income" ? t.amount : -t.amount);
      return acc;
    }, {});

  return { transactions, addTransaction, removeTransaction, updateTransaction, getBalance, summaryByCategory };
};
