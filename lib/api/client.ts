import type { LandingData } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function fetchLandingData(): Promise<LandingData> {
  const res = await fetch(`${API_URL}/api/landing`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<LandingData>;
}
