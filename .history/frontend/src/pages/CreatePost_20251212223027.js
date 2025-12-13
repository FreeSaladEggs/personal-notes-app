import { useState } from "react";
import "./create.css";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  if (!token) return <h2>Unauthorized</h2>; // Now safe

  const create = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ title, content }),
    });

    window.location.href = "/";
  };

  return (
  <>
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">Personal Notes</a>
        <nav className="nav">
          <a href="/" className="nav-link">Home</a>
          <a href="/create" className="nav-link">Create</a>
          <button onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }} className="nav-button">Logout</button>
        </nav>
      </div>
    </header>

    <main className="main-content">
      <div className="create-post-card">
        <h1 className="create-post-title">Create Post</h1>
        <form onSubmit={create} className="create-form">
          <div>
            <label className="form-label">Title</label>
            <input
              type="text"
              placeholder="Post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Content</label>
            <textarea
              placeholder="Content..."
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="form-input form-textarea"
            />
          </div>
          <button type="submit" className="create-button">Create</button>
        </form>
      </div>
    </main>

    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-title">Personal Notes</h3>
          <p>A modern blog platform</p>
          <div className="footer-social">
            <a href="#" className="social-icon">X</a>
            <a href="#" className="social-icon">G</a>
          </div>
        </div>
        <div className="footer-column">
          <h3 className="footer-title">Links</h3>
          <div className="footer-links">
            <a href="/" className="footer-link">Home</a>
            <a href="/create" className="footer-link">Create</a>
          </div>
        </div>
        <div className="footer-column">
          <h3 className="footer-title">Categories</h3>
          <div className="footer-links">
            <a href="#" className="footer-link">Tech</a>
            <a href="#" className="footer-link">Personal</a>
          </div>
        </div>
        <div className="footer-column">
          <h3 className="footer-title">Legal</h3>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Terms</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Personal Notes. All rights reserved.</p>
      </div>
    </footer>
  </>
);
}

export default CreatePost;
