import { useState } from "react";

function ExpenseForm({ addTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");

  const incomeCategories = [
    "Salary",
    "Freelance",
    "Business",
    "Bonus",
    "Other",
  ];

  const expenseCategories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Entertainment",
    "Other",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description || !amount || !category) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    };

    addTransaction(newTransaction);

    setDescription("");
    setAmount("");
    setType("Expense");
    setCategory("");
  };

  return (
    <div className="card">
      <h2>➕ Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description (e.g. Lunch)"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCategory("");
          }}
        >
          <option value="Expense">
            💸 Expense
          </option>

          <option value="Income">
            💰 Income
          </option>
        </select>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="">
            Select Category
          </option>

          {(type === "Income"
            ? incomeCategories
            : expenseCategories
          ).map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        <button type="submit">
          ➕ Add Transaction
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;