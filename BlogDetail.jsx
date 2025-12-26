import { useParams } from "react-router-dom";
import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

const BlogDetail = () => {
  const { id } = useParams();
  const { posts } = useContext(BlogContext);

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p className="container">Post not found</p>;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p><strong>Author:</strong> {post.author}</p>
      <p>{post.content}</p>
    </div>
  );
};

export default BlogDetail;
