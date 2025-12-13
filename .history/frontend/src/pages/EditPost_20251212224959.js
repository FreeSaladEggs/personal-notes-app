import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../create.css";

function EditPost() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("personal");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    fetch(`http://localhost:5000/posts/${id}`)
      .then((res) => res.json())
      .then((p) => {
        setTitle(p.title);
        setContent(p.body || p.content);
        setCategory(p.category || 'personal');
      });
  }, [id, token]); // include token in deps

  if (!token) return <h2>Unauthorized</h2>;

  const update = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ title, body: content, category }),
    });

    window.location.href = `/post/${id}`;
  };

  return (
    <div className="container card">
      <h2>Edit Post</h2>

      <form onSubmit={update}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <textarea
          rows="8"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button>Save</button>
      </form>
    </div>
  );
}

export default EditPost;
