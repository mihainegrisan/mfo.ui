import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState<User[]>([]);

  interface User {
    id: number;
    firstName: string;
  }

  const apiUrl = "https://localhost:7151/api/users";

  async function loadUsers() {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Failed to load users");
    const data = await response.json();
    console.log(data);
    return data;
  }

  useEffect(() => {
    async function FetchData() {
      try {
        const users = await loadUsers();
        setUsers(users);
      } catch (error) {
        console.error("Error fetching users:", error);
        return;
      }
    }
    FetchData();
  }, []);

  return (
    <>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.firstName}</li>
        ))}
      </ul>

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
