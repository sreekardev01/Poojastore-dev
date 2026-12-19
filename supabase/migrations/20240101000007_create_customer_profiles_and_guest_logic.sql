-- Migration: Create customer profiles table, guest tracking, and notification queue
-- Created: 2026-12-19
-- Description: Auth integration for customer profiles and guest order tracking

-- Create customer_profiles table
CREATE TABLE IF NOT EXISTS public.customer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'te', 'hi')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create notification_queue table for reliable notifications
CREATE TABLE IF NOT EXISTS public.notification_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('order_confirmed', 'order_shipped', 'order_delivered')),
  channel TEXT NOT NULL CHECK (channel IN ('email', 'sms')),
  recipient TEXT NOT NULL,
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'sent', 'failed')),
  retry_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  sent_at TIMESTAMPTZ
);

-- Add order_session_token and guest fields to orders table
ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS order_session_token TEXT UNIQUE,
  ADD COLUMN IF NOT EXISTS guest_email TEXT,
  ADD COLUMN IF NOT EXISTS guest_phone TEXT,
  ADD COLUMN IF NOT EXISTS order_number TEXT UNIQUE;

-- Create sequences for readable order numbers
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_customer_profiles_auth_user_id ON public.customer_profiles(auth_user_id);
CREATE INDEX IF NOT EXISTS idx_customer_profiles_email ON public.customer_profiles(email);
CREATE INDEX IF NOT EXISTS idx_orders_session_token ON public.orders(order_session_token);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_notification_queue_status ON public.notification_queue(status);

-- Function to auto-create customer profile on new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.customer_profiles (auth_user_id, name, email, phone, language)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'name'::TEXT, NEW.email, NEW.raw_user_meta_data->>'phone'::TEXT, NEW.raw_user_meta_data->>'language'::TEXT);
  RETURN NEW;
EXCEPTION WHEN unique_violation THEN
  -- Profile already exists, skip
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create customer profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policy: Only authenticated users can read their own profile
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile"
  ON public.customer_profiles
  FOR SELECT
  USING (auth.uid() = auth_user_id);

CREATE POLICY "Users can update own profile"
  ON public.customer_profiles
  FOR UPDATE
  USING (auth.uid() = auth_user_id);

-- Grant access to auth users for profile trigger
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.customer_profiles TO authenticated;