import { useState } from "react";
import "../blog.css";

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
    <div className="login-box card">
      <h2>Admin Login</h2>

      <form onSubmit={login}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />

        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;
