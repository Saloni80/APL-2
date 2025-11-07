const express = require("express");
const app = express();

// Middleware (runs for every request)
app.use((req, res, next) => {
  console.log("A new request received at: " + new Date().toLocaleString());
  next(); // Pass control to the next handler
});

// Another middleware to parse JSON body
app.use(express.json());

// Route 1
app.get("/", (req, res) => {
  res.send("Welcome to the Home Page");
});

// Route 2
app.get("/about", (req, res) => {
  res.send("This is the About Page");
});

// Route 3 (POST Example)
app.post("/login", (req, res) => {
  res.send(`Login Data Received: ${JSON.stringify(req.body)}`);
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
