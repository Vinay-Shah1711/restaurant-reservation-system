// models/Table.js
// Restaurant mein kitne tables hain aur har table mein kitni seats hain

const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema(
  {
    tableNumber: { type: String, required: true }, // "T1", "T2", etc.
    capacity: { type: Number, required: true }, // kitne log baith sakte hain (e.g. 4)
    location: { type: String, default: "Main Hall" }, // "Main Hall", "AC Section", "Outdoor"
  },
  { timestamps: true }
);

module.exports = mongoose.model("Table", tableSchema);