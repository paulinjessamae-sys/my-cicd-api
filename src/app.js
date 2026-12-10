const express = require("express");
const { calculateTotal } = require("./mathUtils");

const app = express();
app.use(express.json());

// Health Check Endpoint (Kinahanglan ni sa Phase 3 Verification!)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "API is running smoothly!",
    timestamp: new Date().toISOString()
  });
});

// Sample Endpoint
app.get("/api/items", (req, res) => {
  res.status(200).json([
    { id: 1, name: "Iced Coffee", price: 120 },
    { id: 2, name: "Matcha Latte", price: 150 }
  ]);
});

// Sample Calculation Endpoint
app.post("/api/calculate", (req, res) => {
  try {
    const { price, quantity } = req.body;
    const total = calculateTotal(price, quantity);
    res.status(200).json({ total });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = app;