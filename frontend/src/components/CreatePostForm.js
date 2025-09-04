import React, { useState } from "react";
import { createPost } from "../api/api";

export default function CreatePostForm() {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPost({ text });
      alert("Post created!");
      setText("");
    } catch (err) {
      console.error("Post creation error:", err.response ? err.response.data : err.message);
      alert("Error creating post");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "20px auto" }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's on your mind?"
        style={{ width: "100%", height: "100px" }}
      />
      <br />
      <button type="submit">Create Post</button>
    </form>
  );
}
