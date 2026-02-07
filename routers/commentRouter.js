import express from "express";
import Comment from "../models/Comment.js";

const router = express.Router();

// Add Comment to a Post
router.post("/add", async (req, res) => {
  try {
    const newComment = new Comment(req.body);
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete Comment
router.delete("/delete/:cid", async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.cid);
    res.send("Comment Deleted");
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
