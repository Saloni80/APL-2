// Import the 'fs' module
const fs = require('fs');

// 1️⃣ Write content to a file
fs.writeFile('demo.txt', 'Hello, this is a sample file!', (err) => {
  if (err) throw err;
  console.log('✅ File written successfully!');

  // 2️⃣ Read the file
  fs.readFile('demo.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('📖 File content:\n', data);

    // 3️⃣ Append more data
    fs.appendFile('demo.txt', '\nThis line is appended.', (err) => {
      if (err) throw err;
      console.log('➕ Data appended successfully!');

      // 4️⃣ Read directory content
      fs.readdir('./', (err, files) => {
        if (err) throw err;
        console.log('\n📂 Files and folders in current directory:');
        files.forEach(file => console.log('  -', file));

        // 5️⃣ Delete the file
        fs.unlink('demo.txt', (err) => {
          if (err) throw err;
          console.log('\n🗑️ File deleted successfully!');
        });
      });
    });
  });
});
