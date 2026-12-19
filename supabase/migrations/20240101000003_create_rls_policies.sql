-- Migration: Create Row Level Security (RLS) policies
-- Created: 2024-11-29
-- Description: Secure data access - public read for catalog, no public write

-- Enable RLS on all tables
ALTER TABLE pooja_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE kit_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_pincodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_slot_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_reservations ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- CORE TABLES: Public read access
-- ============================================================

-- pooja_kits: Public can read active kits only
CREATE POLICY "active kits readable by public" ON pooja_kits
  FOR SELECT TO public USING (is_active = true);

-- kit_items: Public can read items for active kits only
CREATE POLICY "kit items readable by public" ON kit_items
  FOR SELECT TO public USING (
    EXISTS (
      SELECT 1 FROM pooja_kits k
      WHERE k.id = kit_items.kit_id AND k.is_active = true
    )
  );

-- delivery_pincodes: Public can read serviceable delivery info
CREATE POLICY "serviceable pincodes readable by public" ON delivery_pincodes
  FOR SELECT TO public USING (is_serviceable = true);

-- delivery_slots: Public can read active delivery slots
CREATE POLICY "active slots readable by public" ON delivery_slots
  FOR SELECT TO public USING (is_active = true);

-- delivery_slot_inventory: No public access (managed server-side)
CREATE POLICY "no direct read for slot inventory" ON delivery_slot_inventory
  FOR SELECT TO public USING (false);

-- ============================================================
-- ORDERS & PAYMENTS: NO PUBLIC ACCESS
-- ============================================================

-- orders: No public read access (customers access via server-side API)
CREATE POLICY "no direct read for orders" ON orders FOR SELECT TO public USING (false);

-- order_items: No public read access
CREATE POLICY "no direct read for order items" ON order_items FOR SELECT TO public USING (false);

-- payments: No public read access
CREATE POLICY "no direct read for payments" ON payments FOR SELECT TO public USING (false);

-- payment_webhook_events: No public read access
CREATE POLICY "no direct read for webhook events" ON payment_webhook_events FOR SELECT TO public USING (false);

-- delivery_reservations: No public read access
CREATE POLICY "no direct read for reservations" ON delivery_reservations FOR SELECT TO public USING (false);

-- ============================================================
-- NO PUBLIC INSERT - All writes via server-side API routes (service_role)
-- ============================================================

-- All tables: No public INSERT allowed
CREATE POLICY "no direct insert for pooja_kits" ON pooja_kits FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for kit_items" ON kit_items FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for delivery_pincodes" ON delivery_pincodes FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for delivery_slots" ON delivery_slots FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for slot inventory" ON delivery_slot_inventory FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for orders" ON orders FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for order items" ON order_items FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for payments" ON payments FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for webhook events" ON payment_webhook_events FOR INSERT TO public WITH CHECK (false);
CREATE POLICY "no direct insert for reservations" ON delivery_reservations FOR INSERT TO public WITH CHECK (false);

-- ============================================================
-- NO PUBLIC UPDATE
-- ============================================================

CREATE POLICY "no direct update for pooja_kits" ON pooja_kits FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for kit_items" ON kit_items FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for delivery_pincodes" ON delivery_pincodes FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for delivery_slots" ON delivery_slots FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for slot inventory" ON delivery_slot_inventory FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for orders" ON orders FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for order items" ON order_items FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for payments" ON payments FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for webhook events" ON payment_webhook_events FOR UPDATE TO public USING (false);
CREATE POLICY "no direct update for reservations" ON delivery_reservations FOR UPDATE TO public USING (false);

-- ============================================================
-- NO AUTHENTICATED ACCESS - All writes via service_role only
-- Server-side API routes use service_role which bypasses RLS entirely
-- ============================================================
-- No policies for authenticated role - all mutations happen server-side