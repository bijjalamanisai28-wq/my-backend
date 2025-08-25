import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Customer from "./models/Customer.js";
import Medicine from "./models/Medicine.js"; // ✅ NEW

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ===============================
// CUSTOMER ROUTES
// ===============================
app.get("/customers", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/customers", async (req, res) => {
  try {
    console.log("📩 Received data for new customer:", req.body);
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.json(newCustomer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/customers/:id", async (req, res) => {
  try {
    console.log(`✏️ Received update for customer ${req.params.id}:`, req.body);
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedCustomer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/customers/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑️ Customer Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ===============================
// MEDICINE ROUTES
// ===============================
app.get("/api/medicines", async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/medicines", async (req, res) => {
  try {
    console.log("📩 Received data for new medicine:", req.body);
    const newMedicine = new Medicine(req.body);
    await newMedicine.save();
    res.json(newMedicine);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/medicines/:id", async (req, res) => {
  try {
    console.log(`✏️ Received update for medicine ${req.params.id}:`, req.body);
    const updatedMedicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedMedicine);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/medicines/:id", async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑️ Medicine Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// server.js
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`🚀 Backend running on http://0.0.0.0:${PORT}`)
);

