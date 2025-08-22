import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ENDPOINTS } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";

function NewRecipePage() {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [ingredients, setIngredients] = useState("");
const [instructions, setInstructions] = useState("");
const [category, setCategory] = useState("");
const [image, setImage] = useState(null);
const [loading, setLoading] = useState(false);
const navigate = useNavigate();


const submit = async (e) => {
e.preventDefault();
const fd = new FormData();
fd.append("title", title);
fd.append("description", description);
// Convert ingredients & instructions to array/newline-friendly formats
// Backend can accept string[] or newline string; adapt as needed
try {
const ing = ingredients.split(/\n+/).map((s) => s.trim()).filter(Boolean);
fd.append("ingredients", JSON.stringify(ing));
} catch { fd.append("ingredients", ingredients); }
try {
const steps = instructions.split(/\n+/).map((s) => s.trim()).filter(Boolean);
fd.append("instructions", JSON.stringify(steps));
} catch { fd.append("instructions", instructions); }
if (category) fd.append("category", category);
if (image) fd.append("image", image);


setLoading(true);
try {
const data = await apiFetch(ENDPOINTS.recipes, { method: "POST", body: fd, isForm: true });
const id = data?._id || data?.id;
alert("Recipe created!");
navigate(`/recipes/${id}`);
} catch (e) {
alert(`Create failed: ${e.message}`);
} finally {
setLoading(false);
}
};


return (
<div className="mx-auto max-w-3xl p-4">
<h2 className="mb-4 text-2xl font-semibold">Share a Recipe</h2>
<form onSubmit={submit} className="grid gap-4">
<div>
<label className="mb-1 block text-sm">Title</label>
<input className="w-full rounded-xl border px-3 py-2" value={title} onChange={(e) => setTitle(e.target.value)} required />
</div>
<div>
<label className="mb-1 block text-sm">Short Description</label>
<textarea className="w-full rounded-xl border px-3 py-2" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
</div>
<div className="grid gap-4 md:grid-cols-2">
<div>
<label className="mb-1 block text-sm">Ingredients (one per line)</label>
<textarea className="h-40 w-full rounded-xl border px-3 py-2" value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
</div>
<div>
<label className="mb-1 block text-sm">Instructions (one step per line)</label>
<textarea className="h-40 w-full rounded-xl border px-3 py-2" value={instructions} onChange={(e) => setInstructions(e.target.value)} />
</div>
</div>
<div className="grid gap-4 md:grid-cols-2">
<div>
<label className="mb-1 block text-sm">Category</label>
<input className="w-full rounded-xl border px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Dessert, Vegan" />
</div>
<div>
<label className="mb-1 block text-sm">Photo</label>
<input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
</div>
</div>
<div className="flex items-center gap-3">
<button disabled={loading} className="rounded-xl bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50">{loading ? "Uploading…" : "Publish"}</button>
<Link to="/" className="rounded-xl border px-4 py-2">Cancel</Link>
</div>
</form>
</div>
);
}export default NewRecipePage;