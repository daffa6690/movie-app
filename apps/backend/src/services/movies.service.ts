import axios from "axios";

const BASE_URL = process.env.TMDB_BASE_URL;
const API_KEY = process.env.TMDB_API_KEY;

interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string;
  vote_average: number;
}

interface TMDBListResponse {
  results: Movie[];
  page: number;
  total_results: number;
  total_pages: number;
}

export async function getPopularMovies(): Promise<Movie[]> {
  const res = await axios.get<TMDBListResponse>(`${BASE_URL}/movie/popular`, {
    params: { api_key: API_KEY, language: "en-US", page: 1 },
  });
  return res.data.results;
}


export async function getMovieById(id: string): Promise<Movie> {
  const res = await axios.get<Movie>(`${BASE_URL}/movie/${id}`, {
    params: { api_key: API_KEY, language: "en-US" },
  });
  return res.data;
}
