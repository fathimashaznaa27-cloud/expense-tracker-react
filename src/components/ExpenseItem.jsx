function ExpenseItem({
  expense,
  deleteExpense,
  setEditExpense,
}) {
  return (
    <div className="expense-card">

      <div>

        <h3>{expense.name}</h3>

        <p>₹{expense.amount}</p>

        <p>{expense.category}</p>

        <p>{expense.date}</p>

      </div>

      <div>

        <button
          className="edit-btn"
          onClick={() => setEditExpense(expense)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteExpense(expense.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default ExpenseItem;