import { useState } from "react";
import "../styles.css";
import "../footer.css";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("personal");
  const [image, setImage] = useState(null);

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
    <main className="container mt-4">
      <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div className="card-header">
          <h1>Create Post</h1>
        </div>
        <div className="card-body">
          <form onSubmit={create}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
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
            
            <div className="form-group">
              <label className="form-label">Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea
                placeholder="Content..."
                rows="8"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="form-textarea"
              />
            </div>
            
            <button type="submit" className="btn btn-primary">Create Post</button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default CreatePost;
