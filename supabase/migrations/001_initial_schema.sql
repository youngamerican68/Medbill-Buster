-- MedBill Buster Database Schema
-- This migration creates all tables needed for the MVP

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (if not using Supabase Auth, otherwise this is handled by Supabase)
-- Supabase Auth creates auth.users automatically, so we may just reference it
-- This is a custom users table for additional profile data if needed
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Bills table - core entity for each uploaded bill
CREATE TABLE public.bills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  file_path TEXT NOT NULL, -- Path in Supabase storage
  status TEXT NOT NULL DEFAULT 'uploaded'
    CHECK (status IN ('uploaded', 'parsed', 'reviewed', 'analyzed', 'payment_pending', 'paid', 'packet_generated')),

  -- Analysis results (populated after analysis)
  total_billed NUMERIC(10, 2),
  estimated_fair_min NUMERIC(10, 2),
  estimated_fair_max NUMERIC(10, 2),
  estimated_overcharge NUMERIC(10, 2),

  -- Parsed metadata
  provider_name TEXT,
  service_date DATE,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;

-- Bill line items - individual charges from the bill
CREATE TABLE public.bill_line_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bill_id UUID NOT NULL REFERENCES public.bills(id) ON DELETE CASCADE,

  -- Line item details
  description TEXT NOT NULL,
  code TEXT, -- CPT/HCPCS/etc code (nullable)
  amount NUMERIC(10, 2) NOT NULL,

  -- Source tracking
  source TEXT NOT NULL DEFAULT 'extracted'
    CHECK (source IN ('extracted', 'user_added', 'user_edited')),

  -- Analysis results (populated after analysis)
  medicare_allowed_amount NUMERIC(10, 2),
  overcharge_ratio NUMERIC(5, 2), -- e.g., 4.5 means 4.5x Medicare rate
  is_flagged BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.bill_line_items ENABLE ROW LEVEL SECURITY;

-- Create index for faster bill line item lookups
CREATE INDEX idx_bill_line_items_bill_id ON public.bill_line_items(bill_id);

-- Packets table - generated PDF negotiation packets
CREATE TABLE public.packets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bill_id UUID NOT NULL REFERENCES public.bills(id) ON DELETE CASCADE,
  pdf_path TEXT NOT NULL, -- Path in Supabase storage
  summary_json JSONB, -- Structured summary for HTML rendering
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.packets ENABLE ROW LEVEL SECURITY;

-- Create index for faster packet lookups
CREATE INDEX idx_packets_bill_id ON public.packets(bill_id);

-- Payments table - Stripe payment tracking
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bill_id UUID NOT NULL REFERENCES public.bills(id) ON DELETE CASCADE,
  stripe_session_id TEXT UNIQUE NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  currency TEXT DEFAULT 'usd',
  status TEXT NOT NULL DEFAULT 'created'
    CHECK (status IN ('created', 'succeeded', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Create index for faster payment lookups
CREATE INDEX idx_payments_bill_id ON public.payments(bill_id);
CREATE INDEX idx_payments_stripe_session_id ON public.payments(stripe_session_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to auto-update updated_at
CREATE TRIGGER update_bills_updated_at
  BEFORE UPDATE ON public.bills
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Basic RLS policies (permissive for MVP - tighten in production)
-- Allow users to read their own bills
CREATE POLICY "Users can view their own bills"
  ON public.bills FOR SELECT
  USING (auth.uid()::uuid = user_id OR user_id IS NULL);

-- Allow users to insert bills
CREATE POLICY "Users can insert bills"
  ON public.bills FOR INSERT
  WITH CHECK (true); -- For MVP, allowing guest uploads

-- Allow users to update their own bills
CREATE POLICY "Users can update their own bills"
  ON public.bills FOR UPDATE
  USING (auth.uid()::uuid = user_id OR user_id IS NULL);

-- Similar policies for bill_line_items
CREATE POLICY "Users can view line items for their bills"
  ON public.bill_line_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = bill_line_items.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );

CREATE POLICY "Users can insert line items for their bills"
  ON public.bill_line_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = bill_line_items.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );

CREATE POLICY "Users can update line items for their bills"
  ON public.bill_line_items FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = bill_line_items.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );

CREATE POLICY "Users can delete line items for their bills"
  ON public.bill_line_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = bill_line_items.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );

-- Packets policies
CREATE POLICY "Users can view packets for their bills"
  ON public.packets FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = packets.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );

-- Payments policies
CREATE POLICY "Users can view payments for their bills"
  ON public.payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bills
      WHERE bills.id = payments.bill_id
      AND (bills.user_id = auth.uid()::uuid OR bills.user_id IS NULL)
    )
  );
