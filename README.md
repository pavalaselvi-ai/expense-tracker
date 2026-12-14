# Expense Tracker

A full-stack MERN application for recording and analysing personal expenses. Users can add, edit, delete, filter and sort expenses, and view a dashboard with charts of spending by category and by month.

## Problem it solves
Small everyday expenses are easy to forget. This app lets a user record each expense with a category and date, see the running total, and understand where the money goes through simple charts.

## Features
- Add, edit and delete expenses (title, amount, category, date, optional note)
- Filter by category and by month, and sort by newest or highest amount
- Running total for the current filter
- Validation on both the frontend and the backend (title required, amount greater than 0, length limits, valid category)
- Clear error messages, loading state and empty-state message
- Dashboard with a category selector:
  - Spending by category (pie chart)
  - Monthly expenses (bar chart), for all categories or one chosen category
  - Summary boxes: total spent, top category and total for the selected view

## Tech Stack
- **MongoDB Atlas** with **Mongoose**
- **Express.js** and **Node.js**
- **React.js** (Vite) and **Recharts**

## Architecture
```
expense-tracker/
  server/
    models/        Expense schema and validation rules
    controllers/   request logic and error handling
    routes/        API endpoints
    server.js      app entry point and database connection
  client/
    src/components/  ExpenseForm, ExpenseList, Filters, Dashboard
    src/services/    api.js (all calls to the backend)
    src/App.jsx      main page, state and tabs
```

The React app calls the Express API, which validates the data with Mongoose and stores it in MongoDB. The dashboard uses a MongoDB aggregation endpoint that groups expenses by category and by month.

### API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | List expenses (optional `category`, `month=YYYY-MM`, `sort=amount`) |
| GET | /api/expenses/summary | Totals by category and by month (optional `category`) |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Edit an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Setup and Installation
Requirements: Node.js and a MongoDB Atlas connection string.

1. Clone the repository and open the folder.
2. Backend:
   ```
   cd server
   npm install
   ```
   Create a `.env` file inside `server` (see `.env.example`):
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
3. Frontend:
   ```
   cd client
   npm install
   ```

## Running the Application
Start the backend (port 5000):
```
cd server
npm run dev
```
Start the frontend in a second terminal:
```
cd client
npm run dev
```
Open `http://localhost:5173`.

## Screenshots
**Expenses page**

![Expenses](Screenshots/Expenses.png)

**Validation error**

![Validation error](Screenshots/Validation-error.png)

**Dashboard**

![Dashboard](Screenshots/Dashboard.png)

## Testing
Tested manually:
- Adding, editing and deleting expenses
- Validation errors (empty title, empty, zero and negative amount)
- Category and month filters, and sorting
- Dashboard charts with different categories
- API error handling: invalid month format returns a 400 message, and deleting a non-existent ID returns a 404

## Known Limitations
- No user login: all expenses are in one shared list
- No automated tests yet (testing was manual)
- Not deployed: it runs locally, and the API address is set in `client/src/services/api.js`
- No pagination for very large lists
- On the dashboard, the pie chart always shows all categories. Only the monthly bar chart follows the selected category.

## AI Development Experience (Code0)

I used the Code0 VS Code extension while working on this project. Code0 was set to ask before making changes, and I used it only to read, review and explain code, so all code in this repository was written and edited by me. The default Copilot provider was not available on my machine, so I connected Code0 to OpenRouter and used a free model.

### Task 1: Understanding the summary endpoint
**What I asked:** to explain the `getSummary` function and how the monthly grouping works.
**How it helped:** it explained the `$match`, `$group` and `$sort` stages of the aggregation.
**What I verified:** I called `/api/expenses/summary` and `/api/expenses/summary?category=Food` in the browser and compared the totals with my expenses. I also noticed that the category totals are not filtered by the selected category, which Code0 did not mention, so I listed it as a known limitation.
**Outcome:** I understood the aggregation and how the dashboard gets its data.

![Code0 task 1](Screenshots/code0-task1.png)

### Task 2: Reviewing the expense form
**What I asked:** to review `ExpenseForm.jsx` for bugs and missing validation.
**How it helped:** it found no serious bugs and confirmed that the length limits match the database schema, the amount is converted to a number, and server errors are shown. It suggested minor improvements to amount parsing.
**What I verified:** I tried an empty, zero and negative amount in the browser. The form already rejects all of them, so no change was needed for correctness.
**Outcome:** I understood how the frontend validation works.

![Code0 task 2](Screenshots/code0-task2.png)

### Task 3: API test checklist
**What I asked:** for a test checklist for the API endpoints.
**How it helped:** since the project has no test framework, it suggested a manual checklist for all endpoints, including invalid inputs.
**What I verified:** I ran several checks myself. An invalid month value returned a 400 error message, deleting a non-existent ID returned a 404 "Expense not found", and a valid delete removed the expense from the list.
**Outcome:** the API handled bad input as expected. Automated tests are still missing and are listed as a limitation.

![Code0 task 3](Screenshots/code0-task3.png)

The full notes are also in `code0-notes.md`.