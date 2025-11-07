// Import the 'fs' module
const fs = require('fs');

// Specify the directory path
const dirPath = './'; // current directory

// Read the directory
fs.readdir(dirPath, (err, files) => {
  if (err) {
    console.error('Error reading directory:', err);
    return;
  }

  console.log('Files and folders in directory:');
  files.forEach(file => {
    console.log(file);
  });
});
