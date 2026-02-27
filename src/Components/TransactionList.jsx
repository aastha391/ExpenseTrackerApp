import React from "react";
import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h2>Transaction List</h2>

      {transactions.map(function (item) {
        return (
          <TransactionItem
            key={item.id}
            transaction={item}
            deleteTransaction={deleteTransaction}
          />
        );
      })}
    </div>
  );
}

export default TransactionList;