import React from "react";

function TransactionItem({ transaction, deleteTransaction }) {
  return (
    <div className={`transaction ${transaction.type}`}>
      <span>
        {transaction.text} - ₹{transaction.amount}
      </span>

      <button
        className="delete-btn"
        onClick={() => deleteTransaction(transaction.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TransactionItem;