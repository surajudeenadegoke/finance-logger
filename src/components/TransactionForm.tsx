import React, { useState } from "react";
import { TransactionType } from "../types";

interface Props {
  onAdd: (data: Omit<Record<string, any>, string>) => void; // we'll refine in App usage
  addTransaction: (data: { type: TransactionType; amount: number; category: string; description?: string }) => void;
}

const TransactionForm: React.FC<Props> = ({ addTransaction }) => {
  const [type, setType] = useState<TransactionType>("income");
  const [amountStr, setAmountStr] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const reset = () => {
    setType("income");
    setAmountStr("");
    setCategory("");
    setDescription("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(amountStr);
    if (Number.isNaN(amount) || amount <= 0) {
      return alert("Enter a valid amount greater than 0");
    }
    if (!category.trim()) {
      return alert("Enter a category");
    }

    addTransaction({ type, amount, category: category.trim(), description: description.trim() || undefined });
    reset();
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Add Transaction</h3>

      <div className="row">
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value as TransactionType)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          Amount
          <input
            type="number"
            step="0.01"
            min="0"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            placeholder="0.00"
          />
        </label>
      </div>

      <label>
        Category
        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Groceries" />
      </label>

      <label>
        Description (optional)
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      <div>
        <button type="submit">Add</button>
      </div>
    </form>
  );
};

export default TransactionForm;
