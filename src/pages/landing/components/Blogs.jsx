import React from "react";
import BlogCard from "/src/components/BlogCard";
import useTheme from "/src/components/useTheme";

const Blog = () => {
  const { theme,setTheme } = useTheme();
  return (
    <div className={`${theme === "dark" ? "dark" : "light"}`}>
    <section className="p-4 min-h-screen">
      <h2 className="text-center text-3xl font-['Poppins'] font-semibold mb-8 ">
        Latest Articles
      </h2>
      <BlogCard />
    </section>
    </div>
  );
};

export default Blog;
