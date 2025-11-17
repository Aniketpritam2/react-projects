import React from "react";
import blogData from "/src/pages/utils/blogData.js";
import { Link } from "react-router-dom";

const BlogCard = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {blogData.map((item, index) => (
        <div
          key={index}
          className="w-72 bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          style={{
            backgroundColor: "var(--card)",
            color: "var(--bg-primary)",
          }}
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.Title}
            className="w-full h-44 object-cover rounded-t-lg"
          />

          {/* Content */}
          <div className="p-4 text-center">
            <h3 className="text-lg font-semibold mb-2 font-['Poppins'] text-black" style={{color: "var(--text-primary)"}}>
              {item.Title}
            </h3>
            <p className="text-sm text-gray-600 mb-4 font-['Lato'] line-clamp-3">
              {item.Description}
            </p>
            <Link
              to={`/blog/${item.id || index}`}
              className="inline-block text-blue-600 font-semibold hover:underline"
            >
              Read More →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogCard;
