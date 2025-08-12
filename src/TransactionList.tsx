import React from "react";
import { Transaction } from "./types";

interface Props {
  transactions: Transaction[];
  onDelete: (id: number) => void;
}

const currency = (value: number) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(value);

const TransactionList: React.FC<Props> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) return <p>No transactions yet.</p>;

  return (
    <div className="card list">
      <h3>Transactions</h3>
      <ul>
        {transactions
          .slice()
          .reverse() // show newest first
          .map((t) => (
            <li key={t.id} className={`tx ${t.type}`}>
              <div className="main">
                <strong>{t.category}</strong>
                <small className="date">{new Date(t.date).toLocaleString()}</small>
                {t.description && <div className="desc">{t.description}</div>}
              </div>
              <div className="meta">
                <div className="amount">{t.type === "income" ? `+${currency(t.amount)}` : `-${currency(t.amount)}`}</div>
                <button className="btn-delete" onClick={() => onDelete(t.id)} aria-label={`Delete ${t.id}`}>
                  ×
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default TransactionList;
