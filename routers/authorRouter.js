import express from "express";
import Author from "../models/Author.js";

const router = express.Router();

// Add Author
router.post("/add", async (req, res) => {
  try {
    const newAuthor = new Author(req.body);
    const savedAuthor = await newAuthor.save();
    res.status(201).json(savedAuthor);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Author by ID
router.get("/get/:id", async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    res.status(200).json(author);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
