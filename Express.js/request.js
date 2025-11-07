const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// 1) req.method
// 2) req.url
// 3) req.headers
// 4) req.query
// 5) req.body

app.get("/info", (req, res) => {
  res.send(`
    <h2>Request Object Demonstration</h2>
    <p><strong>Request Method:</strong> ${req.method}</p>
    <p><strong>Request URL:</strong> ${req.url}</p>
    <p><strong>Request Headers:</strong> ${JSON.stringify(req.headers)}</p>
  `);
});

// Using Query Parameters: ?name=Saloni&age=20
app.get("/user", (req, res) => {
  res.send(`Hello ${req.query.name}, Your age is ${req.query.age}`);
});

// Using Body Data (POST Request)
app.post("/login", (req, res) => {
  res.send(`Username: ${req.body.username}, Password: ${req.body.password}`);
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
