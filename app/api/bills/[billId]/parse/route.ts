/**
 * POST /api/bills/[billId]/parse
 *
 * Triggers OCR and AI parsing of uploaded bill
 */

import { NextRequest, NextResponse } from 'next/server';
import { getBill, updateBill, createLineItem } from '@/lib/db';
import { ocrAndParseBill } from '@/lib/ai';
import { getFileUrl } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { billId: string } }
) {
  try {
    const { billId } = params;

    // Load bill
    const bill = await getBill(billId);
    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    if (bill.status !== 'uploaded') {
      return NextResponse.json(
        { error: 'Bill has already been parsed' },
        { status: 400 }
      );
    }

    // Get file URL from storage
    const fileUrl = await getFileUrl('bills', bill.file_path);

    // Parse bill using AI
    const parsedBill = await ocrAndParseBill(fileUrl);

    // Update bill metadata
    await updateBill(billId, {
      provider_name: parsedBill.providerName || null,
      service_date: parsedBill.serviceDate || null,
      status: 'parsed',
    });

    // Insert parsed line items
    for (const item of parsedBill.lineItems) {
      await createLineItem({
        bill_id: billId,
        description: item.description,
        code: item.code,
        amount: item.amount || 0,
        source: 'extracted',
      });
    }

    return NextResponse.json({
      message: 'Bill parsed successfully',
      lineItemsCount: parsedBill.lineItems.length,
      providerName: parsedBill.providerName,
      serviceDate: parsedBill.serviceDate,
    });
  } catch (error) {
    console.error('Parse API error:', error);
    return NextResponse.json(
      { error: 'Failed to parse bill' },
      { status: 500 }
    );
  }
}
