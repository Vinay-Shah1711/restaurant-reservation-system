// src/api/api.js
// Ye file backend se saari baat-cheet ka central jagah hai
// Har component seedha fetch() likhne ki jagah yahan se functions import karega

const API_URL = "http://localhost:5000/api"; // deploy karte waqt isse Render URL se replace karna hai

export async function getRestaurant() {
  const res = await fetch(`${API_URL}/restaurants`);
  return res.json();
}

export async function getTables() {
  const res = await fetch(`${API_URL}/tables`);
  return res.json();
}

export async function checkAvailability(date, time, partySize) {
  const res = await fetch(
    `${API_URL}/reservations/check-availability?date=${date}&time=${time}&partySize=${partySize}`
  );
  return res.json();
}

export async function createReservation(data) {
  const res = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getAllReservations() {
  const res = await fetch(`${API_URL}/reservations`);
  return res.json();
}

export async function updateReservationStatus(id, status) {
  const res = await fetch(`${API_URL}/reservations/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}