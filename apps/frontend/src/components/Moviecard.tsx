import { useState } from "react";
import { apiFetch } from "@/lib/api";

interface MovieCardProps {
  id: number;
  title: string;
  year: number;
  poster: string;
  isFavorite?: boolean;
  onFavoriteToggle?: () => void;
}

export default function MovieCard({
  id,
  title,
  year,
  poster,
  isFavorite = false,
  onFavoriteToggle,
}: MovieCardProps) {
  const [loading, setLoading] = useState(false);

  async function handleToggle() {
    if (loading) return; 
    setLoading(true);

    try {
      if (isFavorite) {
        await apiFetch(`/favorites/${id}`, { method: "DELETE" });
      } else {
        await apiFetch("/favorites", {
          method: "POST",
          body: JSON.stringify({ movieId: id }),
        });
      }

      if (onFavoriteToggle) onFavoriteToggle();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded shadow-md p-4 w-60">
      <img
        src={poster}
        alt={title}
        className="rounded mb-2 w-full h-80 object-cover"
      />
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-500">{year}</p>
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`mt-2 px-3 py-1 rounded ${
          isFavorite ? "bg-red-500" : "bg-blue-500"
        } text-white ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {loading
          ? "Processing..."
          : isFavorite
          ? "Remove Favorite"
          : "Add Favorite"}
      </button>
    </div>
  );
}
