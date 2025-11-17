import React from "react";


function blogPage({ recipes, onViewAllClick }) {
  return (
    <section
      className="py-16 px-4"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      

        <section>
          <div className="grid grid-cols-3 justify-around items-center p-2 px-2 py-2 shadow-grey g-10">
            {blogPosts.map((post, index) => (
              <Blog
                key={index}
                title={post.title}
                author={post.author}
                content={post.content}
              />
            ))}
          </div>
        </section>

        
        
     
    </section>
  );
}

export default RecipeGallery;
