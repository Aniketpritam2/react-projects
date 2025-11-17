/*Hero.jsx*/
import React, { useEffect, useState } from "react"; // Added useEffect for fetching
import getTimeGreeting from "/src/pages/utils/getGreetings";
import ImageWithFallback from "../../../components/ImageWithFallback";

import { ArrowRight, Clock, Star, TrendingUp } from "lucide-react";
import { Button } from "/src/components/ui/Button.jsx";
import { getAllRecipes } from '/src/services/appwrite.js'; 
import { Link } from "react-router-dom";
// ❌ Removed unused imports: recipes, useTheme, useParams, Routes, Route, etc.

export function Hero() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const greeting = getTimeGreeting(); // e.g., "Good morning"

  // 💡 CORE FEATURE: Fetching and filtering logic
  useEffect(() => {
    async function fetchRecipe() {
      try {
        setLoading(true);
        // getAllRecipes now returns the fully parsed array of recipe objects
        const recipes = await getAllRecipes(); 

        if (!Array.isArray(recipes) || recipes.length === 0) {
          setError("No recipes available.");
          return;
        }

        // Get the time keyword (e.g., "morning")
        const timeOfDayKeyword = greeting.split(' ')[1]?.toLowerCase();
        
        // 1. Filter recipes matching the current time of day
        let filtered = recipes.filter(
            // We use r.timeOfDay?.toLowerCase() === timeOfDayKeyword
            (r) => r.timeOfDay?.toLowerCase() === timeOfDayKeyword
        );
        
        // 2. Fallback: If no match, pick a random one from the entire list
        const recipesToPickFrom = filtered.length > 0 ? filtered : recipes;
        const chosen = recipesToPickFrom[Math.floor(Math.random() * recipesToPickFrom.length)];
        
        setRecipe(chosen); 
        
      } 
      catch (err) {
        console.error("Failed to fetch featured recipe:", err);
        setError("Could not load featured recipe.");
      } finally {
        setLoading(false);
      }
    }
    fetchRecipe();
  }, [greeting]); 


  if (loading) return <p className="text-center py-8">Loading today's featured recipe...</p>;
  if (error) return <p className="text-center py-8 text-red-600">{error}</p>;
  if (!recipe)
    return <p className="text-center py-8 text-gray-500">Recipe not found.</p>;
  
  // Use a fallback image URL property
  const imageUrl = recipe?.previewImageUrl || recipe?.imageUrl;

  return (
    // 💡 REMOVED: Extra wrapping <div> with p-5
    <section className="relative py-16 px-4 overflow-hidden" id="hero">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div
              className="inline-block px-4 py-2 rounded-full mb-4 text-sm font-['Lato'] font-semibold"
              style={{
                backgroundColor: "var(--bg-secondary)",
                color: "var(--brand-primary)",
              }}
            >
              {greeting} - Featured Recipe {/* 💡 FIX: Displaying the correct greeting */}
            </div>

            <h1
              className="font-['Poppins'] font-semibold mb-4"
              style={{
                color: "var(--text-primary)",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                lineHeight: "1.2",
              }}
            >
              {recipe?.name}
            </h1>

            <p
              className="font-['Lato'] mb-6"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.125rem",
                lineHeight: "1.6",
              }}
            >
              {recipe?.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  <Star
                    className="w-5 h-5"
                    style={{ color: "var(--bg-primary)" }}
                  />
                </div>
                <div>
                  <p
                    className="font-['Lato'] font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {recipe?.rating}/5
                  </p>
                  <p
                    className="text-sm font-['Lato']"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {recipe?.reviews} Reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  <Clock
                    className="w-5 h-5"
                    style={{ color: "var(--bg-primary)" }}
                  />
                </div>
                <div>
                  <p
                    className="font-['Lato'] font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {recipe?.prepTime} + {recipe?.cookTime}
                  </p>
                  <p
                    className="text-sm font-['Lato']"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Total Time
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-success)" }}
                >
                  <TrendingUp
                    className="w-5 h-5"
                    style={{ color: "var(--bg-primary)" }}
                  />
                </div>
                <div>
                  <p
                    className="font-['Lato'] font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {recipe?.protein}g Protein
                  </p>
                  <p
                    className="text-sm font-['Lato']"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Per Serving
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              {/* 🚀 FIX: Correct Link using /recipes/$id */}
              <Link to={`/recipes/${recipe?.$id}`}> 
                  <Button className="group transition-transform duration-500 ease-[cubic-bezier(0.95,0.05,0.795,0.035)]">
                    View Recipe
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 ease-[cubic-bezier(0.95,0.05,0.795,0.035)]" />
                  </Button>
                </Link>
              {/* navigates to All gallery/All Recipes page where all cards will be displayed */}
              <Link to="/recipes">
                <Button variant="outline">All Recipes</Button>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
              style={{ backgroundColor: "var(--brand-primary)" }}
            />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={imageUrl}
                alt={recipe?.name}
                className="w-full aspect-square object-cover"
              />

              {/* Floating Info Card */}
              <div
                className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl backdrop-blur-lg"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  border: "1px solid rgba(255, 127, 0, 0.2)",
                }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p
                      className="font-['Lato'] text-sm"
                      style={{ color: "#666" }}
                    >
                      Calories
                    </p>
                    <p
                      className="font-['Poppins'] font-semibold"
                      style={{ color: "#333", fontSize: "1.25rem" }}
                    >
                      {recipe?.calories}
                    </p>
                  </div>
                  <div>
                    <p
                      className="font-['Lato'] text-sm"
                      style={{ color: "#666" }}
                    >
                      Cuisine
                    </p>
                    <p
                      className="font-['Poppins'] font-semibold"
                      style={{ color: "#333", fontSize: "1.25rem" }}
                    >
                      {recipe?.category}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}