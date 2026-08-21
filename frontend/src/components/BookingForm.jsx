// src/components/BookingForm.jsx
// UNIQUE FEATURE (Thali pre-order) + UNIQUE FEATURE (WhatsApp Confirmation)
// WhatsApp confirmation uses a free wa.me link — no paid API needed, opens WhatsApp
// with a pre-filled message so the customer just taps "Send"

import { useState } from "react";
import { checkAvailability, createReservation } from "../api/api";

const TIME_SLOTS = [
  { label: "12:00 PM", value: "12:00" },
  { label: "12:30 PM", value: "12:30" },
  { label: "1:00 PM", value: "13:00" },
  { label: "1:30 PM", value: "13:30" },
  { label: "2:00 PM", value: "14:00" },
  { label: "7:00 PM", value: "19:00" },
  { label: "7:30 PM", value: "19:30" },
  { label: "8:00 PM", value: "20:00" },
  { label: "8:30 PM", value: "20:30" },
  { label: "9:00 PM", value: "21:00" },
  { label: "9:30 PM", value: "21:30" },
];

const THALI_OPTIONS = [
  { label: "No pre-order — I'll order at the table", value: "" },
  { label: "Regular Thali (Unlimited) - ₹220", value: "Regular Thali" },
  { label: "Special Kathiyawadi Thali - ₹280", value: "Special Kathiyawadi Thali" },
  { label: "Kids Thali - ₹150", value: "Kids Thali" },
];

// Time slot value ko readable format mein convert karo (e.g. "19:30" -> "7:30 PM")
function formatTime(value) {
  const match = TIME_SLOTS.find((s) => s.value === value);
  return match ? match.label : value;
}

