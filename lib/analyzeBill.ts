/**
 * Bill Analysis Module
 *
 * This module contains ALL the business logic for analyzing medical bills.
 * CRITICAL: All calculations happen HERE in code, NOT in LLM prompts.
 *
 * Analysis steps:
 * 1. Load bill and line items from database
 * 2. For each line item with a code, look up Medicare allowed amount
 * 3. Calculate overcharge ratios (billed / allowed)
 * 4. Flag items that exceed threshold (e.g., 3x Medicare rate)
 * 5. Compute bill-level totals and estimates
 * 6. Update database with analysis results
 */

import { getMedicareFee } from './medicarePricing';
import { supabase } from './supabase';
import type { BillAnalysisResult, BillLineItem } from './types/database';

/**
 * Configuration for analysis thresholds
 * These can be adjusted based on market research
 */
const ANALYSIS_CONFIG = {
  // Items billed at 3x or more of Medicare rate are flagged
  OVERCHARGE_FLAG_THRESHOLD: 3.0,

  // Conservative multipliers for "fair range" estimates
  // These represent typical commercial insurance rates vs Medicare
  FAIR_RANGE_MIN_MULTIPLIER: 1.5, // 150% of Medicare (low end of fair)
  FAIR_RANGE_MAX_MULTIPLIER: 2.5, // 250% of Medicare (high end of fair)

  // For items without Medicare reference, we can't calculate fair range
  // but we still include them in total billed
};

/**
 * Analyze a bill and update database with results
 *
 * This is the main analysis function called from the API route.
 * It performs all calculations and updates both line items and bill records.
 *
 * @param billId - UUID of the bill to analyze
 * @returns Analysis results with computed metrics
 */
export async function analyzeBill(billId: string): Promise<BillAnalysisResult> {
  // 1. Load bill and all line items
  const { data: lineItems, error: lineItemsError } = await supabase
    .from('bill_line_items')
    .select('*')
    .eq('bill_id', billId)
    .order('created_at', { ascending: true });

  if (lineItemsError || !lineItems) {
    throw new Error(`Failed to load line items: ${lineItemsError?.message}`);
  }

  if (lineItems.length === 0) {
    throw new Error('No line items found for this bill');
  }

  // 2. Analyze each line item
  let totalBilled = 0;
  let totalFairMin = 0;
  let totalFairMax = 0;
  let itemsWithReference = 0;
  const flaggedItems: BillAnalysisResult['flaggedItems'] = [];

  for (const item of lineItems) {
    // Add to total billed
    totalBilled += Number(item.amount);

    // If item has a code, look up Medicare data
    if (item.code) {
      const medicareFee = getMedicareFee(item.code);

      if (medicareFee) {
        itemsWithReference++;

        // Calculate overcharge ratio
        const overchargeRatio = Number(item.amount) / medicareFee.allowedAmount;

        // Determine if flagged
        const isFlagged = overchargeRatio >= ANALYSIS_CONFIG.OVERCHARGE_FLAG_THRESHOLD;

        // Update line item with analysis results
        await supabase
          .from('bill_line_items')
          .update({
            medicare_allowed_amount: medicareFee.allowedAmount,
            overcharge_ratio: Number(overchargeRatio.toFixed(2)),
            is_flagged: isFlagged,
          })
          .eq('id', item.id);

        // Add to fair range totals
        totalFairMin += medicareFee.allowedAmount * ANALYSIS_CONFIG.FAIR_RANGE_MIN_MULTIPLIER;
        totalFairMax += medicareFee.allowedAmount * ANALYSIS_CONFIG.FAIR_RANGE_MAX_MULTIPLIER;

        // Collect flagged items for result
        if (isFlagged) {
          flaggedItems.push({
            id: item.id,
            description: item.description,
            code: item.code,
            amount: Number(item.amount),
            medicareAllowedAmount: medicareFee.allowedAmount,
            overchargeRatio: Number(overchargeRatio.toFixed(2)),
          });
        }
      } else {
        // Code exists but no Medicare reference found
        await supabase
          .from('bill_line_items')
          .update({
            medicare_allowed_amount: null,
            overcharge_ratio: null,
            is_flagged: false,
          })
          .eq('id', item.id);
      }
    } else {
      // No code - can't analyze
      await supabase
        .from('bill_line_items')
        .update({
          medicare_allowed_amount: null,
          overcharge_ratio: null,
          is_flagged: false,
        })
        .eq('id', item.id);
    }
  }

  // 3. Calculate bill-level metrics
  // Estimated overcharge = amount billed above the fair range max
  const estimatedOvercharge = Math.max(0, totalBilled - totalFairMax);

  // 4. Update bill record with analysis results
  const { error: updateError } = await supabase
    .from('bills')
    .update({
      total_billed: totalBilled,
      estimated_fair_min: totalFairMin,
      estimated_fair_max: totalFairMax,
      estimated_overcharge: estimatedOvercharge,
      status: 'analyzed',
    })
    .eq('id', billId);

  if (updateError) {
    throw new Error(`Failed to update bill: ${updateError.message}`);
  }

  // 5. Return analysis result
  const result: BillAnalysisResult = {
    billId,
    totalBilled,
    estimatedFairMin: totalFairMin,
    estimatedFairMax: totalFairMax,
    estimatedOvercharge,
    flaggedItems,
    itemsWithoutReference: lineItems.length - itemsWithReference,
    totalItemsAnalyzed: lineItems.length,
  };

  return result;
}

