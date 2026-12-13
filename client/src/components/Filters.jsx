import { CATEGORIES } from '../constants';

function Filters({ filters, onChange }) {
  const handle = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="filters">
      <select name="category" value={filters.category} onChange={handle}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="month" type="month" value={filters.month} onChange={handle} />
      <select name="sort" value={filters.sort} onChange={handle}>
        <option value="">Newest first</option>
        <option value="amount">Highest amount</option>
      </select>
      <button className="secondary" onClick={() => onChange({ category: '', month: '', sort: '' })}>
        Clear
      </button>
    </div>
  );
}

export default Filters;