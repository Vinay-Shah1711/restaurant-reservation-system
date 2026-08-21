// src/components/AdminAccess.jsx
// UNIQUE FEATURE (part of design): Ek chhota sa dot, corner mein — kisi customer ka
// dhyan nahi jayega isper, lekin owner ko pata hai kahan click karna hai.
// Click karte hi sirf ek chhota inline password box khulta hai — koi bada modal/heading nahi,
// taaki admin access "hidden in plain sight" rahe.
//
// NOTE: Ye client-side password check hai (demo/basic). Production ke liye proper
// backend JWT authentication future upgrade ke roop mein add kiya ja sakta hai.

import { useState } from "react";

const ADMIN_PASSWORD = "admin123"; // TODO: isse change karo apne actual password se

export default function AdminAccess({ onLogin }) {
  const [showBox, setShowBox] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("isAdmin", "true");
      onLogin();
    } else {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div className="admin-dot-wrapper">
      <button
        className="admin-dot"
        onClick={() => setShowBox(!showBox)}
        aria-label="Admin"
      />

      {showBox && (
        <form className="admin-inline-box" onSubmit={handleLogin}>
          <input
            type="password"
            autoFocus
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            className={error ? "input-error" : ""}
          />
        </form>
      )}
    </div>
  );
}