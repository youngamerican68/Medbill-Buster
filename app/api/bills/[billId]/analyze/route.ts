/**
 * POST /api/bills/[billId]/analyze
 *
 * Triggers bill analysis comparing charges to Medicare rates
 */

import { NextRequest, NextResponse } from 'next/server';
import { getBill } from '@/lib/db';
import { analyzeBill } from '@/lib/analyzeBill';

export async function POST(
  request: NextRequest,
  { params }: { params: { billId: string } }
) {
  try {
    const { billId } = params;

    // Load bill to verify it exists
    const bill = await getBill(billId);
    if (!bill) {
      return NextResponse.json({ error: 'Bill not found' }, { status: 404 });
    }

    if (bill.status !== 'reviewed' && bill.status !== 'parsed') {
      return NextResponse.json(
        { error: 'Bill must be reviewed before analysis' },
        { status: 400 }
      );
    }

    // Run analysis
    // This updates the database with analysis results
    const analysis = await analyzeBill(billId);

    return NextResponse.json({
      message: 'Bill analyzed successfully',
      analysis: {
        totalBilled: analysis.totalBilled,
        estimatedFairMin: analysis.estimatedFairMin,
        estimatedFairMax: analysis.estimatedFairMax,
        estimatedOvercharge: analysis.estimatedOvercharge,
        flaggedItemsCount: analysis.flaggedItems.length,
        totalItemsAnalyzed: analysis.totalItemsAnalyzed,
        itemsWithoutReference: analysis.itemsWithoutReference,
      },
    });
  } catch (error) {
    console.error('Analyze API error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to analyze bill',
      },
      { status: 500 }
    );
  }
}
