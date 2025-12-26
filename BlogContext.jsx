import { createContext, useState, useEffect } from "react";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("blogs"));
    if (storedPosts) setPosts(storedPosts);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    setPosts([...posts, post]);
  };

  return (
    <BlogContext.Provider value={{ posts, addPost }}>
      {children}
    </BlogContext.Provider>
  );
};
