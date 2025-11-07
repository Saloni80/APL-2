// Demonstration of Console Global Object Functions in Node.js

// 1️⃣ console.log() - Display normal messages
console.log("✅ This is a normal log message.");

// 2️⃣ console.error() - Display error messages
console.error("❌ This is an error message.");

// 3️⃣ console.warn() - Display warning messages
console.warn("⚠️ This is a warning message.");

// 4️⃣ console.table() - Display data in a table format
const students = [
  { name: "Saloni", age: 21, course: "B.Tech" },
  { name: "Aditi", age: 22, course: "MCA" },
  { name: "Riya", age: 20, course: "BCA" },
];
console.table(students);

// 5️⃣ console.time() and console.timeEnd() - Measure execution time
console.time("LoopTime");
for (let i = 0; i < 1000000; i++) {}  // Example loop
console.timeEnd("LoopTime");
