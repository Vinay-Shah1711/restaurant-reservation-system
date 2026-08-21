// src/App.jsx

import { useState } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AdminDashboard from "./components/AdminDashboard";
import AdminAccess from "./components/Adminaccess";
import ChatWidget from "./components/ChatWidget";
import "./App.css";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(sessionStorage.getItem("isAdmin") === "true");

  function handleLogout() {
    sessionStorage.removeItem("isAdmin");
    setIsAdmin(false);
  }

  return (
    <>
      <Navbar />
      <div className="page-content">
        {isAdmin ? (
          <>
            <div className="admin-bar">
              <span>Admin Panel</span>
              <button className="logout-btn" onClick={handleLogout}>
                Back to Website
              </button>
            </div>
            <AdminDashboard />
          </>
        ) : (
          <HomePage />
        )}
      </div>

      {!isAdmin && <AdminAccess onLogin={() => setIsAdmin(true)} />}
        {!isAdmin && <ChatWidget />}
    </>
  );
}