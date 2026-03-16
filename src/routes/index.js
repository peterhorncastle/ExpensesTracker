const { Router } = require("express");
const expenseRoutes = require("./expenses");

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Expenses Tracker API is running" });
});

router.use("/expenses", expenseRoutes);

module.exports = router;
