import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// Medicine Schema
const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rack: { type: String, required: true },
});

const Medicine = mongoose.model("Medicine", medicineSchema);

// GET all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch medicines" });
  }
});

// POST new medicine
router.post("/", async (req, res) => {
  try {
    const { name, rack } = req.body;
    const newMedicine = new Medicine({ name, rack });
    await newMedicine.save();
    res.json(newMedicine);
  } catch (err) {
    res.status(500).json({ error: "Failed to save medicine" });
  }
});

export default router;
