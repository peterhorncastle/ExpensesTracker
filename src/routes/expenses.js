const { Router } = require("express");

const router = Router();

let expenses = [];
let nextId = 1;

// GET all expenses
router.get("/", (req, res) => {
  res.json(expenses);
});

// GET expense by id
router.get("/:id", (req, res) => {
  const expense = expenses.find((e) => e.id === parseInt(req.params.id));
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  res.json(expense);
});

// CREATE expense
router.post("/", (req, res) => {
  const { description, amount, category } = req.body;
  if (!description || amount == null) {
    return res.status(400).json({ error: "Description and amount are required" });
  }
  const expense = {
    id: nextId++,
    description,
    amount: parseFloat(amount),
    category: category || "general",
    date: new Date().toISOString(),
  };
  expenses.push(expense);
  res.status(201).json(expense);
});

// UPDATE expense
router.put("/:id", (req, res) => {
  const expense = expenses.find((e) => e.id === parseInt(req.params.id));
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  const { description, amount, category } = req.body;
  if (description) expense.description = description;
  if (amount != null) expense.amount = parseFloat(amount);
  if (category) expense.category = category;
  res.json(expense);
});

// DELETE expense
router.delete("/:id", (req, res) => {
  const index = expenses.findIndex((e) => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Expense not found" });
  expenses.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
