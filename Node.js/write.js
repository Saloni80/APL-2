// Import the 'fs' module
const fs = require('fs');

// Specify the file name and content
const fileName = 'output.txt';
const content = 'Hello, this is content written using Node.js!';

// Write content to file
fs.writeFile(fileName, content, 'utf8', (err) => {
  if (err) {
    console.error('Error writing to file:', err);
    return;
  }
  console.log('File written successfully!');
});
