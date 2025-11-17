/*FeaturedRecipe>jsx*/
import React from "react";
import { Button } from "/src/components/ui/Button.jsx";
import { ArrowRight, Clock, Star, TrendingUp } from "lucide-react";
import useTheme from "../../../components/useTheme";
import RecipeCard from "/src/components/RecipeCard.jsx";
import { recipes } from "/src/pages/utils/data.js";
import {Link} from 'react-router-dom'
function FeatureRecipes({
  onViewAllClick
  
}) {
  const { theme, setTheme } = useTheme();
  return (
    <section
      className="p-4" id="featured-recipes bg-white text-black ">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2
              className="font-['Poppins'] font-semibold mb-2"
              style={{
                color: "",
                fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
              }}
            >
              Featured Recipes
            </h2>
            <p
              className="font-['Lato']"
              style={{ color: "var(--text-secondary)" }}
            ></p>
          </div>
          <Link to="/recipes">
          <Button
            variant="ghost"
            className="hidden md:flex items-center gap-2 font-['Lato'] font-semibold"
            style={{ color: "var(--brand-primary)" }}
            onClick={onViewAllClick}
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Button></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recipes.slice(0, 6).map((items) => (
            <RecipeCard
              key={items?.id}
              id={items?.id}
              image={items?.prevImage}
              alt={items?.name}
              name={items?.name}
              description={items?.description}
              prepTime={items?.prepTime}
              cookTime={items?.cookTime}
              rating={items?.rating}
              reviews={items?.reviews}
              calories={items?.calories}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureRecipes;
//"grid grid-cols-3 justify-around items-center p-5 px-2 py-2 shadow-grey gap-5"