import { getToken } from "./auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:2121/api";

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  

 const headers: Record<string, string> = {
  "Content-Type": "application/json",
};

const token = getToken();
if (token) {
  headers["Authorization"] = `Bearer ${token}`;
}


  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let msg = "Something went wrong";
    try {
      const errData = await res.json();
      msg = errData.message || msg;
    } catch {}
    throw new Error(msg);
  }

  return res.json();
}