/**
 * Get analysis summary for a bill without re-running analysis
 * Use this to display results after analysis has been run
 *
 * @param billId - UUID of the bill
 * @returns Analysis summary or null if not analyzed yet
 */
export async function getAnalysisSummary(
  billId: string
): Promise<BillAnalysisResult | null> {
  // Load bill
  const { data: bill, error: billError } = await supabase
    .from('bills')
    .select('*')
    .eq('id', billId)
    .single();

  if (billError || !bill) {
    return null;
  }

  // Check if analyzed
  if (
    !bill.total_billed ||
    !bill.estimated_fair_min ||
    !bill.estimated_fair_max ||
    bill.estimated_overcharge === null
  ) {
    return null;
  }

  // Load flagged items
  const { data: flaggedItems, error: flaggedError } = await supabase
    .from('bill_line_items')
    .select('*')
    .eq('bill_id', billId)
    .eq('is_flagged', true)
    .order('overcharge_ratio', { ascending: false });

  if (flaggedError) {
    return null;
  }

  // Load all items to get counts
  const { data: allItems, error: allItemsError } = await supabase
    .from('bill_line_items')
    .select('*')
    .eq('bill_id', billId);

  if (allItemsError || !allItems) {
    return null;
  }

  const itemsWithReference = allItems.filter((item) => item.medicare_allowed_amount !== null).length;

  return {
    billId,
    totalBilled: Number(bill.total_billed),
    estimatedFairMin: Number(bill.estimated_fair_min),
    estimatedFairMax: Number(bill.estimated_fair_max),
    estimatedOvercharge: Number(bill.estimated_overcharge),
    flaggedItems: flaggedItems.map((item) => ({
      id: item.id,
      description: item.description,
      code: item.code,
      amount: Number(item.amount),
      medicareAllowedAmount: item.medicare_allowed_amount ? Number(item.medicare_allowed_amount) : null,
      overchargeRatio: item.overcharge_ratio ? Number(item.overcharge_ratio) : null,
    })),
    itemsWithoutReference: allItems.length - itemsWithReference,
    totalItemsAnalyzed: allItems.length,
  };
}

/**
 * Helper to format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Helper to generate teaser bullets for pre-payment preview
 * Returns 2-3 high-level findings without revealing full details
 */
export function generateTeaserBullets(analysis: BillAnalysisResult): string[] {
  const bullets: string[] = [];

  if (analysis.flaggedItems.length > 0) {
    // Sort by overcharge ratio descending
    const sorted = [...analysis.flaggedItems].sort(
      (a, b) => (b.overchargeRatio || 0) - (a.overchargeRatio || 0)
    );

    // Add up to 3 teaser bullets
    const top3 = sorted.slice(0, 3);

    for (const item of top3) {
      if (item.overchargeRatio) {
        const description = item.description.length > 50
          ? item.description.substring(0, 50) + '...'
          : item.description;

        bullets.push(
          `One charge for "${description}" billed at ~${item.overchargeRatio.toFixed(1)}× typical Medicare rates`
        );
      }
    }
  }

  // Add a bullet about overall savings potential
  if (analysis.estimatedOvercharge > 0) {
    bullets.push(
      `Total potential overcharges identified: ${formatCurrency(analysis.estimatedOvercharge)}`
    );
  }

  // If not many flagged items, add a generic bullet
  if (bullets.length === 0) {
    bullets.push(
      'Several charges exceed typical commercial insurance rates'
    );
  }

  return bullets;
}
