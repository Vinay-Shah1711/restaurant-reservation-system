// src/components/AdminDashboard.jsx
// Owner ke liye — Reservations table + Analytics (tab switch se) — same hidden-dot login se access hota hai

import { useState, useEffect } from "react";
import { getAllReservations, updateReservationStatus } from "../api/api";
import AnalyticsDashboard from "./AnalyticsDashboard";

function flagRiskyCustomers(reservations) {
  const noShowCounts = {};
  reservations.forEach((r) => {
    if (r.status === "No-Show") {
      noShowCounts[r.customerPhone] = (noShowCounts[r.customerPhone] || 0) + 1;
    }
  });
  return reservations.map((r) => ({
    ...r,
    isRisky: (noShowCounts[r.customerPhone] || 0) > 0 && r.status === "Confirmed",
    pastNoShows: noShowCounts[r.customerPhone] || 0,
  }));
}

export default function AdminDashboard() {
  const [tab, setTab] = useState("reservations"); // "reservations" | "analytics"
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
  }, []);

  async function loadReservations() {
    setLoading(true);
    const data = await getAllReservations();
    setReservations(flagRiskyCustomers(data));
    setLoading(false);
  }

  async function handleStatusChange(id, newStatus) {
    await updateReservationStatus(id, newStatus);
    loadReservations();
  }

  const riskyCount = reservations.filter((r) => r.isRisky).length;

  return (
    <div className="admin-dashboard">
      <div className="admin-tabs">
        <button
          className={`admin-tab ${tab === "reservations" ? "active" : ""}`}
          onClick={() => setTab("reservations")}
        >
          📋 Reservations
        </button>
        <button
          className={`admin-tab ${tab === "analytics" ? "active" : ""}`}
          onClick={() => setTab("analytics")}
        >
          📊 Analytics
        </button>
      </div>

      {tab === "analytics" ? (
        <AnalyticsDashboard />
      ) : loading ? (
        <p className="loading-text">Loading reservations...</p>
      ) : (
        <>
          <div className="admin-header">
            <h2>All Reservations</h2>
            {riskyCount > 0 && (
              <span className="risk-summary">
                ⚠️ {riskyCount} booking{riskyCount > 1 ? "s" : ""} with no-show history
              </span>
            )}
          </div>

          {reservations.length === 0 ? (
            <p>No reservations yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Guests</th>
                  <th>Table</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((r) => (
                  <tr key={r._id} className={r.isRisky ? "risky-row" : ""}>
                    <td>
                      {r.customerName}
                      {r.isRisky && (
                        <span className="risk-badge" title={`${r.pastNoShows} past no-show(s)`}>
                          ⚠️ Risky
                        </span>
                      )}
                    </td>
                    <td>{r.customerPhone}</td>
                    <td>{r.date}</td>
                    <td>{r.time}</td>
                    <td>{r.partySize}</td>
                    <td>{r.table?.tableNumber || "-"}</td>
                    <td>
                      <span className={`status-badge ${r.status.toLowerCase().replace("-", "")}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={r.status}
                        onChange={(e) => handleStatusChange(r._id, e.target.value)}
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Completed">Completed</option>
                        <option value="No-Show">No-Show</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}