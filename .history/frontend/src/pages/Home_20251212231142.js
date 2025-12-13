import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ContactSection from "../components/ContactSection";
import "../styles.css";
import "../footer.css";

function Home() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append('search', searchTerm.trim());
    if (selectedCategory !== 'all') params.append('category', selectedCategory);
    
    navigate(`/search?${params.toString()}`);
  };

  // Load initial posts
  useEffect(() => {
    fetch("http://localhost:5000/posts")
      .then((res) => res.json())
      .then(setPosts);
  }, []);

  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <div className="container">
      <div className="main-layout">
        <main className="content">
          {/* Search Section */}
          <section className="mb-3">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input search-input"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button onClick={handleSearch} className="btn btn-primary">
                Search
              </button>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="form-select"
              >
                <option value="all">All Categories</option>
                <option value="technology">Technology</option>
                <option value="personal">Personal</option>
                <option value="tutorials">Tutorials</option>
              </select>
            </div>
          </section>

      {/* Hero Section */}
          {featuredPost && (
            <section className="hero mb-4">
              <Link to={`/post/${featuredPost._id}`} className="hero-post">
                <div className="hero-image">
                  {featuredPost.image ? (
                    <img src={`http://localhost:5000${featuredPost.image}`} alt={featuredPost.title} />
                  ) : (
                    "Featured Post"
                  )}
                </div>
                <div className="hero-content">
                  <h1 className="hero-title">{featuredPost.title}</h1>
                  <p className="hero-excerpt">
                    {featuredPost.body ? featuredPost.body.substring(0, 200) : ''}...
                  </p>
                  <div className="post-meta">
                    <span>{new Date(featuredPost.createdAt).toLocaleDateString()}</span>
                    <span className="tag">{featuredPost.category}</span>
                  </div>
                </div>
              </Link>
            </section>
          )}

      {/* Blog Posts Grid */}
          <section className="mb-4">
            <h2 className="mb-3">Latest Posts</h2>
            <div className="grid grid-cols-1">
              {regularPosts.map((post) => (
                <article key={post._id} className="card post-card">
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
          </section>

      {/* Sidebar */}
      <aside className="sidebar">
        {/* Categories */}
        <div className="sidebar-section">
          <h3 className="sidebar-title">Categories</h3>
          <div className="category-list">
            <a href="#" className="category-item">
              <span>Technology</span>
              <span className="category-count">5</span>
            </a>
            <a href="#" className="category-item">
              <span>Personal</span>
              <span className="category-count">3</span>
            </a>
            <a href="#" className="category-item">
              <span>Tutorials</span>
              <span className="category-count">2</span>
            </a>
          </div>
        </div>

        {/* Recent Posts */}
        <div className="sidebar-section">
          <h3 className="sidebar-title">Recent Posts</h3>
          <div className="recent-posts">
            {posts.slice(0, 3).map((post) => (
              <Link to={`/post/${post._id}`} key={post._id} className="recent-post">
                <div className="recent-post-title">{post.title}</div>
                <div className="recent-post-date">
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="sidebar-section">
          <h3 className="sidebar-title">Newsletter</h3>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              Subscribe
            </button>
          </form>
        </div>
      </aside>

      <ContactSection />
    </div>
  );
}

export default Home;
