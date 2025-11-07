// Demonstration of Process Global Object Functions in Node.js

// 1️⃣ process.argv - Command-line arguments
console.log("✅ Command-line Arguments:");
console.log(process.argv);
console.log("----------------------------------");

// 2️⃣ process.cwd() - Current working directory
console.log("📂 Current Working Directory:");
console.log(process.cwd());
console.log("----------------------------------");

// 3️⃣ process.env - Environment variables
console.log("🌍 Environment Variables Example:");
console.log("USERNAME:", process.env.USERNAME || "Not available");
console.log("PATH:", process.env.PATH);
console.log("----------------------------------");

// 4️⃣ process.memoryUsage() - Memory usage details
console.log("💾 Memory Usage Details:");
console.log(process.memoryUsage());
console.log("----------------------------------");

// 5️⃣ process.exit() - Exit the program (0 means success)
console.log("👋 Exiting the program...");
process.exit(0);

// This line will not execute after process.exit()
console.log("This message will not appear.");
