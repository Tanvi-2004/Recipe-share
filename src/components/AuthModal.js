import React, { useState} from "react";
import { ENDPOINTS } from "../utils/endpoints";
import { apiFetch } from "../utils/apiFetch";

function AuthModal({ open, onClose, onAuthed }) {
    const [mode, setMode] = useState("login");
const [form, setForm] = useState({ name: "", email: "", password: "" });
const [loading, setLoading] = useState(false);
const submit = async (e) => {
e.preventDefault();
setLoading(true);
try {
const path = mode === "login" ? ENDPOINTS.login : ENDPOINTS.register;
const data = await apiFetch(path, { method: "POST", body: form });
// Expect { user, token }
if (data?.token) onAuthed(data.user || { email: form.email, name: data?.user?.name || form.name }, data.token);
onClose();
} catch (err) {
alert(`Auth failed: ${err.message || err}`);
} finally {
setLoading(false);
}
};


if (!open) return null;
return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
<div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
<div className="mb-4 flex items-center justify-between">
<h2 className="text-xl font-semibold">{mode === "login" ? "Login" : "Create Account"}</h2>
<button onClick={onClose} className="rounded-lg px-2 py-1 text-gray-500 hover:bg-gray-100">✕</button>
</div>
<div className="mb-4 flex gap-2">
<button
className={`flex-1 rounded-xl px-4 py-2 ${mode === "login" ? "bg-gray-900 text-white" : "bg-gray-100"}`}
onClick={() => setMode("login")}
>Login</button>
<button
className={`flex-1 rounded-xl px-4 py-2 ${mode === "register" ? "bg-gray-900 text-white" : "bg-gray-100"}`}
onClick={() => setMode("register")}
>Register</button>
</div>
<form onSubmit={submit} className="space-y-3">
{mode === "register" && (
<div>
<label className="mb-1 block text-sm">Name</label>
<input className="w-full rounded-xl border px-3 py-2" value={form.name}
onChange={(e) => setForm({ ...form, name: e.target.value })} required />
</div>
)}
<div>
<label className="mb-1 block text-sm">Email</label>
<input type="email" className="w-full rounded-xl border px-3 py-2" value={form.email}
onChange={(e) => setForm({ ...form, email: e.target.value })} required />
</div>
<div>
<label className="mb-1 block text-sm">Password</label>
<input type="password" className="w-full rounded-xl border px-3 py-2" value={form.password}
onChange={(e) => setForm({ ...form, password: e.target.value })} required />
</div>
<button disabled={loading}
className="w-full rounded-xl bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50">
{loading ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
</button>
</form>
</div>
</div>
);
}export default AuthModal;