import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";
import RecipeCard from "../components/RecipeCard";


function FavoritesPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

useEffect(() => {
let ignore = false;
async function load() {
setLoading(true);
try {
const data = await apiFetch(ENDPOINTS.favoritesMine);
const recs = Array.isArray(data) ? data : data?.items || [];
if (!ignore) setItems(recs);
} catch (e) {
alert(`Failed to load favorites: ${e.message}`);
} finally {
if (!ignore) setLoading(false);
}
}
load();
return () => { ignore = true; };
}, []);


return (
<div className="mx-auto max-w-6xl p-4">
<h2 className="mb-4 text-2xl font-semibold">My Favorites</h2>
{loading ? (
<div>Loading…</div>
) : items.length === 0 ? (
<div className="text-gray-500">No favorites yet.</div>
) : (
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
{items.map((r) => (
<RecipeCard key={r._id || r.id}
r={r}
onOpen={() => navigate(`/recipes/${r._id || r.id}`)} />
))}
</div>
)}
</div>
);
}export default FavoritesPage;