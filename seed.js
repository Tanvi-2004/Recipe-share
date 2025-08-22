// seed.js
import mongoose from "mongoose";

// 1. Connect to MongoDB
const MONGODB_URI = "mongodb://127.0.0.1:27017/recipeshare"; // use your DB name
mongoose.set("strictQuery", true);

mongoose.connect(MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// 2. Create a simple Recipe schema
const recipeSchema = new mongoose.Schema({
  title: String,
  ingredients: [String],
  instructions: String,
  createdAt: { type: Date, default: Date.now },
});

const Recipe = mongoose.model("Recipe", recipeSchema);

// 3. Seed data
const seedRecipes = async () => {
  try {
    await Recipe.deleteMany(); // clear old data

    const recipes = [
      {
        title: "Pasta Alfredo",
        ingredients: ["Pasta", "Cream", "Cheese"],
        instructions: "Cook pasta. Mix with cream and cheese."
      },
      {
        title: "Veg Sandwich",
        ingredients: ["Bread", "Tomato", "Lettuce", "Cheese"],
        instructions: "Assemble ingredients between slices of bread."
      }
    ];

    await Recipe.insertMany(recipes);
    console.log("Database seeded successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
};

// Run seeding
seedRecipes();
