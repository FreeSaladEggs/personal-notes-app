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
      <main className="main-content">
        <div className="search-results-container">
          <h1>Searching...</h1>
          <div className="loading-spinner">Loading results...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content">
      <div className="search-results-container">
        <header className="search-results-header">
          <h1>Search Results</h1>
          <div className="search-info">
            {searchQuery && (
              <p>Searching for: <strong>"{searchQuery}"</strong></p>
            )}
            {category !== 'all' && (
              <p>Category: <strong>{category}</strong></p>
            )}
            <p className="results-count">Found {posts.length} result{posts.length !== 1 ? 's' : ''}</p>
          </div>
          <Link to="/" className="back-button">← Back to Home</Link>
        </header>

        {posts.length === 0 ? (
          <div className="no-results">
            <h2>No results found</h2>
            <p>Try adjusting your search terms or browse all posts.</p>
            <Link to="/" className="browse-all-button">Browse All Posts</Link>
          </div>
        ) : (
          <div className="search-results-grid">
            {posts.map((post) => (
              <Link to={`/post/${post._id}`} key={post._id} className="post-card">
                <div className="post-image">
                  {post.image ? (
                    <img src={`http://localhost:5000${post.image}`} alt={post.title} />
                  ) : (
                    "Post Image"
                  )}
                </div>
                <div className="post-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">
                    {post.body ? post.body.substring(0, 120) : ''}...
                  </p>
                  <div className="post-meta">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span className="post-category-badge">{post.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default SearchResults;
