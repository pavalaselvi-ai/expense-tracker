import { useEffect, useState } from 'react';
import { getExpenses, addExpense, updateExpense, deleteExpense } from './services/api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Filters from './components/Filters';
import Dashboard from './components/Dashboard';

function App() {
  const [view, setView] = useState('expenses');
  const [expenses, setExpenses] = useState([]);
  const [filters, setFilters] = useState({ category: '', month: '', sort: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadExpenses = async () => {
    try {
      setLoading(true);
      setExpenses(await getExpenses(filters));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, [filters]);

  const handleSave = async (data) => {
    if (editing) {
      await updateExpense(editing._id, data);
      setEditing(null);
    } else {
      await addExpense(data);
    }
    await loadExpenses();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
      await loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="tabs">
        <button className={view === 'expenses' ? 'tab active' : 'tab'} onClick={() => setView('expenses')}>
          Expenses
        </button>
        <button className={view === 'dashboard' ? 'tab active' : 'tab'} onClick={() => setView('dashboard')}>
          Dashboard
        </button>
      </div>

      {view === 'dashboard' ? (
        <Dashboard />
      ) : (
        <>
          <ExpenseForm onSubmit={handleSave} editing={editing} onCancel={() => setEditing(null)} />

          <div className="card">
            <div className="top">
              <h2>Expenses</h2>
              <span className="total">Total: ₹{total.toFixed(2)}</span>
            </div>
            <Filters filters={filters} onChange={setFilters} />
            {error && <p className="error">{error}</p>}
            {loading ? (
              <p>Loading...</p>
            ) : (
              <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={handleDelete} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;