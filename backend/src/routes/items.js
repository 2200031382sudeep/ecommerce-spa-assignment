import { Router } from "express";
import Item from "../models/Item.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/items?category=..&q=..&priceMin=..&priceMax=..&page=1&limit=12
router.get("/", async (req, res) => {
  const { category, q, priceMin, priceMax, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (priceMin || priceMax) filter.price = {};
  if (priceMin) filter.price.$gte = Number(priceMin);
  if (priceMax) filter.price.$lte = Number(priceMax);
  if (q) filter.$text = { $search: q };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Item.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Item.countDocuments(filter)
  ]);
  res.json({ items, total, page: Number(page), limit: Number(limit) });
});

// Create item (protected, assume admin for demo)
router.post("/", requireAuth, async (req, res) => {
  const { title, description = "", price, category, image = "" } = req.body;
  if (!title || !price || !category) return res.status(400).json({ error: "Missing fields" });
  const item = await Item.create({ title, description, price, category, image });
  res.status(201).json(item);
});

router.put("/:id", requireAuth, async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

export default router;
