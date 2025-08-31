import { Request, Response } from "express";
import * as movieService from "../services/movies.service";

export async function getPopular(req: Request, res: Response) {
  try {
    const movies = await movieService.getPopularMovies();
    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch popular movies" });
  }
}

export async function getById(req: Request, res: Response) {
  try {
    const movie = await movieService.getMovieById(req.params.id);
    res.json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch movie details" });
  }
}
