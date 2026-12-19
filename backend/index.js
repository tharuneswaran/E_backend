const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
  console.error("Missing MONGO_URI in .env");
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));
}

let data = [];

app.post("/add", (req, res) => {
  data.push(req.body);
  console.log(data);
  res.json({ message: "Saved", data });
});

app.get("/add", (req, res) => {
  res.json(data);
});

app.delete("/add/:index", (req, res) => {
  data.splice(req.params.index, 1);
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});