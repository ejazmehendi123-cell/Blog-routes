import express from "express";
import Category from "../models/Category.js";

const router = express.Router();

// Add Category
router.post("/add", async (req, res) => {
  try {
    const newCat = new Category(req.body);
    const savedCat = await newCat.save();
    res.status(201).json(savedCat);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Categories
router.get("/all", async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
