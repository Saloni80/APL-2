const fs = require('fs');

try {
  const files = fs.readdirSync('./'); // current directory
  console.log('Files and folders in directory:');
  files.forEach(file => console.log(file));
} catch (err) {
  console.error('Error reading directory:', err);
}
