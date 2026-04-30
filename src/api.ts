import {
  clearAccessToken,
  clearRefreshToken,
  getAccessToken,
  setAccessToken,
  setRefreshToken
} from "./auth";
import { USER_SERVICE_URLS } from "./Utils/urls.ts";

export async function authFetchWithRefresh(
  url: string,
  options: RequestInit = {},
  retryCount = 0
): Promise<Response> {

  // Try once
  const response = await authFetch(url, options);

  // Bearer token expired. Try to refresh and retry once.
  if (response.status === 401 && retryCount < 1) {
    const refreshResponse = await fetch(USER_SERVICE_URLS.AUTHENTICATION.REFRESH_TOKEN, { method: "POST" });
    if (!refreshResponse.ok) {
      // Refresh failed — clear tokens and redirect to login
      clearAccessToken();
      clearRefreshToken();
      await fetch(USER_SERVICE_URLS.AUTHENTICATION.LOGOUT, { method: "POST" });
      window.location.href = "/login";
      throw new Error("Session expired");
    }

    const data = await refreshResponse.json();
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);

    // Only retry after successful refresh
    return authFetchWithRefresh(url, options, retryCount + 1);
  }

  return response;
}

async function authFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {

  const token = getAccessToken();

  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return await fetch(url, {
    ...options,
    headers,
  });
}