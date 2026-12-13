import { useEffect, useState } from 'react';
import { CATEGORIES } from '../constants';

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = () => ({ title: '', amount: '', category: 'Food', date: today(), note: '' });

function ExpenseForm({ onSubmit, editing, onCancel }) {
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title,
        amount: editing.amount,
        category: editing.category,
        date: editing.date.slice(0, 10),
        note: editing.note || '',
      });
    } else {
      setForm(emptyForm());
    }
    setError('');
  }, [editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required');
    if (!form.amount || Number(form.amount) <= 0) {
      return setError('Amount must be greater than 0');
    }
    setSaving(true);
    try {
      await onSubmit({ ...form, amount: Number(form.amount) });
      setForm(emptyForm());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit expense' : 'Add expense'}</h2>
      {error && <p className="error">{error}</p>}

      <label>Title
        <input name="title" value={form.title} onChange={handleChange} maxLength={100} />
      </label>
      <label>Amount (₹)
        <input name="amount" type="number" step="0.01" value={form.amount} onChange={handleChange} />
      </label>
      <label>Category
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Date
        <input name="date" type="date" value={form.date} onChange={handleChange} />
      </label>
      <label>Note (optional)
        <input name="note" value={form.note} onChange={handleChange} maxLength={300} />
      </label>

      <div className="buttons">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Update' : 'Add'}
        </button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default ExpenseForm;