import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import BlogCard from "../components/BlogCard";

const Home = () => {
  const { posts } = useContext(BlogContext);

  return (
    <div className="container">
      <h2>All Blog Posts</h2>
      {posts.length === 0 && <p>No blog posts yet.</p>}
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Home;
