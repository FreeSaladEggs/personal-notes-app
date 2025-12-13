import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";
import "../footer.css";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("personal");
  const [image, setImage] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const token = localStorage.getItem("token");

  if (!token) return <h2>Unauthorized</h2>;

  const create = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('body', content);
    formData.append('category', category);
    if (image) {
      formData.append('image', image);
    }

    await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
      body: formData,
    });

    window.location.href = "/";
  };

  return (
    <main className="container mt-4 mb-4">
      <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div className="card-header">
          <h1 className="mb-2">Create New Post</h1>
          <p style={{color: 'var(--text-muted)', marginBottom: 0}}>
            Share your thoughts with the world
          </p>
        </div>
        <div className="card-body">
          <form onSubmit={create}>
            <div className="form-group mb-4">
              <label className="form-label">Post Title</label>
              <input
                type="text"
                placeholder="Enter an engaging title for your post"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                required
              />
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Category</label>
              <div className="custom-dropdown">
                <button 
                  type="button" 
                  className="custom-dropdown-trigger"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                  <span className="dropdown-arrow">▼</span>
                </button>
                {isDropdownOpen && (
                  <div className="custom-dropdown-menu">
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setCategory('technology'); setIsDropdownOpen(false);}}
                    >
                      Technology
                    </div>
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setCategory('personal'); setIsDropdownOpen(false);}}
                    >
                      Personal
                    </div>
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setCategory('tutorials'); setIsDropdownOpen(false);}}
                    >
                      Tutorials
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Featured Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="form-input"
              />
              <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                Optional: Add an image to make your post more engaging
              </small>
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Post Content</label>
              <textarea
                placeholder="Write your post content here..."
                rows="10"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="form-textarea"
                style={{minHeight: '200px'}}
                required
              />
            </div>
            
            <div className="rule-bar mb-4"></div>
            
            <div className="d-flex justify-content-between align-items-center">
              <button type="submit" className="btn btn-primary">
                Publish Post
              </button>
              <Link to="/" className="btn btn-secondary">
                ← Back to Posts
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default CreatePost;
