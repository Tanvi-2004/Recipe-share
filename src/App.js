import {  useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";

// 🔹 Custom hook
import useAuth from "./hooks/useAuth";

// 🔹 Components
import Header from "./components/Header";
import AuthModal from "./components/AuthModal";
import RequireAuth from "./routes/RequireAuth";

// 🔹 Pages
import HomePage from "./pages/HomePage";
import NewRecipePage from "./pages/NewRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import FavoritesPage from "./pages/FavoritesPage";

export default function App() {
const auth = useAuth();
const [showAuth, setShowAuth] = useState(false);
const [search, setSearch] = useState("");
const [ setRecipes] = useState([]);

  useEffect(() => {
    fetch("/api/recipes") // ✅ thanks to proxy, no need to write full http://localhost:5000
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setRecipes(data);
      })
      .catch(err => console.error("Failed to load recipes:", err));
  }, []);


return (
<Router>
<Header auth={auth} onLoginClick={() => setShowAuth(true)} search={search} setSearch={setSearch} />
<main>
<Routes>
<Route path="/" element={<HomePage auth={auth} search={search} />} />
<Route path="/new" element={
<RequireAuth auth={auth}>
<NewRecipePage />
</RequireAuth>
} />
<Route path="/recipes/:id" element={<RecipeDetailPage auth={auth} />} />
<Route path="/favorites" element={
<RequireAuth auth={auth}>
<FavoritesPage />
</RequireAuth>
} />
<Route path="*" element={<div className="p-6">Page not found.</div>} />
</Routes>
</main>


<AuthModal open={showAuth && !auth.user} onClose={() => setShowAuth(false)} onAuthed={auth.login} />
</Router>
);
}