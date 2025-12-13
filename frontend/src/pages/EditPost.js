import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles.css";
import "../footer.css";

function EditPost() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("personal");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    fetch(`http://localhost:5000/posts/${id}`)
      .then((res) => res.json())
      .then((p) => {
        setTitle(p.title);
        setContent(p.body || p.content);
        setCategory(p.category || 'personal');
        setCurrentImage(p.image || '');
      });
  }, [id, token]); // include token in deps

  if (!token) return <h2>Unauthorized</h2>;

  const update = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('body', content);
    formData.append('category', category);
    if (image) {
      formData.append('image', image);
    }

    await fetch(`http://localhost:5000/posts/${id}`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + token,
      },
      body: formData,
    });

    window.location.href = `/post/${id}`;
  };

  return (
    <main className="container mt-4 mb-4">
      <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div className="card-header">
          <h1 className="mb-2">Edit Post</h1>
          <p style={{color: 'var(--text-muted)', marginBottom: 0}}>
            Update your post content, image, or category
          </p>
        </div>
        <div className="card-body">
          <form onSubmit={update}>
            <div className="form-group mb-4">
              <label className="form-label">Post Title</label>
              <input
                type="text"
                placeholder="Enter an engaging title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                <option value="technology">Technology</option>
                <option value="personal">Personal</option>
                <option value="tutorials">Tutorials</option>
              </select>
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Featured Image</label>
              {currentImage && (
                <div className="mb-4 p-3" style={{
                  background: 'var(--bg-primary)',
                  border: 'var(--border-width) solid var(--border-ink)',
                  borderRadius: 'var(--border-radius)'
                }}>
                  <div className="d-flex align-items-center gap-3">
                    <img 
                      src={`http://localhost:5000${currentImage}`} 
                      alt="Current" 
                      style={{ 
                        width: '120px', 
                        height: '120px', 
                        objectFit: 'cover',
                        border: 'var(--border-width) solid var(--border-ink)',
                        borderRadius: 'var(--border-radius)'
                      }} 
                    />
                    <div>
                      <h4 className="mb-1">Current Image</h4>
                      <p style={{color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 0}}>
                        Upload a new image to replace this one
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="form-input"
              />
              <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                Leave empty to keep current image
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
              />
            </div>
            
            <div className="rule-bar mb-4"></div>
            
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <Link to={`/post/${id}`} className="btn btn-secondary">
                  Cancel
                </Link>
              </div>
              <Link to={`/post/${id}`} className="btn btn-secondary">
                ← View Post
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default EditPost;
