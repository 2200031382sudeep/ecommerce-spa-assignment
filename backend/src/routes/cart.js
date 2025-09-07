import { Router } from "express";
import Cart from "../models/Cart.js";
import Item from "../models/Item.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

// Get current user's cart
router.get("/", async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.item");
  res.json(cart || { items: [] });
});

// Add or update an item in cart: { itemId, qty }
router.post("/add", async (req, res) => {
  const { itemId, qty = 1 } = req.body;
  const item = await Item.findById(itemId);
  if (!item) return res.status(404).json({ error: "Item not found" });

  const cart = await Cart.findOne({ user: req.user.id });
  const idx = cart.items.findIndex(ci => ci.item.toString() == itemId);
  if (idx >= 0) {
    cart.items[idx].qty += qty;
  } else {
    cart.items.push({ item: itemId, qty });
  }
  await cart.save();
  const populated = await cart.populate("items.item");
  res.json(populated);
});

// Update quantity: { itemId, qty }
router.patch("/update", async (req, res) => {
  const { itemId, qty } = req.body;
  const cart = await Cart.findOne({ user: req.user.id });
  const idx = cart.items.findIndex(ci => ci.item.toString() == itemId);
  if (idx < 0) return res.status(404).json({ error: "Item not in cart" });
  if (qty <= 0) cart.items.splice(idx, 1);
  else cart.items[idx].qty = qty;
  await cart.save();
  const populated = await cart.populate("items.item");
  res.json(populated);
});

// Clear cart
router.delete("/clear", async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  cart.items = [];
  await cart.save();
  res.json({ ok: true });
});

export default router;
