import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";
import RecipeCard from "../components/RecipeCard";
import FiltersBar from "../components/FiltersBar";
function HomePage({ auth, search }) {
const [recipes, setRecipes] = useState([]);
const [loading, setLoading] = useState(true);
const [categories, setCategories] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("");
const [sortBy, setSortBy] = useState("newest");
const navigate = useNavigate();


useEffect(() => {
let ignore = false;
async function load() {
setLoading(true);
try {
// Categories (optional)
try {
const cat = await apiFetch(ENDPOINTS.categories);
if (!ignore && Array.isArray(cat) && cat.length) setCategories(cat);
} catch {
// fallback
setCategories(["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan", "Vegetarian"]);
}


const params = new URLSearchParams();
if (selectedCategory) params.set("category", selectedCategory);
if (sortBy) params.set("sortBy", sortBy);
if (search) params.set("q", search);
const data = await apiFetch(`${ENDPOINTS.recipes}?${params.toString()}`);
if (!ignore) setRecipes(Array.isArray(data) ? data : data?.items || []);
} catch (e) {
alert(`Failed to load recipes: ${e.message}`);
} finally {
if (!ignore) setLoading(false);
}
}
load();
return () => { ignore = true; };
}, [selectedCategory, sortBy, search]);


return (
<div className="mx-auto max-w-6xl p-4">
<div className="mb-4">
<FiltersBar
categories={categories}
selectedCategory={selectedCategory}
setSelectedCategory={setSelectedCategory}
sortBy={sortBy}
setSortBy={setSortBy}
/>
</div>


{loading ? (
<div className="py-16 text-center text-gray-500">Loading recipes…</div>
) : recipes.length === 0 ? (
<div className="py-16 text-center text-gray-500">No recipes found.</div>
) : (
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
{recipes.map((r) => (
<RecipeCard key={r._id || r.id}
r={r}
onOpen={() => navigate(`/recipes/${r._id || r.id}`)} />
))}
</div>
)}
</div>
);
}export default HomePage;
