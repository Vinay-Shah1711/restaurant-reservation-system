// src/components/AnalyticsDashboard.jsx
// UNIQUE FEATURE: Owner Analytics — peak hours, booking status breakdown,
// Thali pre-order count, sab existing reservation data se derive hota hai, koi extra DB field nahi chahiye

import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { getAllReservations } from "../api/api";

const STATUS_COLORS = {
  Confirmed: "#1e7e34",
  Cancelled: "#c62828",
  Completed: "#1565c0",
  "No-Show": "#888888",
};

export default function AnalyticsDashboard() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllReservations().then((data) => {
      setReservations(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="loading-text">Loading analytics...</p>;
  if (reservations.length === 0) return <p className="loading-text">No data yet to show analytics.</p>;

  // ---- Peak hours data: kitni bookings har time slot pe hain ----
  const hourCounts = {};
  reservations.forEach((r) => {
    hourCounts[r.time] = (hourCounts[r.time] || 0) + 1;
  });
  const peakHoursData = Object.entries(hourCounts)
    .map(([time, count]) => ({ time, bookings: count }))
    .sort((a, b) => a.time.localeCompare(b.time));

  // ---- Status breakdown ----
  const statusCounts = {};
  reservations.forEach((r) => {
    statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
  });
  const statusData = Object.entries(statusCounts).map(([status, count]) => ({ status, count }));

  // ---- Thali pre-orders count (specialRequest field se "[PRE-ORDER:" dhundo) ----
  const thaliPreOrders = reservations.filter((r) =>
    r.specialRequest?.startsWith("[PRE-ORDER:")
  ).length;

  // ---- No-show rate ----
  const noShowCount = statusCounts["No-Show"] || 0;
  const noShowRate = ((noShowCount / reservations.length) * 100).toFixed(1);

  return (
    <div className="analytics-grid">
      {/* Summary cards */}
      <div className="stat-cards">
        <div className="stat-card">
          <span className="stat-number">{reservations.length}</span>
          <span className="stat-label">Total Bookings</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{thaliPreOrders}</span>
          <span className="stat-label">Thali Pre-orders</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{noShowRate}%</span>
          <span className="stat-label">No-Show Rate</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{statusCounts["Confirmed"] || 0}</span>
          <span className="stat-label">Upcoming (Confirmed)</span>
        </div>
      </div>

      {/* Peak hours chart */}
      <div className="chart-box">
        <h4>Peak Booking Hours</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={peakHoursData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0e4d8" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="bookings" fill="#c1522b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Status breakdown chart */}
      <div className="chart-box">
        <h4>Booking Status Breakdown</h4>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={(entry) => `${entry.status}: ${entry.count}`}
            >
              {statusData.map((entry, i) => (
                <Cell key={i} fill={STATUS_COLORS[entry.status] || "#ccc"} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}