import React, { useState } from "react";
import Form from "./Components/Form";
import TransactionList from "./Components/TransactionList";
import { sum } from "./Utils/Utils";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);

  // Add transaction
  function addTransaction(newTransaction) {
    setTransactions([...transactions, newTransaction]);
  }

  // Delete transaction
  function deleteTransaction(id) {
    const newList = transactions.filter(function (item) {
      return item.id !== id;
    });

    setTransactions(newList);
  }

  // Calculate totals
  const totals = sum(transactions);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="summary">
        <div className="income-box">
          Income <br /> ₹{totals.income}
        </div>

        <div className="expense-box">
          Expense <br /> ₹{totals.expense}
        </div>
      </div>

      <Form addTransaction={addTransaction} />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}

export default App;