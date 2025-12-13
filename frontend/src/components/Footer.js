import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <h3>Personal Notes</h3>
          <p className="footer-description">
            A modern blog platform for sharing thoughts, ideas, and stories with the world.
          </p>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="Twitter">
              X
            </a>
            <a href="#" className="social-link" aria-label="GitHub">
              G
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-column">
          <h4>Navigation</h4>
          <div className="footer-links">
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/create" className="footer-link">Create Post</Link>
            <Link to="/login" className="footer-link">Admin</Link>
          </div>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h4>Categories</h4>
          <div className="footer-links">
            <a href="#" className="footer-link">Technology</a>
            <a href="#" className="footer-link">Personal</a>
            <a href="#" className="footer-link">Tutorials</a>
          </div>
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h4>Legal</h4>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Contact</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Personal Notes. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
