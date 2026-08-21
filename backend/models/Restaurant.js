// models/Restaurant.js
// Restaurant ki basic info store karta hai (abhi ke liye ek hi restaurant chalega, multi-restaurant support baad mein)

const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String },
    phone: { type: String },
    openingTime: { type: String, default: "11:00" }, // 24hr format "HH:MM"
    closingTime: { type: String, default: "23:00" },
    slotDurationMinutes: { type: Number, default: 90 }, // ek booking slot kitni der ka hota hai
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);