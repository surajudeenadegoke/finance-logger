import React from "react";
import "./App.css";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from './TransactionList'
import { useTransactions } from "./hooks/useTransactions";

function App() {
  const { transactions, addTransaction, removeTransaction } = useTransactions();

  return (
    <div className="container">
      <h1>Finance Logger</h1>
      <div className="grid">
        <div>
          <Balance transactions={transactions} />
          <TransactionForm addTransaction={addTransaction} onAdd={() => {}} />
        </div>

        <div>
          <TransactionList transactions={transactions} onDelete={removeTransaction} />
        </div>
      </div>
    </div>
  );
}

export default App;

