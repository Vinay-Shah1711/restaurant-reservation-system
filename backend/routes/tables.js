// routes/tables.js
// Restaurant ke tables manage karna (add karna, list dekhna)

const express = require("express");
const router = express.Router();
const Table = require("../models/Table");

// GET /api/tables — saare tables list karo
router.get("/", async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tables — naya table add karo (owner setup ke time use hoga)
router.post("/", async (req, res) => {
  try {
    const table = new Table(req.body);
    const saved = await table.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/tables/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Table.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Table not found" });
    res.json({ message: "Table deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;