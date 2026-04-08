import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabase';

const DATA_FILE_PATH = path.join(process.cwd(), 'src/data/images.json');
const SHOWCASE_FILE_PATH = path.join(process.cwd(), 'src/data/showcase.json');
const SETTINGS_FILE_PATH = path.join(process.cwd(), 'src/data/settings.json');

export async function POST(request) {
  try {
    const data = await request.json();
    const { password, action, payload } = data;

    if (password !== 'promptcopykor') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // --- UPLOAD / ADD PROMPT ---
    if (action === 'upload') {
      if (supabase) {
        // Get max ID to increment
        const { data: lastImage } = await supabase.from('images').select('id').order('id', { ascending: false }).limit(1);
        const nextId = lastImage?.length > 0 ? (parseInt(lastImage[0].id) + 1).toString() : "1";

        const newImage = { id: nextId, ...payload, unlocked: false, dateAdded: Date.now() };
        const { error } = await supabase.from('images').insert([newImage]);
        if (error) throw error;
        return NextResponse.json({ success: true, image: newImage });
      } else {
        const images = JSON.parse(fs.readFileSync(DATA_FILE_PATH, 'utf8'));
        const newImage = {
          id: (images.length > 0 ? Math.max(...images.map(img => parseInt(img.id))) + 1 : 1).toString(),
          ...payload,
          unlocked: false,
          dateAdded: Date.now()
        };
        images.push(newImage);
        fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(images, null, 2));
        return NextResponse.json({ success: true, image: newImage });
      }
    }

    // --- EDIT PROMPT ---
    if (action === 'edit_prompt') {
      if (supabase) {
        const { id, ...updateData } = payload;
        const { error } = await supabase.from('images').update(updateData).eq('id', id);
        if (error) throw error;
        return NextResponse.json({ success: true, image: payload });
      } else {
        const images = JSON.parse(fs.readFileSync(DATA_FILE_PATH, 'utf8'));
        const index = images.findIndex(img => img.id === payload.id);
        if (index === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        images[index] = { ...images[index], ...payload };
        fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(images, null, 2));
        return NextResponse.json({ success: true, image: images[index] });
      }
    }

    // --- UPDATE FEATURED ---
    if (action === 'update_featured') {
      if (supabase) {
        const { error } = await supabase.from('settings').upsert({ id: 'global', featuredIds: payload.featuredIds });
        if (error) throw error;
        return NextResponse.json({ success: true });
      } else {
        fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify({ featuredIds: payload.featuredIds }, null, 2));
        return NextResponse.json({ success: true });
      }
    }

    // --- UPLOAD SHOWCASE ---
    if (action === 'upload_showcase') {
      if (supabase) {
        const newItem = { ...payload, dateAdded: Date.now() };
        const { error } = await supabase.from('showcase').insert([newItem]);
        if (error) throw error;
        return NextResponse.json({ success: true, item: newItem });
      } else {
        const showcase = JSON.parse(fs.readFileSync(SHOWCASE_FILE_PATH, 'utf8'));
        const newItem = { ...payload, dateAdded: Date.now() };
        showcase.unshift(newItem);
        fs.writeFileSync(SHOWCASE_FILE_PATH, JSON.stringify(showcase, null, 2));
        return NextResponse.json({ success: true, item: newItem });
      }
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Admin API error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
