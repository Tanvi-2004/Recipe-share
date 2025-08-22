import React from "react";
import { API_BASE } from "../utils/endpoints";
import RatingStars from "./RatingStars";
import Tag from "./Tag";

function RecipeCard({ r, onOpen }) {
const imgSrc = r.imageUrl?.startsWith("http") ? r.imageUrl : `${API_BASE}${r.imageUrl || r.imageURL || "/uploads/placeholder.jpg"}`;
return (
<div className="group rounded-2xl border shadow-sm transition hover:shadow-md">
<button onClick={onOpen} className="block w-full text-left">
<div className="aspect-[4/3] overflow-hidden rounded-t-2xl bg-gray-100">
{imgSrc ? (
<img src={imgSrc} alt={r.title} className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]" />
) : (
<div className="flex h-full w-full items-center justify-center text-gray-400">No Image</div>
)}
</div>
<div className="space-y-2 p-4">
<h3 className="line-clamp-1 text-lg font-semibold">{r.title}</h3>
<div className="flex items-center justify-between">
<RatingStars value={r.avgRating || r.averageRating || 0} size="text-base" />
<div className="flex gap-2">{(r.categories || r.category || []).slice(0,2).map((c, i) => <Tag key={i}>{c}</Tag>)}</div>
</div>
<p className="line-clamp-2 text-sm text-gray-600">{r.description}</p>
</div>
</button>
</div>
);
}export default RecipeCard;