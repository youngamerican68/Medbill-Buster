/**
 * GET /api/packets/[billId]/download
 *
 * Downloads the generated PDF packet
 */

import { NextRequest, NextResponse } from 'next/server';
import { getBill, getPacketByBillId } from '@/lib/db';
import { supabase } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { billId: string } }
) {
  try {
    const { billId } = params;

    // Verify bill exists and is paid
    const bill = await getBill(billId);
    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    if (bill.status !== 'paid' && bill.status !== 'packet_generated') {
      return NextResponse.json(
        { error: 'Bill has not been paid' },
        { status: 403 }
      );
    }

    // Get packet
    const packet = await getPacketByBillId(billId);
    if (!packet) {
      return NextResponse.json(
        { error: 'Packet not found' },
        { status: 404 }
      );
    }

    // For MVP, since we're not generating real PDFs yet, return JSON
    // TODO: Replace with actual PDF download when PDF generation is implemented

    // In production with real PDFs:
    // const { data, error } = await supabase.storage
    //   .from('packets')
    //   .download(packet.pdf_path);
    //
    // if (error) {
    //   throw error;
    // }
    //
    // return new NextResponse(data, {
    //   headers: {
    //     'Content-Type': 'application/pdf',
    //     'Content-Disposition': `attachment; filename="negotiation-packet-${billId}.pdf"`,
    //   },
    // });

    // For MVP, return HTML version
    const { generatePacketHTML } = await import('@/lib/packetGenerator');
    const html = generatePacketHTML(packet.summary_json);

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `inline; filename="negotiation-packet-${billId}.html"`,
      },
    });
  } catch (error) {
    console.error('Download packet error:', error);
    return NextResponse.json(
      { error: 'Failed to download packet' },
      { status: 500 }
    );
  }
}
