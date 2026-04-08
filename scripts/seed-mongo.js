const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("Please set MONGODB_URI in your .env.local file.");
  process.exit(1);
}

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB.");

    const db = client.db('promptVault');

    // Load local JSON data
    const imagesData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/images.json'), 'utf8'));
    const showcaseData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/showcase.json'), 'utf8'));
    const settingsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/settings.json'), 'utf8'));

    // Upload Images
    if (imagesData.length > 0) {
      console.log(`Found ${imagesData.length} images. Clearing old and inserting new...`);
      await db.collection('images').deleteMany({});
      await db.collection('images').insertMany(imagesData);
      console.log("Images inserted successfully.");
    }

    // Upload Showcase
    if (showcaseData.length > 0) {
      console.log(`Found ${showcaseData.length} showcase items. Clearing and inserting...`);
      await db.collection('showcase').deleteMany({});
      await db.collection('showcase').insertMany(showcaseData);
      console.log("Showcase inserted successfully.");
    }

    // Upload Settings
    console.log(`Uploading settings...`);
    await db.collection('settings').updateOne(
      { _id: 'global' },
      { $set: { featuredIds: settingsData.featuredIds || [] } },
      { upsert: true }
    );
    console.log("Settings uploaded successfully.");

    console.log("\nMigration Complete! Your JSON data is now live in MongoDB Atlas.");
    
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
