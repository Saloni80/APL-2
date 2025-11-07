// Demonstration of OS Utility Module Functions in Node.js

// Import the 'os' module
const os = require('os');

// 1️⃣ os.type() - Returns the operating system name
console.log("🖥️ Operating System Type:", os.type());
console.log("----------------------------------");

// 2️⃣ os.platform() - Returns the operating system platform
console.log("💻 Platform:", os.platform());
console.log("----------------------------------");

// 3️⃣ os.arch() - Returns the CPU architecture
console.log("⚙️ CPU Architecture:", os.arch());
console.log("----------------------------------");

// 4️⃣ os.totalmem() & os.freemem() - Memory info
console.log("💾 Total Memory:", (os.totalmem() / (1024 ** 3)).toFixed(2), "GB");
console.log("📉 Free Memory:", (os.freemem() / (1024 ** 3)).toFixed(2), "GB");
console.log("----------------------------------");

// 5️⃣ os.uptime() - System uptime in seconds
console.log("⏱️ System Uptime:", (os.uptime() / 3600).toFixed(2), "hours");
console.log("----------------------------------");

// Extra (optional): Current user info
console.log("👤 Current User Info:", os.userInfo());
