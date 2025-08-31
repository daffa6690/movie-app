"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import MovieCard from "@/components/Moviecard";

interface Movie {
  id: number;
  title: string;
  year: number;
  poster: string;
}

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    apiFetch<any[]>("/movies/popular")
      .then((data) => {
        const mapped = data.map((m) => ({
          id: m.id,
          title: m.title,
          year: new Date(m.release_date).getFullYear(),
          poster: "https://image.tmdb.org/t/p/w500" + m.poster_path,
        }));
        setMovies(mapped);
      })
      .catch((err) => console.error(err));
  }, []);

  async function reload() {
    console.log("favorite updated");
  }

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      {movies.map((m) => (
        <MovieCard
          key={m.id}
          id={m.id}
          title={m.title}
          year={m.year}
          poster={m.poster}
          isFavorite={false}         
          onFavoriteToggle={reload}  
        />
      ))}
    </div>
  );
}
