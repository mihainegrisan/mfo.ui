import { getToken } from "./auth";

export async function authFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {

  const token = getToken();

  // === Which one is better? This or the one below? ===
  // const headers: Record<string, string> = {
  //   "Content-Type": "application/json",
  //   ...(options.headers as Record<string, string> | undefined),
  // };
  //
  // if (token) {
  //   headers.Authorization = `Bearer ${token}`;
  // }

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