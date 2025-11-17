/* Recipes.jsx */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllRecipes } from "/src/services/appwrite";
import useTheme from "../../components/useTheme";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // NEW: filter state
  const [filter, setFilter] = useState("All");
  //theme const
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    async function getRecipes() {
      try {
        setLoading(true);
        const res = await getAllRecipes();
        setRecipes(res || []);
      } catch (err) {
        console.error("Failed to fetch recipes:", err);
        setError(
          "Failed to load recipes. Please check the network connection or Appwrite setup."
        );
      } finally {
        setLoading(false);
      }
    }
    getRecipes();
  }, []);

  if (loading) return <div className="text-center p-8">Loading recipes...</div>;
  if (error)
    return <div className="text-center p-8 text-red-600">Error: {error}</div>;
  if (recipes.length === 0)
    return (
      <div className="text-center p-8 text-gray-500">No recipes found yet.</div>
    );

  // --- Filtering Logic ---
  const filteredRecipes = recipes.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Veg") return item?.category?.toLowerCase() === "veg";
    if (filter === "Non-Veg")
      return item?.category?.toLowerCase() === "non-veg";
    if (filter === "Others") return item?.category?.toLowerCase() === "others";
    return true;
  });

  return (
    <div className={`bg-white text-black ${theme === "dark" ? "dark" : "light"}`}>
      <div className="grid grid-cols-[1.5fr_9fr] w-full h-screen gap-6 p-4 overflow-hiddenbg-white bg-white text-black ">
        {/* Sticky Filter Sidebar */}
        <div className="sticky top-0 h-screen flex flex-col space-y-3 p-4 bg-white text-black shadow-md border-r-black border overflow-hidden">
          <h2 className="text-2xl font-bold mb-4">Filter Recipes</h2>
          <button
            onClick={() => setFilter("Veg")}
            className={`px-4 py-2 rounded-full ${
              filter === "Veg" ? "bg-green-600 text-white" : "bg-gray-200"
            }`}
          >
            Veg
          </button>
          <button
            onClick={() => setFilter("Non-Veg")}
            className={`px-4 py-2 rounded-full  ${
              filter === "Non-Veg" ? "bg-red-600 text-white" : "bg-gray-200"
            }`}
          >
            Non-Veg
          </button>
          <button
            onClick={() => setFilter("Others")}
            className={`px-4 py-2 rounded-full ${
              filter === "Others" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Others
          </button>
          <button
            onClick={() => setFilter("All")}
            className={`px-4 py-2 rounded-full ${
              filter === "All" ? "bg-orange-600 text-white" : "bg-gray-200"
            }`}
          >
            All
          </button>
        </div>

        {/* Scrollable Recipe Cards */}
        <div className="overflow-auto p-4">
          <div className="grid grid-cols-1 size-min:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((item) => (
              <div
                className="bg-white shadow-lg rounded-xl overflow-hidden"
                key={item.$id}
              >
                <img
                  src={item?.previewImageUrl}
                  alt={item?.name || "Recipe image"}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-xl font-bold mb-2">{item?.name}</h2>
                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {item?.description}
                  </p>
                  <div className="grid grid-cols-2 text-sm space-y-1 text-gray-700">
                    <p>Prep Time: {item?.prepTime}</p>
                    <p>Cook Time: {item?.cookTime}</p>
                    <p>Rating: {item?.rating || "N/A"}</p>
                    <p>Calories: {item?.calories || "N/A"}</p>
                    <p>Protein(g): {item?.protein || "N/A"}</p>
                    <p>Category: {item?.category || "N/A"}</p>
                  </div>
                  <Link
                    to={`/recipe-detail/${item.$id}`}
                    className="mt-4 inline-block text-orange-600 font-semibold hover:text-orange-800 transition-colors"
                  >
                    View Recipe
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
