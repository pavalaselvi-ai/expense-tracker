function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty">No expenses found. Add your first one!</p>;
  }

  return (
    <ul className="list">
      {expenses.map((e) => (
        <li key={e._id} className="item">
          <div>
            <strong>{e.title}</strong>
            <div className="meta">
              {e.category} · {new Date(e.date).toLocaleDateString('en-IN')}
              {e.note && ` · ${e.note}`}
            </div>
          </div>
          <div className="right">
            <span className="amount">₹{e.amount}</span>
            <button className="secondary" onClick={() => onEdit(e)}>Edit</button>
            <button className="danger" onClick={() => onDelete(e._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;