// Import the 'fs' module
const fs = require('fs');

// Specify the file path
const filePath = 'example.txt';

// Read file asynchronously
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File content:\n', data);
});
