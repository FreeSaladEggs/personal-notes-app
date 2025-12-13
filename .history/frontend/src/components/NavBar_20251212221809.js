import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h2>Personal Notes</h2>
        </Link>

        <nav className="navbar-nav">
          <Link to="/" className="nav-link">Home</Link>
          {token && <Link to="/create" className="nav-link">Create</Link>}
          {!token && <Link to="/login" className="nav-link">Admin</Link>}
          {token && <button onClick={logout} className="nav-button">Logout</button>}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
