import React from "react";
import { Transaction } from "../types";

interface Props {
  transactions: Transaction[];
}

const currency = (value: number) =>
  new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(value);

const Balance: React.FC<Props> = ({ transactions }) => {
  const balance = transactions.reduce(
    (sum, t) => (t.type === "income" ? sum + t.amount : sum - t.amount),
    0
  );
  return (
    <div className="card balance">
      <h3>Balance</h3>
      <p className="balance-amount">{currency(balance)}</p>
    </div>
  );
};

export default Balance;
