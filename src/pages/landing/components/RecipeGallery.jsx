import React, { useState } from "react";
import { Button } from "/src/components/ui/Button.jsx";
import { recipes } from "/src/pages/utils/data.js";
import {Link} from 'react-router-dom'
import { GalleryCard } from "../../../components/GalleryCard";
import { useNavigate } from "react-router-dom";


export const RecipeGallery = (prevImage) => {
  const navigate = useNavigate(); //using for 'Explore All Recipes'

  return (
    <section>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-['Poppins'] font-semibold mb-4"
            style={{
              color: "",
              fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
            }}
          >
            Recipe Gallery
          </h2>
          <p
            className="font-['Lato']"
            style={{
              color: "var(--text-secondary)",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Explore our diverse collection of authentic Indian recipes
          </p>
        </div>

       
          <div className="grid grid-cols-4 justify-around items-center p-5 px-2 py-2 shadow-grey gap-5">
            {recipes.slice(2, 10).map((items) => (
              <GalleryCard
                key={items?.id}
                id={items?.id}
                image={items?.prevImage}
                name={items.name}
              />
            ))}
          </div>
       

        <div className="text-center mt-8">
          <Link to="/recipes">
          <Button
            className="rounded-full px-8 py-6 font-['Lato'] font-semibold"
            style={{
              backgroundColor: "var(--brand-primary)",
              color: "var(--bg-primary)",
            }}
          >
            Explore All Recipes
          </Button></Link>
        </div>
      </div>
    </section>
  );
};
