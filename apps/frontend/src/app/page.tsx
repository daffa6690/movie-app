"use client";

import { useState } from "react";
import LoginForm from "@/components/forms/LoginForm";
import RegisterForm from "@/components/forms/RegisterForm";

export default function HomePage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-4xl font-bold mb-4">🎬 Welcome to Movie App</h1>
      <p className="text-gray-600 mb-6">
        Discover movies, create your favorite list, and manage them easily.
      </p>
      <div className="flex gap-4">
        <a
          href="/movies"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Browse Movies
        </a>
        <button
          onClick={() => setShowLogin(true)}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
        >
          Login
        </button>
        <button
          onClick={() => setShowRegister(true)}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
        >
          Register
        </button>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setShowLogin(false)}
            >
              &times;
            </button>
            <LoginForm onClose={() => setShowLogin(false)} />
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegister && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setShowRegister(false)}
            >
              &times;
            </button>
            <RegisterForm onClose={() => setShowRegister(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
