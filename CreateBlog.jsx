import { useState, useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const { addPost } = useContext(BlogContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      title,
      content,
      author,
    };

    addPost(newPost);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Create New Blog</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          required
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
};

export default CreateBlog;
