import { prisma } from "../lib/client";

const TMDB_API_KEY = process.env.TMDB_API_KEY;

async function getMovieDetails(movieId: number) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`
  );
  if (!res.ok) {
    throw new Error("Failed to fetch movie details from TMDB");
  }
  return res.json();
}

export async function getFavorites(userId: number) {
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    orderBy: { order: "asc" },
  });

  const withDetails = await Promise.all(
    favorites.map(async (fav) => ({
      ...fav,
      movie: await getMovieDetails(fav.movieId),
    }))
  );

  return withDetails;
}

export async function addFavorite(userId: number, movieId: number, order = 0) {
  const fav = await prisma.favorite.create({
    data: { userId, movieId, order },
  });

  return {
    ...fav,
    movie: await getMovieDetails(movieId),
  };
}

export async function removeFavorite(userId: number, movieId: number) {
  return prisma.favorite.deleteMany({
    where: { userId, movieId },
  });
}
