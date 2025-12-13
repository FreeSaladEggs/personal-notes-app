import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../styles.css";
import "../footer.css";

function SearchResults() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (category !== 'all') params.append('category', category);
    
    setLoading(true);
    fetch(`http://localhost:5000/posts?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Search error:', err);
        setLoading(false);
      });
  }, [searchQuery, category]);

  if (loading) {
    return (
      <main className="container mt-4">
        <div className="text-center">
          <h1>Searching...</h1>
          <p className="loading-spinner">Loading results...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container mt-4">
      <div className="mb-4">
        <div className="rule-bar-thick"></div>
        <h1 className="mb-3">Search Results</h1>
        <div className="mb-3">
          {searchQuery && (
            <p>Searching for: <strong>"{searchQuery}"</strong></p>
          )}
          {category !== 'all' && (
            <p>Category: <strong>{category}</strong></p>
          )}
          <p className="results-count">Found {posts.length} result{posts.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>

      {posts.length === 0 ? (
        <div className="card text-center mb-4">
          <div className="card-body">
            <h2>No results found</h2>
            <p className="mb-3">Try adjusting your search terms or browse all posts.</p>
            <Link to="/" className="btn btn-primary">Browse All Posts</Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1">
          {posts.map((post) => (
            <article key={post._id} className="card post-card mb-3">
              <Link to={`/post/${post._id}`} className="post-image">
                {post.image ? (
                  <img src={`http://localhost:5000${post.image}`} alt={post.title} />
                ) : (
                  "Post Image"
                )}
              </Link>
              <div className="card-body">
                <h3 className="post-title">{post.title}</h3>
                <p className="post-excerpt">
                  {post.body ? post.body.substring(0, 120) : ''}...
                </p>
                <div className="post-meta">
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <span className="tag">{post.category}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default SearchResults;
