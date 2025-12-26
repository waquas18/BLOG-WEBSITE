import { Link } from "react-router-dom";

const BlogCard = ({ post }) => {
  return (
    <div className="card">
      <h3>{post.title}</h3>
      <p><strong>Author:</strong> {post.author}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <Link to={`/post/${post.id}`}>Read More</Link>
    </div>
  );
};

export default BlogCard;
