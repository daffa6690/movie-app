import { Router } from "express";
import { getPopular, getById } from "../controllers/movies.controller";

const router = Router();

router.get("/popular", getPopular);

router.get("/:id", getById);

export default router;
