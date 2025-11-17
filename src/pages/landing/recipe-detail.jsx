import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipeById } from "../../services/appwrite"; 

// Helper component to render nested Cooking Process
const renderCookingSteps = (process) => {
    if (!process || typeof process !== 'object') return null;
    
    // Assuming process is an object where keys are section titles (e.g., "Prepare the sauce base")
    return Object.entries(process).map(([title, steps], index) => (
        <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{title}</h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                {Array.isArray(steps) && steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                ))}
            </ol>
        </div>
    ));
};

const RecipeDetailPage = () => {
  const { id } = useParams(); 

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      if (!id) {
        setError("No recipe ID provided.");
        return;
      }
      try {
        setLoading(true);
        // FIX: getRecipeById returns the parsed object
        const data = await getRecipeById(id); 
        
        if (data) {
          setRecipe(data);
        } else {
          setError("Recipe not found.");
        }
      } catch (err) {
        setError("Failed to load recipe details. Check Appwrite configuration.");
      } finally {
        setLoading(false);
      }
    }
    fetchRecipe();
  }, [id]); 

  if (loading) {
    return <div className="max-w-3xl mx-auto py-8 text-center dark:text-white">Loading recipe details...</div>;
  }
  if (error || !recipe) {
    return <div className="max-w-3xl mx-auto py-8 text-center text-red-600">{error || "Recipe not found."}</div>;
  }

  // Attributes are now guaranteed to be parsed objects/arrays thanks to appwrite.js fix
  const { ingredients, body, cookingProcess, tipsAndTricks } = recipe;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 bg-white dark:bg-gray-900 shadow-xl rounded-lg">
      
      <h1 className="text-4xl font-extrabold mb-4 text-amber-600 dark:text-amber-400">{recipe.name}</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">{recipe.description}</p>
      
      <img
        src={recipe.imageUrl} 
        alt={recipe.name}
        className="w-full rounded-xl mb-8 object-cover h-96 shadow-xl" 
      />
      
      {/* 1. Ingredients Section */}
      <div className="mb-10 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Ingredients</h2>
        
        {Array.isArray(ingredients) && ingredients.length > 0 ? (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-disc pl-6 text-gray-700 dark:text-gray-300">
            {ingredients.map((item, index) => (
              <li key={index} className="font-medium">
                {item.name} — {item.quantity}
                {item.estimatedPrice && <span className="text-sm ml-2 text-gray-500 dark:text-gray-400">(₹{item.estimatedPrice})</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p>Ingredients list is not available.</p>
        )}
      </div>

      {/* 2. Cooking Process Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Cooking Instructions</h2>
        
        {/* Render nested cooking steps */}
        {renderCookingSteps(cookingProcess)}
      </div>

      {/* 3. Tips and Tricks Section */}
      {Array.isArray(tipsAndTricks) && tipsAndTricks.length > 0 && (
          <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Tips & Tricks</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                  {tipsAndTricks.map((tip, index) => <li key={index}>{tip}</li>)}
              </ul>
          </div>
      )}
      
    </div>
  );
};

export default RecipeDetailPage;