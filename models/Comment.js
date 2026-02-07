import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  comment: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, default: "pending" },
  created: { type: Date, default: Date.now },
  // Relationship to Post
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
});

export default mongoose.model("Comment", CommentSchema);
