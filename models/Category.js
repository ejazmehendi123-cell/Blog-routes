import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  cat_name: { type: String, required: true },
  cat_des: { type: String },
  status: { type: String, default: "active" },
  create: { type: Date, default: Date.now },
});

export default mongoose.model("Category", CategorySchema);
