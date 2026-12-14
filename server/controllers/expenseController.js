const Expense = require('../models/Expense');

const handleError = (res, err) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID or value' });
  }
  console.error(err);
  res.status(500).json({ message: 'Server error' });
};

// GET /api/expenses?category=Food&month=2026-12&sort=amount
const getExpenses = async (req, res) => {
  try {
    const { category, month, sort } = req.query;
    const filter = {};

    if (category) filter.category = category;

    if (month) {
      const [year, mon] = month.split('-').map(Number);
      if (!year || !mon || mon < 1 || mon > 12) {
        return res.status(400).json({ message: 'Month must be in YYYY-MM format' });
      }
      filter.date = {
        $gte: new Date(year, mon - 1, 1),
        $lt: new Date(year, mon, 1),
      };
    }

    const sortBy = sort === 'amount' ? { amount: -1 } : { date: -1 };
    const expenses = await Expense.find(filter).sort(sortBy);
    res.json(expenses);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/expenses/summary?category=Food
const getSummary = async (req, res) => {
  try {
    const { category } = req.query;
    const match = category ? { category } : {};

    const byCategory = await Expense.aggregate([
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]);

    const monthly = await Expense.aggregate([
      { $match: match },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      byCategory: byCategory.map((c) => ({ category: c._id, total: c.total, count: c.count })),
      monthly: monthly.map((m) => ({ month: m._id, total: m.total, count: m.count })),
    });
  } catch (err) {
    handleError(res, err);
  }
};

// POST /api/expenses
const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, note } = req.body;
    const expense = await Expense.create({ title, amount, category, date, note });
    res.status(201).json(expense);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /api/expenses/:id
const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date, note } = req.body;
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      { title, amount, category, date, note },
      { new: true, runValidators: true }
    );
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /api/expenses/:id
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { getExpenses, getSummary, createExpense, updateExpense, deleteExpense };