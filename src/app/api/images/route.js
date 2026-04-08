import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // 1. Try Supabase
    if (supabase) {
      const { data, error } = await supabase
        .from('images')
        .select('*')
        .order('dateAdded', { ascending: false });

      if (!error && data) {
        return NextResponse.json(data);
      }
      console.error('Supabase Error:', error);
    }

    // 2. Fallback to Local JSON
    const dataFilePath = path.join(process.cwd(), 'src', 'data', 'images.json');
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const images = JSON.parse(fileContents);
    return NextResponse.json(images);
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
