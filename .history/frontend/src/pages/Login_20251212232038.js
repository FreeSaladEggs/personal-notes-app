import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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
    <main className="container mt-4" style={{minHeight: 'calc(100vh - var(--header-height))'}}>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card">
            <div className="card-header text-center">
              <h1 className="mb-2">Admin Login</h1>
              <p style={{color: 'var(--text-muted)', marginBottom: 0}}>
                Enter your credentials to access the admin panel
              </p>
            </div>
            <div className="card-body">
              <form onSubmit={login}>
                <div className="form-group">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUser(e.target.value)}
                    className="form-input"
                    required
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
                    required
                  />
                </div>

                <div className="text-center mt-4">
                  <button type="submit" className="btn btn-primary">
                    Login
                  </button>
                </div>
              </form>
            </div>
            <div className="card-footer text-center">
              <Link to="/" className="btn btn-secondary">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
