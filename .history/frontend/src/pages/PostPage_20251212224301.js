import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../blog.css";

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
    <div className="container card">
      <h1 className="title">{post.title}</h1>
      <p style={{ marginTop: "10px", lineHeight: "1.6" }}>{post.content}</p>

      {token && (
        <div style={{ marginTop: "20px" }}>
          <a href={`/edit/${id}`} style={{ marginRight: "15px" }}>
            <button>Edit</button>
          </a>

          <button onClick={remove} style={{ background: "#e11d48" }}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default PostPage;
