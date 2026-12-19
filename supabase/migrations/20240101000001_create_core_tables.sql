-- Migration: Create core tables (pooja_kits, kit_items, delivery_pincodes, delivery_slots)
-- Created: 2024-11-29
-- Description: Core reference data for product catalog and delivery

-- Create pooja_kits table
CREATE TABLE pooja_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_te TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_te TEXT NOT NULL,
  description_hi TEXT NOT NULL,
  occasion_en TEXT NOT NULL,
  occasion_te TEXT NOT NULL,
  occasion_hi TEXT NOT NULL,
  price_paise INTEGER NOT NULL CHECK (price_paise > 0),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create kit_items table
CREATE TABLE kit_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kit_id UUID REFERENCES pooja_kits(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_te TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_en TEXT NOT NULL,
  unit_te TEXT NOT NULL,
  unit_hi TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create delivery_pincodes table
CREATE TABLE delivery_pincodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pincode TEXT UNIQUE NOT NULL CHECK (pincode ~ '^\d{6}$'),
  area_name_en TEXT NOT NULL,
  area_name_te TEXT NOT NULL,
  area_name_hi TEXT NOT NULL,
  delivery_fee_paise INTEGER NOT NULL DEFAULT 0 CHECK (delivery_fee_paise >= 0),
  is_serviceable BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create delivery_slots table
CREATE TABLE delivery_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_name_en TEXT NOT NULL,
  slot_name_te TEXT NOT NULL,
  slot_name_hi TEXT NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  cutoff_time TIME NOT NULL DEFAULT '14:00:00',
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  CONSTRAINT valid_time_range CHECK (start_time < end_time)
);

-- Create UNIQUE constraint on slot_name_en for idempotent seeding
CREATE UNIQUE INDEX uq_delivery_slots_name_en ON delivery_slots(slot_name_en);

-- Create delivery_slot_inventory table
CREATE TABLE delivery_slot_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  delivery_slot_id UUID REFERENCES delivery_slots(id) ON DELETE CASCADE,
  delivery_date DATE NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 20 CHECK (capacity > 0),
  booked_count INTEGER NOT NULL DEFAULT 0 CHECK (booked_count >= 0 AND booked_count <= capacity),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_slot_date UNIQUE (delivery_slot_id, delivery_date)
);

-- Create indexes
CREATE INDEX idx_pooja_kits_active ON pooja_kits(is_active) WHERE is_active = true;
CREATE INDEX idx_pooja_kits_slug ON pooja_kits(slug);
CREATE INDEX idx_kit_items_kit_id ON kit_items(kit_id);
CREATE INDEX idx_delivery_pincodes_pincode ON delivery_pincodes(pincode);
CREATE INDEX idx_delivery_slots_active ON delivery_slots(is_active) WHERE is_active = true;
CREATE INDEX idx_slot_inventory_slot_date ON delivery_slot_inventory(delivery_slot_id, delivery_date);
CREATE INDEX idx_slot_inventory_date ON delivery_slot_inventory(delivery_date);