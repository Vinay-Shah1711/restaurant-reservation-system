// routes/restaurants.js
// Restaurant ki basic info get/update karna (timing, address, etc.)

const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// GET /api/restaurants — restaurant info dekho (abhi single restaurant hai)
router.get("/", async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne();
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/restaurants — restaurant setup karo (pehli baar, ek hi hoga)
router.post("/", async (req, res) => {
  try {
    const existing = await Restaurant.findOne();
    if (existing) {
      return res.status(400).json({ error: "Restaurant already exists, use PATCH to update" });
    }
    const restaurant = new Restaurant(req.body);
    const saved = await restaurant.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /api/restaurants/:id — info update karo
router.patch("/:id", async (req, res) => {
  try {
    const updated = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;