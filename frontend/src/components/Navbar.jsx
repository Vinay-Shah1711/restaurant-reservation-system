// src/components/Navbar.jsx

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">🍛 Kathiyawadi Rasoi</span>
      <div className="navbar-right">
        <span className="nav-tagline">Table Reservations</span>
        <ThemeToggle />
      </div>
    </nav>
  );
}