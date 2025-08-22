// Base URL of your backend API
// Change this to match your backend server (local or deployed)
export const API_BASE = "http://localhost:5000/api";  

// All your API routes in one place
export const ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE}/auth/login`,
    REGISTER: `${API_BASE}/auth/register`,
    LOGOUT: `${API_BASE}/auth/logout`,
    PROFILE: `${API_BASE}/auth/profile`,
  },
  RECIPES: {
    ALL: `${API_BASE}/recipes`,
    CREATE: `${API_BASE}/recipes`,
    DETAIL: (id) => `${API_BASE}/recipes/${id}`,
    FAVORITES: `${API_BASE}/recipes/favorites`,
  },
  COMMENTS: {
    FOR_RECIPE: (id) => `${API_BASE}/recipes/${id}/comments`,
  },
  RATINGS: {
    FOR_RECIPE: (id) => `${API_BASE}/recipes/${id}/ratings`,
  },
};