// Date ko readable format mein convert karo (e.g. "2026-08-20" -> "20 Aug 2026")
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getTodayString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function BookingForm() {
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    partySize: 2,
    date: "",
    time: "",
    thaliPreOrder: "",
    specialRequest: "",
  });
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    // Phone number: sirf digits, max 10 characters
    if (name === "customerPhone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm({ ...form, customerPhone: digitsOnly });
      return;
    }

    // Name: sirf letters aur spaces allow karo
    if (name === "customerName") {
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, "");
      setForm({ ...form, customerName: lettersOnly });
      return;
    }

    // Party size: 1 se 20 ke beech rakho
    if (name === "partySize") {
      let num = Number(value);
      if (num > 20) num = 20;
      if (num < 1) num = 1;
      setForm({ ...form, partySize: num });
      return;
    }

    setForm({ ...form, [name]: value });
  }

  // Submit se pehle saari fields validate karo
  function validateForm() {
    const errors = {};

    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      errors.customerName = "Please enter a valid name";
    }

    if (form.customerPhone.length !== 10) {
      errors.customerPhone = "Phone number must be exactly 10 digits";
    }

    if (!form.date) {
      errors.date = "Please select a date";
    }

    if (!form.time) {
      errors.time = "Please select a time slot";
    }

    if (form.partySize < 1 || form.partySize > 20) {
      errors.partySize = "Guests must be between 1 and 20";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      setStatus("error");
      setMessage("Please fix the errors above before submitting.");
      return;
    }

    setStatus("checking");
    setMessage("Checking availability...");
    setConfirmedBooking(null);

    try {
      const availability = await checkAvailability(form.date, form.time, form.partySize);

      if (!availability.available) {
        setStatus("unavailable");
        setMessage("Sorry, no table available for this slot. Please try a different time.");
        return;
      }

      const notePrefix = form.thaliPreOrder
        ? `[PRE-ORDER: ${form.thaliPreOrder} x${form.partySize}] `
        : "";

      const payload = {
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        partySize: form.partySize,
        date: form.date,
        time: form.time,
        specialRequest: notePrefix + form.specialRequest,
      };

      const result = await createReservation(payload);

      if (result.error) {
        setStatus("error");
        setMessage(result.error);
      } else {
        const thaliNote = form.thaliPreOrder
          ? ` Kitchen will have your ${form.thaliPreOrder} ready when you arrive!`
          : "";
        setStatus("booked");
        setMessage(`🎉 Table ${result.table.tableNumber} reserved!${thaliNote}`);

        // WhatsApp confirmation button dikhane ke liye booking details save karo
        setConfirmedBooking({
          customerPhone: form.customerPhone,
          tableNumber: result.table.tableNumber,
          date: form.date,
          time: form.time,
          partySize: form.partySize,
        });

        setForm({
          customerName: "",
          customerPhone: "",
          partySize: 2,
          date: "",
          time: "",
          thaliPreOrder: "",
          specialRequest: "",
        });
      }
    } catch (err) {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  // WhatsApp link banao — pre-filled message ke saath, koi paid API nahi chahiye
  function getWhatsAppLink() {
    if (!confirmedBooking) return "#";
    const { tableNumber, date, time, partySize } = confirmedBooking;
    const text = `Hi! My table reservation at Kathiyawadi Rasoi is confirmed ✅%0A%0A📅 Date: ${formatDate(
      date
    )}%0A🕐 Time: ${formatTime(time)}%0A👥 Guests: ${partySize}%0A🪑 Table: ${tableNumber}%0A%0ASee you there!`;
    // Phone number ke saath bhejna ho to +91 wala format use karo, abhi generic share link
    return `https://wa.me/?text=${text}`;
  }

  return (
    <div className="card-3d booking-card">
      <div className="booking-header">
        <h2>Reserve Your Table</h2>
        <p className="subtitle">Quick, easy, and confirmed instantly</p>
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Your Name
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            placeholder="Rahul Shah"
            maxLength={40}
            required
          />
          {fieldErrors.customerName && <span className="field-error">{fieldErrors.customerName}</span>}
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            name="customerPhone"
            value={form.customerPhone}
            onChange={handleChange}
            placeholder="9876543210"
            maxLength={10}
            inputMode="numeric"
            required
          />
          {fieldErrors.customerPhone && <span className="field-error">{fieldErrors.customerPhone}</span>}
        </label>

        <div className="form-row">
          <label>
            Date
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              min={getTodayString()}
              required
            />
            {fieldErrors.date && <span className="field-error">{fieldErrors.date}</span>}
          </label>

          <label>
            Guests
            <input
              type="number"
              name="partySize"
              min="1"
              max="20"
              value={form.partySize}
              onChange={handleChange}
              required
            />
            {fieldErrors.partySize && <span className="field-error">{fieldErrors.partySize}</span>}
          </label>
        </div>

        <label>
          Select Time Slot
          <div className="time-slot-grid">
            {TIME_SLOTS.map((slot) => (
              <button
                type="button"
                key={slot.value}
                className={`time-slot-btn ${form.time === slot.value ? "selected" : ""}`}
                onClick={() => setForm({ ...form, time: slot.value })}
              >
                {slot.label}
              </button>
            ))}
          </div>
          {fieldErrors.time && <span className="field-error">{fieldErrors.time}</span>}
        </label>

        <label className="thali-select-label">
          🍛 Pre-order Thali <span className="fast-service-tag">Get faster service!</span>
          <select name="thaliPreOrder" value={form.thaliPreOrder} onChange={handleChange}>
            {THALI_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        {form.thaliPreOrder && (
          <p className="thali-note">
            ✓ Kitchen will start preparing your {form.thaliPreOrder} in advance for {form.partySize}{" "}
            guest(s) — served fresh right when you arrive!
          </p>
        )}

        <label>
          Special Request (optional)
          <textarea
            name="specialRequest"
            value={form.specialRequest}
            onChange={handleChange}
            placeholder="e.g. window seat, birthday celebration"
          />
        </label>

        <button type="submit" className="submit-btn" disabled={status === "checking"}>
          {status === "checking" ? "Checking availability..." : "Book Table"}
        </button>
      </form>

      {message && <p className={`status-message ${status}`}>{message}</p>}

      {/* UNIQUE FEATURE: WhatsApp confirmation button — sirf successful booking ke baad dikhta hai */}
      {confirmedBooking && (
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          📲 Send Confirmation to WhatsApp
        </a>
      )}
    </div>
  );
}