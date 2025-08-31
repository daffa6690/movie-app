"use client";

import Link from "next/link";
import { getToken, removeToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  
  useEffect(() => {
    setToken(getToken());
  }, []);

  function handleLogout() {
    removeToken();
    setToken(null); 
    router.push("/login");
  }

  return (
    <nav className="flex justify-between p-4 bg-gray-800 text-white">
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/movies">Movies</Link>
        {token && <Link href="/favorites">Favorites</Link>}
      </div>
      <div>
        {token ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <>
            <Link href="/login" className="mr-4">
              Login
            </Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
