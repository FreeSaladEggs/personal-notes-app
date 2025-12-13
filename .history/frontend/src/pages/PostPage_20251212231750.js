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
    <main className="container mt-4">
      <article className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div className="card-header">
          <h1>{post.title}</h1>
          <div className="post-meta">
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <span>5 min read</span>
            <span className="tag">{post.category}</span>
          </div>
        </div>
        
        {post.image && (
          <div className="card-body" style={{padding: 0}}>
            <img src={`http://localhost:5000${post.image}`} alt={post.title} style={{width: '100%', height: '300px', objectFit: 'cover'}} />
          </div>
        )}
        
        <div className="card-body">
          <div className="post-body">
            <p>{post.body || post.content}</p>
          </div>
        </div>

        {token && (
          <div className="card-footer">
            <a href={`/edit/${id}`} className="btn btn-secondary me-2">
              Edit
            </a>
            <button onClick={remove} className="btn btn-accent">
              Delete
            </button>
          </div>
        )}
      </article>
    </main>
  );
}

export default PostPage;
