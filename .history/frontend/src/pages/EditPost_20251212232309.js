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
    <main className="main-content">
      <div className="create-post-card">
        <h1 className="create-post-title">Edit Post</h1>
        <form onSubmit={update} className="create-form">
          <div>
            <label className="form-label">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>
          
          <div>
            <label className="form-label">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input"
            >
              <option value="technology">Technology</option>
              <option value="personal">Personal</option>
              <option value="tutorials">Tutorials</option>
            </select>
          </div>
          
          <div>
            <label className="form-label">Image</label>
            {currentImage && (
              <div className="current-image">
                <img src={`http://localhost:5000${currentImage}`} alt="Current" style={{ width: '100px', height: '100px', objectFit: 'cover', marginBottom: '10px' }} />
                <p>Current image</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="form-input"
            />
            <small style={{ color: '#666' }}>Leave empty to keep current image</small>
          </div>
          
          <div>
            <label className="form-label">Content</label>
            <textarea
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="form-input form-textarea"
            />
          </div>
          
          <button type="submit" className="create-button">Save Changes</button>
        </form>
      </div>
    </main>
  );
}

export default EditPost;
