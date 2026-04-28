import { useEffect, useState } from "react";
import "./App.css";
import ProductsView from "./Products/ProductsView";
import LoginPage from "./Authentication/LoginPage";
import { authFetch } from "./api";
import { clearToken, isAuthenticated, setToken } from "./auth";
import NavigationBar from "./NavigationBar";

interface User {
  userId: string;
  firstName: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [apiHasErrors, setApiHasErrors] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const apiUrl = "https://localhost:7000/api/users";

  useEffect(() => {
    setAuthenticated(isAuthenticated());
  }, []);

  useEffect(() => {
    if (!authenticated) {
      setUsers([]);
      return;
    }

    async function loadUsers() {
      setApiHasErrors(false);
      try {
        const response = await authFetch(apiUrl);

        if (response.status === 401) {
          clearToken();
          setAuthenticated(false);
          setUsers([]);
          return;
        }

        if (response.status === 403) {
          setApiHasErrors(true);
          return;
        }

        if (!response.ok) {
          setApiHasErrors(true);
          return;
        }

        const data = await response.json();
        console.log(data);
        setUsers(data);

      } catch (error) {
        console.error("Error fetching users:", error);
        setApiHasErrors(true);
      }
    }

    loadUsers();
  }, [authenticated]);


  function handleLoginSuccess(token: string) {
    setToken(token);
    setAuthenticated(true);
  }

  function handleLogout() {
    clearToken();
    setAuthenticated(false);
    setUsers([]);
  }

  if (!authenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <NavigationBar onLogout={handleLogout} />

      {apiHasErrors && <p>API has errors.</p>}

      <ul>
        {users.map((user) => (
          <li key={user.userId}>{user.firstName}</li>
        ))}
      </ul>

      <ProductsView />
      <br />
    </>
  );
}

export default App;