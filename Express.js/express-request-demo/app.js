const express = require("express");
const app = express();
const studentRoutes = require("./routes/student");

// Middleware to parse JSON
app.use(express.json());

// Using the Router
app.use("/student", studentRoutes);

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
