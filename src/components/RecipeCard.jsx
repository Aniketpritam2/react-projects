/**RecipeCard.jsx */
import { recipes } from "/src/pages/utils/data.js";
import ImageWithFallback from "./ImageWithFallback";
import { ArrowRight, Clock, Star, TrendingUp, Flame } from "lucide-react";
import {Link, useNavigate} from 'react-router-dom'
import Recipes from "../pages/landing/Recipes";

const RecipeCard = ({
  recipe,
  id,
  image,
  name,
  description,
  prepTime,
  cookTime,
  calories,
  rating,
  reviews,
  onClick,
  featured = false,
}) => {
  const handleClick = () => {navigate(`/recipes/${recipes?.$id}`);};
  const navigate = useNavigate();
  return (
    <div
      onClick={[{onClick},{handleClick}]}
      className="group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
      }}
    >
      {/*image*/}
      <div className="relative aspect-square">
        <ImageWithFallback
          id={id}
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Category Badge */}
        <div
          className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-['Lato'] font-semibold"
          style={{
            backgroundColor: "var(--brand-primary)",
            color: "var(--bg-primary)",
          }}
        ></div>

        {/* High Protein Badge */}
        {/*// TODO: If the recipe is high in protein, show a badge at the bottom left corner of the image with text "High Protein"*/}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="font-['Poppins'] font-medium mb-2 line-clamp-1"
          style={{
            color: "var(--text-primary)",
            fontSize: featured ? "1.125rem" : "1rem",
          }}
        >
          {name}
        </h3>

        <p
          className="font-['Lato'] text-sm mb-3 line-clamp-2"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>

        {/* Meta Info */}
        <div className="grid grid-cols-4 justify-evenly gap-2 items-center p-2 px-2 py-2 ">
          <div>
            <Clock className="w-5 h-5" style={{ color: "" }} />
            {cookTime}
          </div>
          <div>
            <Star className="w-5 h-5" style={{ color: "" }} />
            {rating}({reviews})
          </div>

          <div>
            <Clock className="w-5 h-5" style={{ color: "" }} />
            {prepTime}
          </div>
          <div>
            <Flame className="w-5 h-5" style={{ color: "" }} />
            {calories}
          </div>
        </div>
      </div>
    </div>
  );
};
export default RecipeCard;
