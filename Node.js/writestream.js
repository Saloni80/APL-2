// writeStream.js
// Writing data to a file using writable stream

const fs = require("fs");

// Create a writable stream to write data into output.txt
const writeStream = fs.createWriteStream("output.txt");

// Data to write
const data = "Hello! This is written using a writable stream in Node.js.\n";

// Write data multiple times
for (let i = 1; i <= 5; i++) {
  writeStream.write(`${i}: ${data}`);
}

// End the stream
writeStream.end();

// When writing is finished
writeStream.on("finish", () => {
  console.log("✅ Data successfully written to output.txt");
});

// Handle errors
writeStream.on("error", (err) => {
  console.error("❌ Error writing file:", err);
});
