-- Migration: Create orders and payments tables
-- Created: 2024-11-29
-- Description: Order management, payments, and delivery reservations

-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  delivery_address_line1 TEXT NOT NULL,
  delivery_address_line2 TEXT,
  delivery_landmark TEXT,
  delivery_area TEXT NOT NULL,
  delivery_city TEXT NOT NULL DEFAULT 'Hyderabad',
  delivery_state TEXT NOT NULL DEFAULT 'Telangana',
  delivery_pincode TEXT NOT NULL,
  delivery_latitude DECIMAL(10, 8),
  delivery_longitude DECIMAL(11, 8),
  delivery_date DATE NOT NULL,
  delivery_slot_id UUID REFERENCES delivery_slots(id),
  subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise > 0),
  delivery_fee_paise INTEGER NOT NULL DEFAULT 0 CHECK (delivery_fee_paise >= 0),
  total_paise INTEGER NOT NULL CHECK (total_paise > 0),
  razorpay_order_id TEXT UNIQUE,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  order_status TEXT NOT NULL DEFAULT 'pending' CHECK (order_status IN ('pending', 'confirmed', 'preparing', 'dispatched', 'delivered', 'cancelled')),
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'te', 'hi')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT total_equals_subtotal_plus_delivery CHECK (total_paise = subtotal_paise + delivery_fee_paise)
);

-- Create order_items table with inline historical snapshots
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  kit_id UUID,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  price_paise_per_item INTEGER NOT NULL CHECK (price_paise_per_item > 0),
  name_en TEXT NOT NULL,
  name_te TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  items_snapshot JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create payments table (multiple payment attempts per order)
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  razorpay_payment_id TEXT,
  razorpay_order_id TEXT,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  status TEXT NOT NULL CHECK (status IN ('created', 'authorized', 'paid', 'refunded', 'failed')),
  payment_method TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  verified_at TIMESTAMPTZ,
  webhook_event_id TEXT
);

-- Create UNIQUE INDEX for payment_id where not null (PostgreSQL partial index syntax)
CREATE UNIQUE INDEX unique_payment_id_when_present ON payments(razorpay_payment_id) WHERE razorpay_payment_id IS NOT NULL;

-- Create payment_webhook_events table for idempotent webhook processing
CREATE TABLE payment_webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  razorpay_event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  payload JSONB NOT NULL,
  processing_status TEXT NOT NULL DEFAULT 'pending' CHECK (processing_status IN ('pending', 'processed', 'failed')),
  received_at TIMESTAMPTZ DEFAULT NOW(),
  processed_at TIMESTAMPTZ
);

-- Create delivery_reservations table for atomic inventory management
CREATE TABLE delivery_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL,
  delivery_slot_id UUID REFERENCES delivery_slots(id),
  delivery_date DATE NOT NULL,
  reserved_count INTEGER NOT NULL DEFAULT 1 CHECK (reserved_count > 0),
  reservation_type TEXT NOT NULL CHECK (reservation_type IN ('full', 'partial')),
  expires_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'confirmed', 'cancelled', 'expired')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create partial unique index for active reservations (one per order)
CREATE UNIQUE INDEX unique_order_active_reservation ON delivery_reservations(order_id) WHERE status = 'active';

-- Create indexes
CREATE INDEX idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX idx_orders_delivery_date ON orders(delivery_date);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_payment_id ON payments(razorpay_payment_id) WHERE razorpay_payment_id IS NOT NULL;
CREATE INDEX idx_webhook_event_id ON payment_webhook_events(razorpay_event_id);
CREATE INDEX idx_webhook_status ON payment_webhook_events(processing_status);
CREATE INDEX idx_reservation_slot_date ON delivery_reservations(delivery_slot_id, delivery_date);
CREATE INDEX idx_reservation_expires_at ON delivery_reservations(expires_at);
CREATE INDEX idx_reservation_status ON delivery_reservations(status);