const express = require("express");
const app = express();

// Middleware to parse JSON data from POST request body
app.use(express.json());

// POST Method Example
app.post("/submit", (req, res) => {
  const { name, age } = req.body;  // Access data sent by client
  res.send(`POST Request Received. Name: ${name}, Age: ${age}`);
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
