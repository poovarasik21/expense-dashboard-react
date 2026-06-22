function TransactionList({
  transactions,
  deleteTransaction,
}) {
  const getIcon = (category) => {
    const icons = {
      Food: "🍔",
      Travel: "✈️",
      Shopping: "🛍️",
      Bills: "📄",
      Entertainment: "🎬",
      Salary: "💼",
      Freelance: "💻",
      Business: "🏢",
      Other: "📌",
    };

    return icons[category] || "📌";
  };

  return (
    <div className="card">
      <h2>📋 Transaction List</h2>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <h3>No Transactions Yet</h3>

          <p>
            Add your first transaction to start
            tracking expenses.
          </p>
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((item) => (
            <div
              key={item.id}
              className={`transaction-item ${
                item.type === "Income"
                  ? "income-item"
                  : "expense-item"
              }`}
            >
              <div className="transaction-left">
                <div className="transaction-title">
                  <span className="icon-box">
                    {getIcon(item.category)}
                  </span>

                  <h3>{item.description}</h3>
                </div>

                <p>
                  {item.type} • {item.category}
                </p>
              </div>

              <div className="transaction-right">
                <span
                  className={
                    item.type === "Income"
                      ? "amount-income"
                      : "amount-expense"
                  }
                >
                  {item.type === "Income"
                    ? "+"
                    : "-"}
                  ₹{item.amount}
                </span>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTransaction(item.id)
                  }
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;
<footer className="footer">
  ❤️ © 2026
  <strong>
    {" "}
    PoovarasiKaruppusamy2026
  </strong>

  <br />

  Daily Expense Analytics Dashboard
</footer>