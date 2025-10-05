import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const users = {
  admin: { username: "admin", password: "admin", role: "ADMIN" },
  user: { username: "user", password: "user", role: "USER" },
  family: { username: "family", password: "family", role: "FAMILY" },
};

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page reload

    const user = Object.values(users).find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("role", user.role);
      if (user.role === "ADMIN") navigate("/admin");
      else if (user.role === "USER") navigate("/user");
      else if (user.role === "FAMILY") navigate("/family");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Medicine Management</h1>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
