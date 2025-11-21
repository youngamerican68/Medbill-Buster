/**
 * Medicare Reference Pricing Module
 *
 * This module loads and provides access to Medicare allowed amounts for medical codes.
 * The data is loaded from a CSV file containing CPT/HCPCS codes and their allowed amounts.
 *
 * For MVP, we use a simple in-memory cache. In production, this could be:
 * - Loaded from a database
 * - Cached in Redis
 * - Updated periodically from CMS data
 */

import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import path from 'path';

export interface MedicareFee {
  code: string;
  description: string;
  allowedAmount: number;
}

interface MedicareFeeRecord {
  allowedAmount: number;
  description: string;
}

class MedicarePricingService {
  private fees: Map<string, MedicareFeeRecord> = new Map();
  private loaded = false;

  /**
   * Load Medicare fee data from CSV file
   * This is called lazily on first access
   */
  private loadData(): void {
    if (this.loaded) return;

    try {
      // TODO: Update this path based on your project structure
      // For now, loading from data/medicare_fees.csv
      const dataPath = path.join(process.cwd(), 'data', 'medicare_fees.csv');
      const fileContent = readFileSync(dataPath, 'utf-8');

      // Parse CSV
      const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
      }) as Array<{ code: string; description: string; allowed_amount: string }>;

      // Load into map for O(1) lookup
      for (const record of records) {
        this.fees.set(record.code.toUpperCase(), {
          allowedAmount: parseFloat(record.allowed_amount),
          description: record.description,
        });
      }

      this.loaded = true;
      console.log(`✓ Loaded ${this.fees.size} Medicare fee records`);
    } catch (error) {
      console.error('Failed to load Medicare pricing data:', error);
      // For MVP, we'll continue with empty data
      // In production, this should probably throw
      this.loaded = true;
    }
  }

  /**
   * Get Medicare allowed amount for a given code
   * @param code - CPT, HCPCS, or other medical billing code
   * @returns Medicare fee data or null if not found
   */
  getMedicareFee(code: string): MedicareFee | null {
    this.loadData();

    if (!code) return null;

    const normalizedCode = code.toUpperCase().trim();
    const fee = this.fees.get(normalizedCode);

    if (!fee) return null;

    return {
      code: normalizedCode,
      description: fee.description,
      allowedAmount: fee.allowedAmount,
    };
  }

  /**
   * Batch lookup for multiple codes
   * More efficient than calling getMedicareFee repeatedly
   */
  getMedicareFees(codes: string[]): Map<string, MedicareFee> {
    this.loadData();

    const results = new Map<string, MedicareFee>();

    for (const code of codes) {
      if (!code) continue;

      const normalizedCode = code.toUpperCase().trim();
      const fee = this.fees.get(normalizedCode);

      if (fee) {
        results.set(normalizedCode, {
          code: normalizedCode,
          description: fee.description,
          allowedAmount: fee.allowedAmount,
        });
      }
    }

    return results;
  }

  /**
   * Search for codes by description (fuzzy matching)
   * Useful for debugging or admin interfaces
   */
  searchByDescription(query: string, limit = 10): MedicareFee[] {
    this.loadData();

    const queryLower = query.toLowerCase();
    const results: MedicareFee[] = [];

    for (const [code, fee] of this.fees.entries()) {
      if (fee.description.toLowerCase().includes(queryLower)) {
        results.push({
          code,
          description: fee.description,
          allowedAmount: fee.allowedAmount,
        });

        if (results.length >= limit) break;
      }
    }

    return results;
  }

  /**
   * Get statistics about loaded data
   * Useful for health checks and monitoring
   */
  getStats() {
    this.loadData();

    return {
      totalCodes: this.fees.size,
      loaded: this.loaded,
    };
  }
}

// Export singleton instance
export const medicarePricing = new MedicarePricingService();

/**
 * Helper function for quick lookups
 * This is the main API used throughout the application
 */
export function getMedicareFee(code: string): MedicareFee | null {
  return medicarePricing.getMedicareFee(code);
}

/**
 * Helper for batch lookups
 */
export function getMedicareFees(codes: string[]): Map<string, MedicareFee> {
  return medicarePricing.getMedicareFees(codes);
}
