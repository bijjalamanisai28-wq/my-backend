// models/Medicine.js
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rack: { type: String, required: true },
  quantity: { type: Number, default: 0 },
  expiryDate: { type: Date }
});

const Medicine = mongoose.model("Medicine", medicineSchema);
export default Medicine;
