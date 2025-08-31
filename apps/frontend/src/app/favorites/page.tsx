"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import MovieCard from "@/components/Moviecard";

interface Favorite {
  movieId: number;
  order: number;
  movie: {
    id: number;
    title: string;
    year: number;
    poster: string;
  };
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  async function loadFavorites() {
    try {
      const data = await apiFetch<any[]>("/favorites");
      const mapped = data.map((fav) => ({
        movieId: fav.movieId,
        order: fav.order,
        movie: {
          id: fav.movie.id,
          title: fav.movie.title,
          year: new Date(fav.movie.release_date).getFullYear(),
          poster: "https://image.tmdb.org/t/p/w500" + fav.movie.poster_path,
        },
      }));

      setFavorites(mapped);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      {favorites.map((fav) => (
        <MovieCard
          key={fav.movieId}
          id={fav.movie.id}
          title={fav.movie.title}
          year={fav.movie.year}
          poster={fav.movie.poster}
          isFavorite={true}
          onFavoriteToggle={loadFavorites}
        />
      ))}
    </div>
  );
}
