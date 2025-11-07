const { MongoClient } = require("mongodb");

// Replace your local MongoDB URL
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("collegeDB");          // Database name
    const collection = db.collection("students"); // Collection name

    // Insert Multiple Records
    const result = await collection.insertMany([
      { rollno: 1, name: "Saloni", course: "Computer", marks: 85 },
      { rollno: 2, name: "Amit", course: "Mechanical", marks: 78 },
      { rollno: 3, name: "Riya", course: "Civil", marks: 92 }
    ]);

    console.log("✅ Records Inserted:", result.insertedCount);
  } 
  catch (error) {
    console.log("❌ Error:", error);
  } 
  finally {
    await client.close();
  }
}

run();
