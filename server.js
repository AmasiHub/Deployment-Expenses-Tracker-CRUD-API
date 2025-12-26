require("dotenv").config();

const express = require('express');
const app = express();
const cors = require("cors"); //cors


app.use(express.json()); // Parse JSON bodie
app.use(cors("*"));

// Initial Data
let nextId = 5; // Starting ID for new expenses
let expenses = [
  { id: 1, expense: 'purchased node.js software', amount: "N2000", date:"2025-01-02", category:"Software"},
  { id: 2, expense: 'purchased Build CRUD API', amount: "N3000", date:"2025-01-04", category:"CRUD API"},
  { id: 3, expense: 'fees to Learn Express', amount: "N4000", date:"2025-01-06", category: "Express"},
  { id: 4, expense: 'Cost to Deploy API', amount: "N5000", date:"2025-01-08", category:"Deploy API"},
];

app.get("/", (req, res) => {
  res.send("Expense Tracker API is running");
});

// CREATE expense
app.post("/expenses", (req, res) => {
  const { expense, amount, date, category } = req.body;

  if (!expense || !amount || !date || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newExpense = {
    id: nextId++,
    expense,
    amount,
    date,
    category,
  };

  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

// READ all expenses
app.get("/expenses", (req, res) => {
  res.status(200).json(expenses);
});

// READ single expense
app.get("/expenses/:id", (req, res) => {
  const expense = expenses.find(e => e.id === parseInt(req.params.id));
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  res.json(expense);
});

// UPDATE expense
app.put("/expenses/:id", (req, res) => {
  const expense = expenses.find(e => e.id === parseInt(req.params.id));
  if (!expense) return res.status(404).json({ error: "Expense not found" });

  const { expense: name, amount, date, category } = req.body;

  expense.expense = name || expense.expense;
  expense.amount = amount || expense.amount;
  expense.date = date || expense.date;
  expense.category = category || expense.category;

  res.json(expense);
});

// DELETE expense
app.delete("/expenses/:id", (req, res) => {
  const index = expenses.findIndex(e => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Expense not found" });

  expenses.splice(index, 1);
  res.json({ message: "Expense deleted successfully" });
});



app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});

const PORT = process.env.PORT; 
app.listen(PORT,() => {
  console.log('API live on port ${PORT}');
});