import { Router } from "express";
import {
  getFavoritesHandler,
  addFavoriteHandler,
  removeFavoriteHandler,
} from "../controllers/favorite.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);
router.get("/", getFavoritesHandler);
router.post("/", addFavoriteHandler);
router.delete("/:movieId", removeFavoriteHandler);

export default router;
