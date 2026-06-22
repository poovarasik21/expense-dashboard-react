function Dashboard({ transactions }) {
  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const balance =
    totalIncome - totalExpense;

  const totalTransactions =
    transactions.length;

  return (
    <div className="dashboard-grid">
      <div className="stat-card income">
        <h3>💰 Total Income</h3>
        <p>₹{totalIncome}</p>
      </div>

      <div className="stat-card expense">
        <h3>💸 Total Expense</h3>
        <p>₹{totalExpense}</p>
      </div>

      <div className="stat-card balance">
        <h3>🏦 Balance</h3>
        <p>₹{balance}</p>
      </div>

      <div className="stat-card transactions">
        <h3>📈 Transactions</h3>
        <p>{totalTransactions}</p>
      </div>
    </div>
  );
}

export default Dashboard;