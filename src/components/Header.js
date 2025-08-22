import React from "react";
import { Link, useNavigate} from "react-router-dom";
function Header({ auth, onLoginClick, search, setSearch }) {
const navigate = useNavigate();
return (
<header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
<div className="mx-auto flex max-w-6xl items-center gap-3 p-3">
<Link to="/" className="rounded-xl bg-gray-900 px-3 py-2 text-white">RecipeShare</Link>
<nav className="flex items-center gap-3 text-sm">
<Link className="rounded-xl px-3 py-2 hover:bg-gray-100" to="/">Home</Link>
<Link className="rounded-xl px-3 py-2 hover:bg-gray-100" to="/new">Create</Link>
<Link className="rounded-xl px-3 py-2 hover:bg-gray-100" to="/favorites">My Favorites</Link>
</nav>
<div className="ml-auto flex items-center gap-2">
<input
value={search}
onChange={(e) => setSearch(e.target.value)}
placeholder="Search recipes…"
className="w-56 rounded-xl border px-3 py-2"
/>
{auth.user ? (
<>
<span className="hidden text-sm text-gray-600 md:block">Hi, {auth.user.name || auth.user.email}</span>
<button className="rounded-xl border px-3 py-2 hover:bg-gray-50" onClick={() => navigate("/profile")}>Profile</button>
<button className="rounded-xl bg-gray-900 px-3 py-2 text-white" onClick={auth.logout}>Logout</button>
</>
) : (
<button className="rounded-xl bg-gray-900 px-3 py-2 text-white" onClick={onLoginClick}>Login</button>
)}
</div>
</div>
</header>
);
}export default Header;