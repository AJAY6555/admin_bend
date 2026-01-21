import express from "express";
import Blogs from "../models/Blogs.js";

const router = express.Router();

// PUBLIC ROUTE - Sabke liye blogs dekh sak (koi auth zaruri nahi)
router.get("/blogs", async (req, res) => {
  try {
    const data = await Blogs.find()
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single blog by ID
router.get("/blogs/:id", async (req, res) => {
  try {
    const blog = await Blogs.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" })
    }
    res.json(blog)
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;



