import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { authFetchWithRefresh } from "../api";
import { USER_SERVICE_URLS } from "../Utils/urls";
import type User from "../Types/User";

/**
 * Users page - displays list of all users.
 * Requires authentication.
 */
export default function UsersPage() {
  const { isAuthenticated, logout } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      if (!isAuthenticated) {
        setUsers([]);
        return;
      }
      setLoading(true);
      setError(false);
      try {
        const response = await authFetchWithRefresh(
          USER_SERVICE_URLS.USERS.GET_ALL,
        );

        if (response.status === 401) {
          logout();
          return;
        }

        if (response.status === 403) {
          setError(true);
          setUsers([]);
          return;
        }

        if (!response.ok) {
          setError(true);
          return;
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="m-3">
      {error && <p className="text-danger">API has errors.</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <h2>Users</h2>
          <ul>
            {users.map((user) => (
              <li key={user.userId}>{user.firstName}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
