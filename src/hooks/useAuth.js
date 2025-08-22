import{useState} from "react";
export default function useAuth() {
const [user, setUser] = useState(() => {
const raw = localStorage.getItem("rs_user");
return raw ? JSON.parse(raw) : null;
});
const [token, setToken] = useState(() => localStorage.getItem("rs_token"));


const login = (user, token) => {
setUser(user);
setToken(token);
localStorage.setItem("rs_user", JSON.stringify(user));
localStorage.setItem("rs_token", token);
};
const logout = () => {
setUser(null);
setToken(null);
localStorage.removeItem("rs_user");
localStorage.removeItem("rs_token");
};


return { user, token, login, logout };
}