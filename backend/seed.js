import Item from "./src/models/Item.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const defaults = [
  { title: "Classic White T-Shirt", description: "Soft cotton tee", price: 499, category: "Apparel", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200" },
  { title: "Running Shoes", description: "Lightweight trainers", price: 2999, category: "Footwear", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200" },
  { title: "Wireless Headphones", description: "Over-ear, noise-isolating", price: 4599, category: "Electronics", image: "https://images.unsplash.com/photo-1518444084543-1f85b6f2a02c?q=80&w=1200" },
  { title: "Ceramic Mug", description: "350ml matte finish", price: 399, category: "Home", image: "https://images.unsplash.com/photo-1502417334526-44ea7a9eeea7?q=80&w=1200" },
  { title: "Backpack 20L", description: "Everyday carry", price: 1999, category: "Accessories", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200" }
];

export async function seedIfEmpty() {
  if (!process.env.MONGODB_URI) return;
  if (mongoose.connection.readyState !== 1) return;
  const count = await Item.countDocuments();
  if (count === 0) {
    await Item.insertMany(defaults);
    console.log("Seeded default items.");
  }
}

if (process.argv[1].includes("seed.js")) {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI");
  await mongoose.connect(uri);
  await seedIfEmpty();
  await mongoose.disconnect();
  console.log("Seeding complete.");
}
