const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const ENDPOINTS = {
health: "/api/health",
register: "/api/auth/register",
login: "/api/auth/login",
recipes: "/api/recipes",
recipe: (id) => `/api/recipes/${id}`,
comments: (id) => `/api/recipes/${id}/comments`,
rate: (id) => `/api/recipes/${id}/ratings`, // body: { rating: number }
favoriteAdd: (id) => `/api/recipes/${id}/favorite`, // POST to add
favoriteRemove: (id) => `/api/recipes/${id}/favorite`, // DELETE to remove
favoritesMine: "/api/users/me/favorites",
categories: "/api/categories", // optional; falls back if missing
};


// Helper: API wrapper with auth header
async function apiFetch(path, { method = "GET", body, isForm = false } = {}) {
const token = localStorage.getItem("rs_token");
const headers = {};
if (!isForm) headers["Content-Type"] = "application/json";
if (token) headers["Authorization"] = `Bearer ${token}`;


const res = await fetch(`${API_BASE}${path}`, {
method,
headers,
body: isForm ? body : body ? JSON.stringify(body) : undefined,
credentials: "include",
});
if (!res.ok) {
let err = { status: res.status, message: res.statusText };
try {
const data = await res.json();
err.message = data?.message || data?.error || err.message;
} catch {}
throw err;
}
// Try to parse JSON; allow empty bodies
try {
return await res.json();
} catch {
return null;
}
}