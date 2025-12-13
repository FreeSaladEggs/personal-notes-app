import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactSection from "../components/ContactSection";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/posts")
      .then((res) => res.json())
      .then(setPosts);
  }, []);

  return (
    <div className="container">
      <h1 className="title">Latest Posts</h1>

      {posts.map((post) => (
        <Link to={`/post/${post._id}`} key={post._id}>
          <div className="post-item">
            <div className="post-title">{post.title}</div>
            <div className="post-content">
              {post.content.substring(0, 120)}...
            </div>
          </div>
        </Link>
      ))}

      <ContactSection />
    </div>
  );
}

export default Home;
