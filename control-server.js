const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

let state = "idle"; // idle | started

app.get("/start", (req, res) => {
  state = "started";
  res.send("Hackathon started");
});

app.get("/reset", (req, res) => {
  state = "idle";
  res.send("Hackathon reset");
});

app.get("/status", (req, res) => {
  res.json({ state });
});

app.listen(3001, () => {
  console.log("Control server running on http://localhost:3001");
});
