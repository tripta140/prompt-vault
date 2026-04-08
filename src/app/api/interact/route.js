import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { supabase } from '@/lib/supabase';

export async function POST(req) {
  try {
    const { id, action } = await req.json(); // action can be 'like' or 'click'
    
    if (!id || !action) {
      return NextResponse.json({ error: 'Missing id or action' }, { status: 400 });
    }

    // 1. Try Supabase
    if (supabase) {
      const column = action === 'like' ? 'likes' : 'clicks';
      
      // Increment logic for Supabase (using direct update)
      // Note: In production you might want an RPC for atomicity, but simple update works for now
      const { data: currentData } = await supabase
        .from('images')
        .select(column)
        .eq('id', id)
        .single();

      if (currentData) {
        const { error } = await supabase
          .from('images')
          .update({ [column]: (currentData[column] || 0) + 1 })
          .eq('id', id);

        if (!error) return NextResponse.json({ success: true });
      }
    }

    // 2. Fallback to local JSON
    const dataFilePath = path.join(process.cwd(), 'src', 'data', 'images.json');
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const images = JSON.parse(fileContents);

    let updated = false;
    const updatedImages = images.map(img => {
      if (img.id === id) {
        updated = true;
        return {
          ...img,
          likes: action === 'like' ? (img.likes || 0) + 1 : (img.likes || 0),
          clicks: action === 'click' ? (img.clicks || 0) + 1 : (img.clicks || 0)
        };
      }
      return img;
    });

    if (!updated) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    await fs.writeFile(dataFilePath, JSON.stringify(updatedImages, null, 2), 'utf8');
    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
