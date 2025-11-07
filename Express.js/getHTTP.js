const express = require("express");
const app = express();

// GET Method Example
app.get("/", (req, res) => {
  res.send("You have used GET HTTP Method");
});

// Another GET route
app.get("/hello", (req, res) => {
  res.send("Hello! This is a GET request to /hello");
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
