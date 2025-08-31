"use client";

import { useEffect, useState } from "react";
import { getToken } from "@/lib/auth";

export function useAuthToken() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = getToken();
    setToken(t);
    setLoading(false);
  }, []);

  return { token, loading };
}
