import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ENDPOINTS, API_BASE } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";
import RatingStars from "../components/RatingStars";
import Tag from "../components/Tag";
import Comments from "../components/Comments";


function RecipeDetailPage({ auth }) {
const { id } = useParams();
const [r, setR] = useState(null);
const [loading, setLoading] = useState(true);
const [tab, setTab] = useState("overview");
const [myRating, setMyRating] = useState(0);
const [fav, setFav] = useState(false);


useEffect(() => {
let ignore = false;
async function load() {
setLoading(true);
try {
const data = await apiFetch(ENDPOINTS.recipe(id));
if (!ignore) {
setR(data);
setFav(Boolean(data?.isFavorited));
setMyRating(data?.myRating || 0);
}
} catch (e) {
alert(`Failed to load recipe: ${e.message}`);
} finally {
if (!ignore) setLoading(false);
}
}
load();
return () => { ignore = true; };
}, [id]);


const imgSrc = r?.imageUrl?.startsWith("http") ? r?.imageUrl : `${API_BASE}${r?.imageUrl || r?.imageURL || ""}`;


const rate = async (rating) => {
try {
const data = await apiFetch(ENDPOINTS.rate(id), { method: "POST", body: { rating } });
setMyRating(rating);
if (data?.avgRating || data?.averageRating) setR((prev) => ({ ...prev, avgRating: data.avgRating || data.averageRating }));
} catch (e) {
alert(`Rating failed: ${e.message}`);
}
};
const toggleFav = async () => {
try {
if (!fav) {
await apiFetch(ENDPOINTS.favoriteAdd(id), { method: "POST" });
setFav(true);
} else {
await apiFetch(ENDPOINTS.favoriteRemove(id), { method: "DELETE" });
setFav(false);
}
} catch (e) {
alert(`Favorite failed: ${e.message}`);
}
};


if (loading) return <div className="mx-auto max-w-4xl p-4">Loading…</div>;
if (!r) return <div className="mx-auto max-w-4xl p-4">Not found.</div>;


// Normalize fields
const ingredients = Array.isArray(r.ingredients) ? r.ingredients : (typeof r.ingredients === "string" ? r.ingredients.split(/\n+/) : []);
const instructions = Array.isArray(r.instructions) ? r.instructions : (typeof r.instructions === "string" ? r.instructions.split(/\n+/) : []);


return (
<div className="mx-auto max-w-4xl p-4">
<div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
<h1 className="text-3xl font-bold">{r.title}</h1>
<div className="flex items-center gap-2">
<button onClick={toggleFav} className={`rounded-xl px-4 py-2 ${fav ? "bg-pink-600 text-white" : "border"}`}>{fav ? "★ Favorited" : "☆ Favorite"}</button>
<RatingStars value={r.avgRating || r.averageRating || 0} size="text-2xl" />
</div>
</div>
{imgSrc && (
<div className="mb-4 overflow-hidden rounded-2xl border">
<img src={imgSrc} alt={r.title} className="max-h-[420px] w-full object-cover" />
</div>
)}


<div className="mb-4 flex flex-wrap gap-2">
{(r.categories || r.category || []).map((c, i) => <Tag key={i}>{c}</Tag>)}
</div>


<div className="mb-6 flex gap-2">
{[
["overview", "Overview"],
["ingredients", "Ingredients"],
["instructions", "Instructions"],
["comments", "Comments"],
].map(([key, label]) => (
<button key={key} onClick={() => setTab(key)} className={`rounded-xl px-3 py-2 ${tab === key ? "bg-gray-900 text-white" : "border"}`}>{label}</button>
))}
</div>


{tab === "overview" && (
<div className="space-y-4">
<p className="text-gray-700">{r.description}</p>
<div>
<div className="mb-2 text-sm font-medium text-gray-500">Your rating</div>
<RatingStars value={myRating} onChange={rate} />
</div>
</div>
)}
{tab === "ingredients" && (
<ul className="list-inside list-disc space-y-1">
{ingredients.map((it, i) => <li key={i}>{String(it)}</li>)}
</ul>
)}
{tab === "instructions" && (
<ol className="list-inside list-decimal space-y-2">
{instructions.map((it, i) => <li key={i}>{String(it)}</li>)}
</ol>
)}
{tab === "comments" && <Comments recipeId={id} />}
</div>
);
}export default RecipeDetailPage;