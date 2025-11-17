//src/services/appwrite.js
import { Client, Databases, TablesDB } from "appwrite";

// Ensure your IDs are correct!
const DB_ID = "6901baef000f00591432";
const tableID = "meal";
const categoryID = "categories";
export const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1") // Replace <fra> with project <region> from appwrite
  .setProject("68fb552b003b8ce2d93e"); // Replace with your project ID
const database = new Databases(client);
// Databases service using the client
const tablesDB = new TablesDB(client);


// Fetch all recipes
export async function getAllRecipes() {
  try {
    //  'tablesDB' object
    const res = await tablesDB.listRows({
      databaseId: DB_ID,
      tableId: "meal",
    });
    const recipes = res.rows;
    //console.log(res)
    console.log("Fetched Recipes:", recipes);
    return recipes.length > 0 ? recipes : [];
  } catch (err) {
    console.error("Failed to fetch recipes:", err);
    return [];
  }
}

// Fetch recipe by ID
export async function getRecipeById(id) {
  try {
    // 'tablesDB' object
    const res = await tablesDB.listRows({
      databaseId: DB_ID,
      tableId: "meal",
    });
    return parseRecipeData(res);
  } catch (err) {
    console.error(`Failed to fetch recipe with id ${id}:`, err);
    return null;
  }
}
/* Need to be corrected....
export async function getRecipeById(id) {
  try {
    // This fetches the raw document/row from Appwrite
    const res = await tablesDB.getRow({
      databaseId: DB_ID,
      tableId: COLLECTION_ID,
      rowId: id, // Assuming 'rowId' maps to the document $id
    });
    
    // 💡 CRITICAL FIX: Ensure the parser runs on the single fetched result
    return parseRecipeData(res); 
  } catch (err) {
    console.error(`Failed to fetch recipe with id ${id}:`, err);
    return null;
  }}*/

  //trying to get recipe by ID
export async function getRecipeByCategory(id) {
  try {
    // 'tablesDB' object
    const res = await tablesDB.listRows({
      databaseId: DB_ID,
      tableId: categoryID,
    });
    return res;
  } catch (err) {
    console.error(`Failed to fetch recipe with id ${id}:`, err);
    return null;
  }
}


// Helper function to safely parse stringified JSON attributes
export function parseRecipeData(recipe) {
  if (!recipe) return recipe;

  // Attributes confirmed to be JSON strings based on your screenshots:
  const stringFields = [
    "body",
    "ingredients",
    "nutritionClassification",
    "tipsAndTricks",
  ];

  const parsedRecipe = { ...recipe };

  stringFields.forEach((field) => {
    if (parsedRecipe[field] && typeof parsedRecipe[field] === "string") {
      try {
        // Attempt to parse the string into a JSON object/array
        parsedRecipe[field] = JSON.parse(parsedRecipe[field]);
      } catch (e) {
        console.error(
          `Error parsing JSON for recipe ${recipe.name} field: ${field}`,
          e
        );
        // If parsing fails, default to an empty array/object or keep the original string
        parsedRecipe[field] = [];
      }
    }
  });
  console.log("Parsed Recipe:", parsedRecipe);
  return parsedRecipe;
}
// Optional: Export the client and tablesDB instance if needed elsewhere
export { tablesDB };
