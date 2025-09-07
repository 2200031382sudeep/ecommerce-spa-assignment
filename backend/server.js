import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import authRoutes from "./src/routes/auth.js";
import itemRoutes from "./src/routes/items.js";
import cartRoutes from "./src/routes/cart.js";
import { seedIfEmpty } from "./seed.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

// DB
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in env");
  process.exit(1);
}
await mongoose.connect(MONGODB_URI);

// routes
app.get("/", (req, res) => res.json({ ok: true, name: "ecommerce-backend" }));
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/cart", cartRoutes);

app.listen(PORT, async () => {
  console.log(`API listening on ${PORT}`);
  await seedIfEmpty();
});
