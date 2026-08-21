// models/Reservation.js
// Ek actual booking ka record — kaun aa raha hai, kab, kitne log, kaunsa table

const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    partySize: { type: Number, required: true }, // kitne log aa rahe hain
    date: { type: String, required: true }, // "2026-08-15" format
    time: { type: String, required: true }, // "19:30" format
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table" }, // kaunsa table assign hua
    status: {
      type: String,
      enum: ["Confirmed", "Cancelled", "Completed", "No-Show"],
      default: "Confirmed",
    },
    specialRequest: { type: String }, // "birthday cake chahiye", "window seat", etc.
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);