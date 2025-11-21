/**
 * POST /api/bills/upload
 *
 * Handles file upload and creates bill record
 */

import { NextRequest, NextResponse } from 'next/server';
import { createBill } from '@/lib/db';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const email = formData.get('email') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.name}`;
    const filePath = `bills/${filename}`;

    // Upload to Supabase storage
    // TODO: Configure Supabase storage bucket named 'bills'
    const fileBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from('bills')
      .upload(filePath, fileBuffer, {
        contentType: file.type,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return NextResponse.json(
        { error: 'Failed to upload file' },
        { status: 500 }
      );
    }

    // Create bill record
    // TODO: For MVP, we're allowing guest uploads (no user_id)
    // In production, you'd get user_id from session
    const bill = await createBill({
      file_path: filePath,
      // user_id: session?.user?.id, // Add when auth is implemented
    });

    return NextResponse.json({
      billId: bill.id,
      message: 'File uploaded successfully',
    });
  } catch (error) {
    console.error('Upload API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
