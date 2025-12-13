import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ContactSection from "../components/ContactSection";
import "../styles.css";
import "../footer.css";

function Home() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append('search', searchTerm.trim());
    if (selectedCategory !== 'all') params.append('category', selectedCategory);
    
    navigate(`/search?${params.toString()}`);
  };

  // Load initial posts and scroll to top
  useEffect(() => {
    fetch("http://localhost:5000/posts")
      .then((res) => res.json())
      .then(setPosts);
    
    // Scroll to top when returning to homepage
    window.scrollTo(0, 0);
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
              <div className="custom-dropdown">
                <button 
                  type="button" 
                  className="custom-dropdown-trigger"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  {selectedCategory === 'all' ? 'All Categories' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
                  <span className="dropdown-arrow">▼</span>
                </button>
                {isDropdownOpen && (
                  <div className="custom-dropdown-menu">
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setSelectedCategory('all'); setIsDropdownOpen(false);}}
                    >
                      All Categories
                    </div>
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setSelectedCategory('technology'); setIsDropdownOpen(false);}}
                    >
                      Technology
                    </div>
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setSelectedCategory('personal'); setIsDropdownOpen(false);}}
                    >
                      Personal
                    </div>
                    <div 
                      className="custom-dropdown-option"
                      onClick={() => {setSelectedCategory('tutorials'); setIsDropdownOpen(false);}}
                    >
                      Tutorials
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

      {/* Hero Section */}
          {featuredPost && (
        <section className="hero mb-4">
          <Link to={`/post/${featuredPost._id}`} className="hero-post">
            <div className="hero-card">
              <div className="hero-image">
                {featuredPost.image ? (
                  <img src={`http://localhost:5000${featuredPost.image}`} alt={featuredPost.title} />
                ) : (
                  "Featured Post Image"
                )}
                <div className="hero-overlay">
                  <span className="featured-badge">Featured</span>
                </div>
              </div>
              <div className="hero-content">
                <div className="rule-bar-thick mb-3"></div>
                <h1 className="hero-title">{featuredPost.title}</h1>
                <p className="hero-excerpt">
                  {featuredPost.body ? featuredPost.body.substring(0, 180) : ''}...
                </p>
                <div className="hero-meta">
                  <span>{new Date(featuredPost.createdAt).toLocaleDateString()}</span>
                  <span className="mx-2">•</span>
                  <span className="tag tag-solid">{featuredPost.category}</span>
                </div>
                <div className="hero-cta mt-3">
                  <span className="view-featured-link">Read Full Story →</span>
                </div>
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
                    <div className="post-actions mt-3">
                      <Link to={`/post/${post._id}`} className="view-post-link">
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

      </main>

        {/* Sidebar */}
        <aside className="sidebar">
          {/* Categories */}
          <div className="card mb-3">
            <div className="card-header">
              <h3>Categories</h3>
            </div>
            <div className="card-body">
              <div className="footer-links">
                <a href="#" className="footer-link">Technology</a>
                <a href="#" className="footer-link">Personal</a>
                <a href="#" className="footer-link">Tutorials</a>
              </div>
            </div>
          </div>

          {/* Recent Posts */}
          <div className="card mb-3">
            <div className="card-header">
              <h3>Recent Posts</h3>
            </div>
            <div className="card-body">
              <div className="footer-links">
                {posts.slice(0, 3).map((post) => (
                  <Link key={post._id} to={`/post/${post._id}`} className="footer-link">
                    {post.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="card">
            <div className="card-header">
              <h3>Newsletter</h3>
            </div>
            <div className="card-body">
              <form>
                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </aside>
      </div>
      
      <ContactSection />
    </div>
  );
}

export default Home;
