## Task 1: Understanding the summary endpoint
- Asked Code0: to explain getSummary and how the monthly grouping works.
- What it said: it explained that $match applies the optional category filter, $group converts each date to a YYYY-MM string and sums the amounts, and $sort orders the months oldest to newest.
- What I verified: I opened /api/expenses/summary and /api/expenses/summary?category=Food in the browser and checked that the monthly totals matched my expenses. I also saw that the category totals (byCategory) are not filtered, which Code0 did not mention.
- Outcome: I understood how the aggregation works.

## Task 2: Reviewing the expense form
- Asked Code0: to review ExpenseForm.jsx for bugs and missing validation, without changing files.
- What it said: it found no serious bugs. It confirmed that the max lengths match the database schema, that the amount is converted to a number, and that server errors are shown. It suggested a few low-severity improvements, including a more robust check on the amount value.
- What I verified: I tried an empty amount, 0 and a negative amount in the browser. The form already rejects all of them with "Amount must be greater than 0", so that suggestion was not needed for correctness.
- Outcome: no code change needed; I understood how the form validation works.

## Task 3: Test checklist for the API
- Asked Code0: to suggest a test checklist for the API endpoints, without changing files.
- What it said: since the project has no test framework, it suggested a manual checklist covering list and filters, the summary endpoint, creating, updating and deleting expenses, and error handling.
- What I verified: I ran the invalid month checks (month=2026-13 and month=bad), which returned the "Month must be in YYYY-MM format" error. I also tried deleting an expense that does not exist, which returned a 404, and deleted a real expense from the app.
- Outcome: the API handled bad input as expected. Automated tests are still missing and are listed as a known limitation.