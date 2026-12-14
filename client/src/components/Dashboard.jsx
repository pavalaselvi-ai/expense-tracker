import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
} from 'recharts';
import { getSummary } from '../services/api';
import { CATEGORIES } from '../constants';

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#6b7280'];
const colorOf = (category) => COLORS[CATEGORIES.indexOf(category) % COLORS.length];

function Dashboard() {
  const [category, setCategory] = useState('');
  const [data, setData] = useState({ byCategory: [], monthly: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getSummary(category)
      .then((result) => {
        setData(result);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const grandTotal = data.byCategory.reduce((sum, c) => sum + c.total, 0);
  const topCategory = data.byCategory[0];
  const viewTotal = data.monthly.reduce((sum, m) => sum + m.total, 0);

  return (
    <div>
      <div className="card">
        <h2>Spending dashboard</h2>
        <div className="pills">
          {['', ...CATEGORIES].map((c) => (
            <button
              key={c || 'all'}
              className={category === c ? 'pill active' : 'pill'}
              onClick={() => setCategory(c)}
            >
              {c || 'All'}
            </button>
          ))}
        </div>
        {error && <p className="error">{error}</p>}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : data.byCategory.length === 0 ? (
        <p className="empty">No data yet. Add some expenses first.</p>
      ) : (
        <>
          <div className="stats">
            <div className="stat">
              <span>Total spent (all)</span>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>
            <div className="stat">
              <span>Top category</span>
              <strong>{topCategory.category}</strong>
            </div>
            <div className="stat">
              <span>{category || 'All'} total</span>
              <strong>₹{viewTotal.toFixed(2)}</strong>
            </div>
          </div>

          <div className="card">
            <h3>Spending by category</h3>
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.byCategory} dataKey="total" nameKey="category" outerRadius={100} label>
                    {data.byCategory.map((c) => (
                      <Cell key={c.category} fill={colorOf(c.category)} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3>Monthly expenses: {category || 'All categories'}</h3>
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.monthly}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Bar dataKey="total" fill={category ? colorOf(category) : '#2563eb'} name="Total" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;