import express from "express";
import Post from "../models/Post.js";

const router = express.Router();

// Create Post
router.post("/create", async (req, res) => {
  try {
    const newPost = new Post(req.body);
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Post with Author and Category details populated
router.get("/details/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("authorId")
      .populate("categoryId");
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
