const express = require("express");
const router = express.Router();

// Route 1: GET method
router.get("/", (req, res) => {
  res.send("Welcome to Student Home Page");
});

// Route 2: GET with parameter
router.get("/:id", (req, res) => {
  res.send(`Student ID: ${req.params.id}`);
});

// Route 3: POST method
router.post("/add", (req, res) => {
  res.send("New Student Added Successfully");
});

module.exports = router;
