/**
 * Database Helper Functions
 *
 * Type-safe wrappers for common database operations.
 * These functions provide better error handling and type safety than using Supabase directly.
 */

import { supabase } from './supabase';
import type {
  Bill,
  BillLineItem,
  Packet,
  Payment,
  CreateBillInput,
  UpdateBillInput,
  CreateLineItemInput,
  UpdateLineItemInput,
} from './types/database';

/**
 * Bills
 */

export async function createBill(input: CreateBillInput): Promise<Bill> {
  const { data, error } = await supabase
    .from('bills')
    .insert({
      user_id: input.user_id || null,
      file_path: input.file_path,
      status: 'uploaded',
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create bill: ${error.message}`);
  }

  return data;
}

export async function getBill(billId: string): Promise<Bill | null> {
  const { data, error } = await supabase
    .from('bills')
    .select('*')
    .eq('id', billId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(`Failed to get bill: ${error.message}`);
  }

  return data;
}

export async function updateBill(
  billId: string,
  updates: UpdateBillInput
): Promise<Bill> {
  const { data, error } = await supabase
    .from('bills')
    .update(updates)
    .eq('id', billId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update bill: ${error.message}`);
  }

  return data;
}

/**
 * Bill Line Items
 */

export async function createLineItem(
  input: CreateLineItemInput
): Promise<BillLineItem> {
  const { data, error } = await supabase
    .from('bill_line_items')
    .insert({
      bill_id: input.bill_id,
      description: input.description,
      code: input.code || null,
      amount: input.amount,
      source: input.source || 'user_added',
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create line item: ${error.message}`);
  }

  return data;
}

export async function getLineItems(billId: string): Promise<BillLineItem[]> {
  const { data, error } = await supabase
    .from('bill_line_items')
    .select('*')
    .eq('bill_id', billId)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`Failed to get line items: ${error.message}`);
  }

  return data || [];
}

export async function updateLineItem(
  itemId: string,
  updates: UpdateLineItemInput
): Promise<BillLineItem> {
  const { data, error } = await supabase
    .from('bill_line_items')
    .update(updates)
    .eq('id', itemId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update line item: ${error.message}`);
  }

  return data;
}

export async function deleteLineItem(itemId: string): Promise<void> {
  const { error } = await supabase
    .from('bill_line_items')
    .delete()
    .eq('id', itemId);

  if (error) {
    throw new Error(`Failed to delete line item: ${error.message}`);
  }
}

export async function upsertLineItems(
  billId: string,
  items: Array<{ id?: string; description: string; code?: string; amount: number }>
): Promise<BillLineItem[]> {
  // Delete all existing items for this bill
  await supabase.from('bill_line_items').delete().eq('bill_id', billId);

  // Insert new items
  const { data, error } = await supabase
    .from('bill_line_items')
    .insert(
      items.map((item) => ({
        bill_id: billId,
        description: item.description,
        code: item.code || null,
        amount: item.amount,
        source: 'user_edited' as const,
      }))
    )
    .select();

  if (error) {
    throw new Error(`Failed to upsert line items: ${error.message}`);
  }

  return data || [];
}

/**
 * Packets
 */

export async function createPacket(
  billId: string,
  pdfPath: string,
  summaryJson: any
): Promise<Packet> {
  const { data, error } = await supabase
    .from('packets')
    .insert({
      bill_id: billId,
      pdf_path: pdfPath,
      summary_json: summaryJson,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create packet: ${error.message}`);
  }

  return data;
}

export async function getPacketByBillId(billId: string): Promise<Packet | null> {
  const { data, error } = await supabase
    .from('packets')
    .select('*')
    .eq('bill_id', billId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(`Failed to get packet: ${error.message}`);
  }

  return data;
}

/**
 * Payments
 */

export async function createPayment(
  billId: string,
  stripeSessionId: string,
  amount: number
): Promise<Payment> {
  const { data, error } = await supabase
    .from('payments')
    .insert({
      bill_id: billId,
      stripe_session_id: stripeSessionId,
      amount,
      currency: 'usd',
      status: 'created',
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create payment: ${error.message}`);
  }

  return data;
}

export async function getPaymentBySessionId(
  sessionId: string
): Promise<Payment | null> {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('stripe_session_id', sessionId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(`Failed to get payment: ${error.message}`);
  }

  return data;
}

export async function updatePayment(
  paymentId: string,
  status: 'succeeded' | 'failed'
): Promise<Payment> {
  const { data, error } = await supabase
    .from('payments')
    .update({ status })
    .eq('id', paymentId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update payment: ${error.message}`);
  }

  return data;
}

/**
 * Storage helpers
 */

export async function uploadFile(
  bucket: string,
  path: string,
  file: File | Buffer
): Promise<string> {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file);

  if (error) {
    throw new Error(`Failed to upload file: ${error.message}`);
  }

  return data.path;
}

export async function getFileUrl(bucket: string, path: string): Promise<string> {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export async function downloadFile(
  bucket: string,
  path: string
): Promise<Blob> {
  const { data, error } = await supabase.storage.from(bucket).download(path);

  if (error) {
    throw new Error(`Failed to download file: ${error.message}`);
  }

  return data;
}
