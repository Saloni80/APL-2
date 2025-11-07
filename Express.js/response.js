const express = require("express");
const path = require("path");
const app = express();

// 1) res.send()
app.get("/", (req, res) => {
  res.send("<h2>Welcome to Express Response Object Demo</h2>");
});

// 2) res.json()
app.get("/data", (req, res) => {
  res.json({ message: "This is JSON response", status: "success" });
});

// 3) res.status()
app.get("/error", (req, res) => {
  res.status(404).send("Page Not Found");
});

// 4) res.sendFile()
app.get("/file", (req, res) => {
  res.sendFile(path.join(__dirname, "sample.txt")); // Make sure sample.txt exists
});

// 5) res.redirect()
app.get("/google", (req, res) => {
  res.redirect("https://www.google.com");
});

// Server Start
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
