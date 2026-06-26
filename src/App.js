import React, { useState, useEffect } from "react";
import Balance from "./Components/Balance";
import TransactionForm from "./Components/TransactionForm";
import TransactionList from "./Components/TransactionList";

export default function App() {

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
});

  useEffect(() => {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (index) => {
    setTransactions(
      transactions.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="container">

      <h1>💰 Expense Tracker</h1>

      <p className="subtitle">
        Manage your income and expenses easily
      </p>

      <Balance transactions={transactions}/>

      <TransactionForm
        addTransaction={addTransaction}
      />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />

    </div>
  );
}