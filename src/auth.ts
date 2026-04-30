const TOKEN_ACCESS_KEY = "access_token";
const TOKEN_REFRESH_KEY = "refresh_token";

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_ACCESS_KEY);
}

export function setAccessToken(token: string) {
  localStorage.setItem(TOKEN_ACCESS_KEY, token);
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_ACCESS_KEY);
}

export function checkIfAuthenticated(): boolean {
  return !!getAccessToken();
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(TOKEN_REFRESH_KEY);
}

export function setRefreshToken(token: string) {
  localStorage.setItem(TOKEN_REFRESH_KEY, token);
}

export function clearRefreshToken() {
  localStorage.removeItem(TOKEN_REFRESH_KEY);
}