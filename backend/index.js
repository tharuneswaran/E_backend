const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let data = [];

app.post("/add", (req, res) => {
  data.push(req.body);
  console.log(data);
  res.json({ message: "Saved", data });
});

app.get("/add", (req, res) => {
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.post("/add", (req, res) => {
  data.push(req.body);
  res.json(data);
});

app.get("/add", (req, res) => {
  res.json(data);
});

app.delete("/add/:index", (req, res) => {
  data.splice(req.params.index, 1);
  res.json(data);
});