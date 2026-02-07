import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  status: { type: String, default: "draft" },
  createdate: { type: Date, default: Date.now },
  // Relationships
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "Author" },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
});

export default mongoose.model("Post", PostSchema);
