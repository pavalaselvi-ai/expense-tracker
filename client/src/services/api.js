const API_URL = 'http://localhost:5000/api/expenses';

const request = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

export const getExpenses = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value)
  ).toString();
  return request(`${API_URL}${query ? `?${query}` : ''}`);
};

export const getSummary = (category = '') =>
  request(`${API_URL}/summary${category ? `?category=${encodeURIComponent(category)}` : ''}`);

export const addExpense = (expense) =>
  request(API_URL, { method: 'POST', body: JSON.stringify(expense) });

export const updateExpense = (id, expense) =>
  request(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(expense) });

export const deleteExpense = (id) =>
  request(`${API_URL}/${id}`, { method: 'DELETE' });