import { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import Dashboard from "./components/Dashboard";
import TransactionList from "./components/TransactionList";
import Analytics from "./components/Analytics";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions([
      ...transactions,
      newTransaction,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (item) => item.id !== id
      )
    );
  };

  const filteredTransactions =
    transactions.filter((item) => {
      const matchesSearch =
        item.description
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesFilter =
        filterType === "All"
          ? true
          : item.type === filterType;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  return (
    <div className="container">
      <h1 className="title">
         Daily Expense Analytics Dashboard
      </h1>

      <p className="subtitle">
        Track income, expenses and financial insights efficiently
      </p>

      <Dashboard transactions={transactions} />

      <div className="top-section">
        <ExpenseForm
          addTransaction={addTransaction}
        />

        <Analytics
          transactions={transactions}
        />
      </div>

      <div className="card">
        <h2>🔍 Search & Filter</h2>

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(e.target.value)
          }
        >
          <option value="All">
            All Transactions
          </option>

          <option value="Income">
            Income
          </option>

          <option value="Expense">
            Expense
          </option>
        </select>
      </div>

      <div className="card">
        <h2>📌 Summary</h2>

        <p>
          Showing{" "}
          <strong>
            {filteredTransactions.length}
          </strong>{" "}
          transaction(s)
        </p>
      </div>

      <>
  <TransactionList
    transactions={filteredTransactions}
    deleteTransaction={deleteTransaction}
  />

  <footer className="footer">
    👩‍🎓 © 2026
    <strong>
      {" "}
      Poovarasi Karuppusamy 2026
    </strong>

    <br />

    Daily Expense Analytics Dashboard
  </footer>
</>
    </div>
  );
}

export default App;