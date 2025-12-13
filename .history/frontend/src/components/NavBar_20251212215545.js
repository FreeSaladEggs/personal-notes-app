import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="navbar">
      <h2>Personal Notes</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        {token && <Link to="/create">Create</Link>}
        {!token && <Link to="/login">Admin</Link>}
        {token && <button onClick={logout}>Logout</button>}
      </div>
    </div>
  );
}

export default Navbar;
