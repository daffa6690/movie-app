import { Request, Response } from "express";
import * as favoriteService from "../services/favorites.service";

export async function getFavoritesHandler(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const favorites = await favoriteService.getFavorites(userId);
    return res.json(favorites);
  } catch (err: any) {
    console.error("Error getFavoritesHandler:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function addFavoriteHandler(req: Request, res: Response) {
  try {
    console.log("=== addFavoriteHandler called ===");
    console.log("Headers:", req.headers);
    console.log("Body:", req.body);

    const userId = (req as any).user?.id;
    console.log("User ID from authMiddleware:", userId);

    if (!userId) {
      console.log("Unauthorized: userId missing");
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { movieId, order } = req.body;
    if (!movieId) {
      console.log("Bad request: movieId missing");
      return res.status(400).json({ message: "movieId is required" });
    }

    try {
      console.log(`Fetching TMDB movie details for movieId=${movieId}`);
    } catch (tmdbErr) {
      console.error("Error fetching TMDB:", tmdbErr);
    }

    
    try {
      const favorite = await favoriteService.addFavorite(
        userId,
        Number(movieId),
        order ?? 0
      );
      console.log("Favorite created:", favorite);
      return res.status(201).json(favorite);
    } catch (prismaErr) {
      console.error("Prisma error:", prismaErr);
      return res.status(500).json({ message: "Database error" });
    }
  } catch (err: any) {
    console.error("Unexpected error addFavoriteHandler:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}


export async function removeFavoriteHandler(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const { movieId } = req.params;
    if (!movieId) {
      return res.status(400).json({ message: "movieId is required" });
    }

    await favoriteService.removeFavorite(userId, Number(movieId));
    return res.json({ message: "Favorite removed" });
  } catch (err: any) {
    console.error("Error removeFavoriteHandler:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}
