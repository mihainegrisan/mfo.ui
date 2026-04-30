import { Routes, Route, Outlet, useNavigate } from "react-router-dom";
import "./App.css";
import LoginPage from "./Authentication/LoginPage";
import NavigationBar from "./NavigationBar";
import ProductsView from "./Products/ProductsView";
import { useAuth } from "./context/useAuth";
import { ProtectedRoute, RedirectToLogin } from "./routes";
import HomePage from "./pages/HomePage.tsx";
import UsersPage from "./pages/UsersPage.tsx";

function App() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  function handleLoginSuccess(accessToken: string, refreshToken: string) {
    login(accessToken, refreshToken);
    navigate("/");
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Routes>
      {/* Layout route: NavigationBar always visible */}
      <Route
        element={
          <>
            <NavigationBar onLogout={handleLogout} />
            <Outlet />
          </>
        }
      >
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
        />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/users" element={<UsersPage />} />
          <Route path="/products" element={<ProductsView />} />
        </Route>

        {/* Fallback for unmatched routes */}
        <Route path="*" element={<RedirectToLogin />} />
      </Route>
    </Routes>
  );
}

export default App;
