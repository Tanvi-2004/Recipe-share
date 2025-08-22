import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RequireAuth({ auth, children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("rs_token");
    // If auth prop is provided, check it; otherwise, check localStorage token
    if ((auth && !auth.user) || (!auth && !token)) {
      navigate("/login", { replace: true });
    }
  }, [auth, navigate]); // ✅ includes navigate, no ESLint warning

  return children;
}

