import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.route";
import moviesRoutes from "./routes/movies.route";
import favoritesRoutes from "./routes/favorites.route";

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    credentials: true, // jika perlu cookie/jwt via header
  })
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/movies", moviesRoutes);
app.use("/api/favorites", favoritesRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
