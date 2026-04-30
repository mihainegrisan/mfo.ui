import { useState } from "react";
import * as React from "react";
import {USER_SERVICE_URLS} from "../Utils/urls.ts";

interface LoginPageProps {
  onLoginSuccess: (accessToken: string, refreshToken: string) => void;
}

function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setHasError(false);
    setIsLoading(true);

    try {
      const response = await fetch(USER_SERVICE_URLS.AUTHENTICATION.LOGIN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(`Login failed - ${data.status} ${data.title}`);
      }

      // if (response.status === 404) {
      //   console.error(`${data.status} ${data.title}`);
      //   setHasError(true);
      // }

      onLoginSuccess(data.accessToken, data.refreshToken);
    } catch (error) {
      console.error("Login error:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <div className="mb-3">
        <label htmlFor="exampleInputEmail" className="form-label">Email address</label>
        <input type="email" className="form-control" id="exampleInputEmail" aria-describedby="emailHelp"
               value={email}
               onChange={(e) => setEmail(e.target.value)}/>
        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
      </div>

      <div className="mb-3">
        <label htmlFor="exampleInputPassword" className="form-label">Password</label>
        <input type="password" className="form-control" id="exampleInputPassword"
               value={password}
               onChange={(e) => setPassword(e.target.value)}/>
        <div id="passwordHelpBlock" className="form-text">
          Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special
          characters, or emoji. (this is static for now)
        </div>
      </div>

      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck"/>
        <label className="form-check-label" htmlFor="exampleCheck">Keep me signed in (not implemented)</label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>

      {hasError && <p>Login failed.</p>}
    </form>
  );
}

export default LoginPage;