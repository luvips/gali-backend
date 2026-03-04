import "server-only";
import { TMDB_BASE_URL } from "./config";

export async function fetchTMDB(
  endpoint: string,
  params?: Record<string, string>
): Promise<unknown> {
  const apiKey = process.env.TMDB_API_KEY;
  const apiToken = process.env.TMDB_API_TOKEN;
  if (!apiKey && !apiToken) {
    throw new Error("Configura TMDB_API_KEY o TMDB_API_TOKEN en .env.local");
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  if (apiKey) {
    url.searchParams.set("api_key", apiKey);
  }
  if (params) {
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  }

  const res = await fetch(url.toString(), {
    headers: {
      ...(apiToken ? { Authorization: `Bearer ${apiToken}` } : {}),
      "Content-Type": "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
