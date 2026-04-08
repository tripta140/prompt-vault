const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function migrate() {
  console.log("🚀 Starting Supabase Migration...");

  try {
    // 1. Load Data
    const images = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/images.json'), 'utf8'));
    const showcase = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/showcase.json'), 'utf8'));
    const settings = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/settings.json'), 'utf8'));

    // 2. Clear and Insert Images
    console.log(`- Uploading ${images.length} images...`);
    const { error: imgErr } = await supabase.from('images').upsert(images);
    if (imgErr) console.error("Error uploading images:", imgErr.message);

    // 3. Clear and Insert Showcase
    console.log(`- Uploading ${showcase.length} showcase items...`);
    const { error: showErr } = await supabase.from('showcase').upsert(showcase);
    if (showErr) console.error("Error uploading showcase:", showErr.message);

    // 4. Update Settings
    console.log(`- Updating global settings...`);
    const { error: setErr } = await supabase.from('settings').upsert({ id: 'global', featuredIds: settings.featuredIds || [] });
    if (setErr) console.error("Error uploading settings:", setErr.message);

    console.log("\n✅ Supabase Migration Complete!");
    console.log("SQL TO RUN IN SUPABASE SQL EDITOR (Create Tables):");
    console.log(`
    -- Create images table
    create table images (
      id text primary key,
      title text,
      category text,
      "aspectRatio" text,
      gender text,
      "imageUrl" text,
      prompt text,
      unlocked boolean default false,
      "dateAdded" bigint,
      likes int default 0,
      clicks int default 0
    );

    -- Create showcase table
    create table showcase (
      id uuid default gen_random_uuid() primary key,
      title text,
      author text,
      description text,
      image text,
      "dateAdded" bigint
    );

    -- Create settings table
    create table settings (
      id text primary key,
      "featuredIds" jsonb
    );
    `);

  } catch (err) {
    console.error("Migration failed:", err);
  }
}

migrate();
