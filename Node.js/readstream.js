// readStream.js
// Reading data from a file using readable stream

const fs = require("fs");

// Create a readable stream to read from output.txt
const readStream = fs.createReadStream("output.txt", "utf8");

// When data is available
readStream.on("data", (chunk) => {
  console.log("📖 Reading data chunk:");
  console.log(chunk);
});

// When reading is complete
readStream.on("end", () => {
  console.log("✅ Finished reading from output.txt");
});

// Handle errors
readStream.on("error", (err) => {
  console.error("❌ Error reading file:", err);
});
