import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true, index: true },
  category: { type: String, required: true, index: true },
  image: { type: String, default: "" }
}, { timestamps: true });

itemSchema.index({ title: "text", description: "text" });

export default mongoose.model("Item", itemSchema);
