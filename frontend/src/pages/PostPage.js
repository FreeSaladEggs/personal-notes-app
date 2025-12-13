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
    <main className="container mt-4 mb-4">
      <article className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div className="card-header">
          <h1 className="mb-2">{post.title}</h1>
          <div className="post-meta">
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="mx-2">•</span>
            <span>5 min read</span>
            <span className="mx-2">•</span>
            <span className="tag">{post.category}</span>
          </div>
        </div>
        
        {post.image && (
          <div className="mb-4">
            <img 
              src={`http://localhost:5000${post.image}`} 
              alt={post.title} 
              style={{
                width: '100%', 
                height: '400px', 
                objectFit: 'cover',
                border: 'var(--border-width) solid var(--border-ink)',
                borderRadius: 'var(--border-radius)'
              }} 
            />
          </div>
        )}
        
        <div className="card-body">
          <div className="post-body" style={{fontSize: '1.125rem', lineHeight: '1.8'}}>
            <p>{post.body || post.content}</p>
          </div>
        </div>

        {token && (
          <div className="card-footer">
            <div className="rule-bar mb-3"></div>
            <div className="d-flex gap-2">
              <a href={`/edit/${id}`} className="btn btn-secondary">
                Edit Post
              </a>
              <button onClick={remove} className="btn btn-accent">
                Delete Post
              </button>
            </div>
          </div>
        )}
      </article>
      
      <div className="text-center mt-4">
        <Link to="/" className="btn btn-secondary">← Back to Posts</Link>
      </div>
    </main>
  );
}

export default PostPage;
