import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

/**
 * Wrapper component that checks authentication.
 * If not authenticated, redirects to login.
 * If authenticated, renders child routes (Outlet).
 */
function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

/**
 * Fallback for unmatched routes when authenticated.
 */
function RedirectToHome() {
  return <Navigate to="/" replace />;
}

/**
 * Fallback for unmatched routes when not authenticated.
 */
function RedirectToLogin() {
  return <Navigate to="/login" replace />;
}

export { ProtectedRoute, RedirectToHome, RedirectToLogin };
