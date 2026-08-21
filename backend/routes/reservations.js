// routes/reservations.js
// Core booking logic — availability check karna aur reservation create karna

const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

// Helper: check karo ki given date/time pe kaunse tables khaali hain
async function findAvailableTable(date, time, partySize) {
  // Saare tables jo party size accommodate kar sakte hain (capacity >= partySize)
  const suitableTables = await Table.find({ capacity: { $gte: partySize } }).sort({ capacity: 1 });
  // capacity: 1 se sort matlab sabse chhota suitable table pehle try hoga (efficient allocation)

  // Us date/time pe already booked tables dhundo
  const existingReservations = await Reservation.find({
    date,
    time,
    status: "Confirmed",
  });
  const bookedTableIds = existingReservations.map((r) => r.table?.toString());

  // Jo table booked list mein nahi hai, wo available hai
  const availableTable = suitableTables.find(
    (t) => !bookedTableIds.includes(t._id.toString())
  );

  return availableTable || null;
}

// GET /api/reservations — saari bookings dekho (admin/dashboard ke liye)
router.get("/", async (req, res) => {
  try {
    const reservations = await Reservation.find().populate("table").sort({ date: 1, time: 1 });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reservations/check-availability?date=2026-08-15&time=19:30&partySize=4
// Customer ko dikhane ke liye — pehle check karo table hai ya nahi
router.get("/check-availability", async (req, res) => {
  try {
    const { date, time, partySize } = req.query;
    if (!date || !time || !partySize) {
      return res.status(400).json({ error: "date, time, partySize required" });
    }
    const table = await findAvailableTable(date, time, Number(partySize));
    res.json({
      available: !!table,
      table: table || null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reservations — naya booking banao
router.post("/", async (req, res) => {
  try {
    const { customerName, customerPhone, partySize, date, time, specialRequest } = req.body;

    if (!customerName || !customerPhone || !partySize || !date || !time) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Pehle available table dhundo
    const table = await findAvailableTable(date, time, partySize);
    if (!table) {
      return res.status(409).json({ error: "No table available for this date/time/party size" });
    }

    // Booking create karo
    const reservation = new Reservation({
      customerName,
      customerPhone,
      partySize,
      date,
      time,
      table: table._id,
      specialRequest,
    });
    const saved = await reservation.save();
    const populated = await saved.populate("table");

    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /api/reservations/:id — status update karo (cancel, complete, no-show mark karna)
router.patch("/:id", async (req, res) => {
  try {
    const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("table");
    if (!updated) return res.status(404).json({ error: "Reservation not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/reservations/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Reservation.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Reservation not found" });
    res.json({ message: "Reservation deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;