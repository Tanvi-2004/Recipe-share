import { useState } from "react";
import { ENDPOINTS } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";
import React, { useEffect } from "react";
export default function Comments({ recipeId }) {
const [items, setItems] = useState([]);
const [text, setText] = useState("");
const [loading, setLoading] = useState(true);


useEffect(() => {
let ignore = false;
async function load() {
setLoading(true);
try {
const data = await apiFetch(ENDPOINTS.comments(recipeId));
if (!ignore) setItems(Array.isArray(data) ? data : data?.comments || []);
} catch (e) {
// If GET isn't supported, skip
} finally {
if (!ignore) setLoading(false);
}
}
load();
return () => { ignore = true; };
}, [recipeId]);


const submit = async (e) => {
e.preventDefault();
if (!text.trim()) return;
try {
const newComment = await apiFetch(ENDPOINTS.comments(recipeId), { method: "POST", body: { text } });
setItems((prev) => [newComment, ...prev]);
setText("");
} catch (e) {
alert(`Comment failed: ${e.message}`);
}
};


return (
<div className="space-y-4">
<form onSubmit={submit} className="flex gap-2">
<input className="flex-1 rounded-xl border px-3 py-2" placeholder="Write a comment…" value={text}
onChange={(e) => setText(e.target.value)} />
<button className="rounded-xl bg-gray-900 px-4 py-2 text-white">Post</button>
</form>
{loading ? (
<div className="text-sm text-gray-500">Loading comments…</div>
) : items.length === 0 ? (
<div className="text-sm text-gray-500">No comments yet.</div>
) : (
<ul className="space-y-3">
{items.map((c, idx) => (
<li key={c._id || idx} className="rounded-xl border p-3">
<div className="text-sm text-gray-600">{c.user?.name || c.user?.email || "User"} · {new Date(c.createdAt || Date.now()).toLocaleString()}</div>
<div>{c.text || c.content || c.comment}</div>
</li>
))}
</ul>
)}
</div>
);
}