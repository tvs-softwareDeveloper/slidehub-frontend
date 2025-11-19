import { Navigate, useLocation } from "react-router-dom";

export default function RequireAuth({ children }) {
    const location = useLocation();
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";

    if (location.pathname.startsWith("/bekijkscherm")) {
        return children;
    }

    if (isLoggedIn && location.pathname === "/login") {
        return <Navigate to="/" replace />;
    }

    if (!isLoggedIn && location.pathname !== "/login") {
        return <Navigate to="/login" replace />;
    }

    return children;
}
