import { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [editExpense, setEditExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    if (editExpense) {
      setExpenses(
        expenses.map((item) =>
          item.id === expense.id ? expense : item
        )
      );
      setEditExpense(null);
    } else {
      setExpenses([...expenses, expense]);
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <h2>Total Expense: ₹{total}</h2>

      <ExpenseForm
        addExpense={addExpense}
        editExpense={editExpense}
      />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
        setEditExpense={setEditExpense}
      />
    </div>
  );
}

export default App;