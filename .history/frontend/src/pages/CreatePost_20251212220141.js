import { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  if (!token) return <h2>Unauthorized</h2>; // Now safe

  const create = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ title, content }),
    });

    window.location.href = "/";
  };

  return (
    <div className="container card">
      <h2>Create Post</h2>

      <form onSubmit={create}>
        <input
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content..."
          rows="8"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button>Create</button>
      </form>
    </div>
  );
}

export default CreatePost;
