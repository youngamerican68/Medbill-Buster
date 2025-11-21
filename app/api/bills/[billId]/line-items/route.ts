/**
 * PUT /api/bills/[billId]/line-items
 *
 * Updates line items after user review/edit
 */

import { NextRequest, NextResponse } from 'next/server';
import { getBill, updateBill, upsertLineItems } from '@/lib/db';

interface LineItemInput {
  description: string;
  code?: string;
  amount: number;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { billId: string } }
) {
  try {
    const { billId } = params;
    const body = await request.json();
    const { lineItems } = body as { lineItems: LineItemInput[] };

    if (!lineItems || !Array.isArray(lineItems)) {
      return NextResponse.json(
        { error: 'lineItems array is required' },
        { status: 400 }
      );
    }

    if (lineItems.length === 0) {
      return NextResponse.json(
        { error: 'At least one line item is required' },
        { status: 400 }
      );
    }

    // Validate line items
    for (const item of lineItems) {
      if (!item.description || !item.amount) {
        return NextResponse.json(
          { error: 'Each line item must have description and amount' },
          { status: 400 }
        );
      }

      if (item.amount <= 0) {
        return NextResponse.json(
          { error: 'Amounts must be positive' },
          { status: 400 }
        );
      }
    }

    // Load bill to verify it exists
    const bill = await getBill(billId);
    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    // Upsert line items (replaces all existing items)
    await upsertLineItems(billId, lineItems);

    // Update bill status
    await updateBill(billId, { status: 'reviewed' });

    return NextResponse.json({
      message: 'Line items updated successfully',
      count: lineItems.length,
    });
  } catch (error) {
    console.error('Update line items API error:', error);
    return NextResponse.json(
      { error: 'Failed to update line items' },
      { status: 500 }
    );
  }
}
