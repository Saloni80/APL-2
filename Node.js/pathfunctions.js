// Demonstration of Path Utility Module in Node.js

// Import the 'path' module
const path = require('path');

// Example file path
const filePath = "C:\\Users\\Saloni_8\\Desktop\\APL-II\\college-website\\index.html";

// 1️⃣ path.basename() - Returns the last part of a path (file name)
console.log("📄 File Name:", path.basename(filePath));

// 2️⃣ path.dirname() - Returns the directory name of a path
console.log("📁 Directory Path:", path.dirname(filePath));

// 3️⃣ path.extname() - Returns the file extension
console.log("🧩 File Extension:", path.extname(filePath));

// 4️⃣ path.join() - Joins multiple segments into one normalized path
const joinedPath = path.join("C:", "Users", "Saloni_8", "Desktop", "APL-II", "college-website", "about.html");
console.log("🛣️ Joined Path:", joinedPath);

// 5️⃣ path.resolve() - Resolves relative paths into an absolute path
const resolvedPath = path.resolve("college-website", "src", "main.js");
console.log("🚀 Absolute Path:", resolvedPath);

// Extra: __dirname and __filename (special global variables)
console.log("----------------------------------");
console.log("📍 Current Directory (__dirname):", __dirname);
console.log("📍 Current File (__filename):", __filename);
