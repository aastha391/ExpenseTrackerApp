export function sum(transactions) {
  let income = 0;
  let expense = 0;

  transactions.forEach(function (item) {
    if (item.type === "income") {
      income = income + item.amount;
    } else {
      expense = expense + item.amount;
    }
  });

  return {
    income: income,
    expense: expense,
  };
}