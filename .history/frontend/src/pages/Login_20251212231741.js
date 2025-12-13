import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import "../footer.css";

function Login() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");

  const login = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <main className="main-content">
      <div className="login-container">
        <div className="login-card">
          <header className="login-header">
            <h1 className="login-title">Admin Login</h1>
            <p className="login-subtitle">Enter your credentials to access the admin panel</p>
          </header>

          <form onSubmit={login} className="login-form">
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUser(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPass(e.target.value)}
                className="form-input"
              />
            </div>

            <button type="submit" className="login-button">Login</button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Login;
