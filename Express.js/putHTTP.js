const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// PUT Method Example
app.put("/update", (req, res) => {
  const { id, name } = req.body; // Read data sent from client
  res.send(`Data Updated Successfully! ID: ${id}, New Name: ${name}`);
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
