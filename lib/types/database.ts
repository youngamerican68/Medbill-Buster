/**
 * TypeScript types matching the Supabase database schema
 * These types ensure type safety when working with database records
 */

export type BillStatus =
  | 'uploaded'
  | 'parsed'
  | 'reviewed'
  | 'analyzed'
  | 'payment_pending'
  | 'paid'
  | 'packet_generated';

export type LineItemSource = 'extracted' | 'user_added' | 'user_edited';

export type PaymentStatus = 'created' | 'succeeded' | 'failed';

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface Bill {
  id: string;
  user_id: string | null;
  file_path: string;
  status: BillStatus;
  total_billed: number | null;
  estimated_fair_min: number | null;
  estimated_fair_max: number | null;
  estimated_overcharge: number | null;
  provider_name: string | null;
  service_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface BillLineItem {
  id: string;
  bill_id: string;
  description: string;
  code: string | null;
  amount: number;
  source: LineItemSource;
  medicare_allowed_amount: number | null;
  overcharge_ratio: number | null;
  is_flagged: boolean;
  created_at: string;
}

export interface Packet {
  id: string;
  bill_id: string;
  pdf_path: string;
  summary_json: PacketSummary | null;
  created_at: string;
}

export interface Payment {
  id: string;
  bill_id: string;
  stripe_session_id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  created_at: string;
  updated_at: string;
}

/**
 * Packet summary structure stored in JSONB
 * This allows easy HTML rendering without re-parsing PDF
 */
export interface PacketSummary {
  coverSummary: string;
  letterBody: string;
  phoneScript: string;
  analysis: {
    totalBilled: number;
    estimatedFairMin: number;
    estimatedFairMax: number;
    estimatedOvercharge: number;
    flaggedItemsCount: number;
  };
  flaggedItems: Array<{
    description: string;
    code: string | null;
    amount: number;
    medicareAllowedAmount: number | null;
    overchargeRatio: number | null;
  }>;
}

/**
 * Input/output types for API operations
 */

export interface CreateBillInput {
  email?: string;
  file_path: string;
  user_id?: string;
}

export interface UpdateBillInput {
  status?: BillStatus;
  total_billed?: number;
  estimated_fair_min?: number;
  estimated_fair_max?: number;
  estimated_overcharge?: number;
  provider_name?: string;
  service_date?: string;
}

export interface CreateLineItemInput {
  bill_id: string;
  description: string;
  code?: string;
  amount: number;
  source?: LineItemSource;
}

export interface UpdateLineItemInput {
  description?: string;
  code?: string;
  amount?: number;
  source?: LineItemSource;
  medicare_allowed_amount?: number;
  overcharge_ratio?: number;
  is_flagged?: boolean;
}

/**
 * Analysis result type
 * Returned by analyzeBill function
 */
export interface BillAnalysisResult {
  billId: string;
  totalBilled: number;
  estimatedFairMin: number;
  estimatedFairMax: number;
  estimatedOvercharge: number;
  flaggedItems: Array<{
    id: string;
    description: string;
    code: string | null;
    amount: number;
    medicareAllowedAmount: number | null;
    overchargeRatio: number | null;
  }>;
  itemsWithoutReference: number;
  totalItemsAnalyzed: number;
}
