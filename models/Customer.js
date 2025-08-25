// backend/models/Customer.js
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dose: String,
  notes: String
});

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  age: Number,
  address: String,
  medicines: [medicineSchema]
});

export default mongoose.model("Customer", customerSchema);
