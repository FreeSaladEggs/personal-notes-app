import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles.css";
import "../footer.css";

function PostPage() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/posts/${id}`)
      .then((res) => res.json())
      .then(setPost);
  }, [id]);

  const remove = async () => {
    await fetch(`http://localhost:5000/posts/${id}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });

    window.location.href = "/";
  };

  if (!post) return <h2>Loading...</h2>;

  return (
    <main className="main-content">
      <article className="post-detail">
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <span>5 min read</span>
            <span className="post-category">{post.category}</span>
          </div>
        </header>
        
        {post.image && (
          <div className="post-image-container">
            <img src={`http://localhost:5000${post.image}`} alt={post.title} className="post-image" />
          </div>
        )}
        
        <div className="post-body">
          <p>{post.body || post.content}</p>
        </div>

        {token && (
          <footer className="post-actions">
            <a href={`/edit/${id}`} className="edit-button">
              Edit
            </a>
            <button onClick={remove} className="delete-button">
              Delete
            </button>
          </footer>
        )}
      </article>
    </main>
  );
}

export default PostPage;
