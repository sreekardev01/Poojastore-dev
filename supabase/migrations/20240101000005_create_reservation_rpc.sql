-- Migration: Create delivery reservation management RPC
-- Created: 2024-11-29
-- Description: Atomic inventory reservation with concurrency handling

-- Create the reservation RPC function
-- This function atomically:
-- 1. Releases expired reservations for the slot/date and restores capacity
-- 2. Locks the inventory row
-- 3. Checks available capacity
-- 4. Creates a reservation
-- 5. Updates booked_count
CREATE OR REPLACE FUNCTION public.reserve_delivery_slot(
  p_order_id UUID,
  p_delivery_slot_id UUID,
  p_delivery_date DATE,
  p_reservation_minutes INTEGER DEFAULT 30,
  p_reserved_count INTEGER DEFAULT 1
)
RETURNS TABLE (
  success BOOLEAN,
  reservation_id UUID,
  message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_inventory_id UUID;
  v_available_capacity INTEGER;
  v_reservation_id UUID;
  v_expires_at TIMESTAMPTZ;
BEGIN
  -- Input validation
  IF p_reservation_minutes < 5 OR p_reservation_minutes > 120 THEN
    RETURN QUERY SELECT FALSE::BOOLEAN, NULL::UUID, 'Reservation duration must be 5-120 minutes';
    RETURN;
  END IF;

  IF p_reserved_count < 1 THEN
    RETURN QUERY SELECT FALSE::BOOLEAN, NULL::UUID, 'Reserved count must be at least 1';
    RETURN;
  END IF;

  -- Calculate expiry time
  v_expires_at := NOW() + (p_reservation_minutes * INTERVAL '1 minute');

  -- Step 1: Atomically release expired reservations and restore capacity
  -- Use a CTE to select expired reservations with their slot/date, then update both tables
  WITH expired_reservations AS (
    SELECT dr.id, dr.reserved_count, dr.delivery_slot_id, dr.delivery_date
    FROM delivery_reservations dr
    WHERE dr.delivery_slot_id = p_delivery_slot_id
      AND dr.delivery_date = p_delivery_date
      AND dr.status = 'active'
      AND dr.expires_at < NOW()
      AND dr.order_id != p_order_id
    FOR UPDATE OF dr
  ),
  released AS (
    UPDATE delivery_slot_inventory dsi
    SET booked_count = GREATEST(0, dsi.booked_count - er.reserved_count)
    FROM expired_reservations er
    WHERE dsi.delivery_slot_id = er.delivery_slot_id
      AND dsi.delivery_date = er.delivery_date
    RETURNING dsi.id
  )
  UPDATE delivery_reservations dr
  SET status = 'expired'
  FROM expired_reservations er
  WHERE dr.id = er.id;

  -- Step 2: Get or create inventory row with lock (concurrency-safe)
  SELECT id
  INTO v_inventory_id
  FROM delivery_slot_inventory
  WHERE delivery_slot_id = p_delivery_slot_id AND delivery_date = p_delivery_date
  FOR UPDATE;

  IF NOT FOUND THEN
    -- Create new inventory row if doesn't exist
    -- Use ON CONFLICT to handle race where another transaction creates the row
    INSERT INTO delivery_slot_inventory (delivery_slot_id, delivery_date, capacity, booked_count)
    VALUES (p_delivery_slot_id, p_delivery_date, 20, 0)
    ON CONFLICT (delivery_slot_id, delivery_date) DO NOTHING
    RETURNING id INTO v_inventory_id;

    -- If another transaction created the row, select it with lock
    IF v_inventory_id IS NULL THEN
      SELECT id
      INTO v_inventory_id
      FROM delivery_slot_inventory
      WHERE delivery_slot_id = p_delivery_slot_id AND delivery_date = p_delivery_date
      FOR UPDATE;
    END IF;
  END IF;

  -- Step 3: Get current capacity and check availability
  SELECT capacity - booked_count
  INTO v_available_capacity
  FROM delivery_slot_inventory
  WHERE id = v_inventory_id;

  IF v_available_capacity < p_reserved_count THEN
    RETURN QUERY SELECT FALSE::BOOLEAN, NULL::UUID, 'Insufficient capacity available';
    RETURN;
  END IF;

  -- Step 4: Check if order already has an active reservation
  IF EXISTS (
    SELECT 1 FROM delivery_reservations
    WHERE order_id = p_order_id AND status = 'active'
  ) THEN
    RETURN QUERY SELECT FALSE::BOOLEAN, NULL::UUID, 'Order already has active reservation';
    RETURN;
  END IF;

  -- Step 5: Create reservation
  INSERT INTO delivery_reservations (
    order_id,
    delivery_slot_id,
    delivery_date,
    reserved_count,
    reservation_type,
    expires_at,
    status
  )
  VALUES (
    p_order_id,
    p_delivery_slot_id,
    p_delivery_date,
    p_reserved_count,
    'full',
    v_expires_at,
    'active'
  )
  RETURNING id INTO v_reservation_id;

  -- Step 6: Update booked count
  UPDATE delivery_slot_inventory
  SET booked_count = booked_count + p_reserved_count
  WHERE id = v_inventory_id;

  RETURN QUERY SELECT TRUE::BOOLEAN, v_reservation_id, 'Reservation successful';
END;
$$;

-- Create function for confirming a reservation (when payment succeeds)
CREATE OR REPLACE FUNCTION public.confirm_reservation(
  p_reservation_id UUID
)
RETURNS TABLE (
  success BOOLEAN,
  message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  UPDATE delivery_reservations
  SET status = 'confirmed'
  WHERE id = p_reservation_id
    AND status = 'active';

  IF FOUND THEN
    RETURN QUERY SELECT TRUE::BOOLEAN, 'Reservation confirmed';
  ELSE
    RETURN QUERY SELECT FALSE::BOOLEAN, 'Reservation not found or already processed';
  END IF;
END;
$$;

-- Create function for cancelling a reservation (on payment failure)
CREATE OR REPLACE FUNCTION public.cancel_reservation(
  p_reservation_id UUID
)
RETURNS TABLE (
  success BOOLEAN,
  message TEXT,
  released_capacity INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_booked_before INTEGER;
  v_slot_id UUID;
  v_date DATE;
BEGIN
  -- Lock the reservation row to prevent concurrent cancellation/expiry race
  SELECT reserved_count, delivery_slot_id, delivery_date
  INTO v_booked_before, v_slot_id, v_date
  FROM delivery_reservations
  WHERE id = p_reservation_id
    AND status IN ('active', 'pending')
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN QUERY SELECT FALSE::BOOLEAN, 'Reservation not found or already processed', 0;
    RETURN;
  END IF;

  UPDATE delivery_reservations
  SET status = 'cancelled'
  WHERE id = p_reservation_id
    AND status IN ('active', 'pending');

  IF FOUND THEN
    -- Release capacity by decrementing booked_count with row lock
    UPDATE delivery_slot_inventory
    SET booked_count = GREATEST(0, booked_count - v_booked_before)
    WHERE delivery_slot_id = v_slot_id
      AND delivery_date = v_date;

    RETURN QUERY SELECT TRUE::BOOLEAN, 'Reservation cancelled', v_booked_before;
  ELSE
    RETURN QUERY SELECT FALSE::BOOLEAN, 'Reservation already processed', 0;
  END IF;
END;
$$;

-- Revoke all default permissions (PUBLIC, anon, authenticated)
REVOKE ALL ON FUNCTION public.reserve_delivery_slot(UUID, UUID, DATE, INTEGER, INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.confirm_reservation(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.cancel_reservation(UUID) FROM PUBLIC;

-- Grant execute ONLY to service_role (server-side API routes)
GRANT EXECUTE ON FUNCTION public.reserve_delivery_slot(UUID, UUID, DATE, INTEGER, INTEGER) TO service_role;
GRANT EXECUTE ON FUNCTION public.confirm_reservation(UUID) TO service_role;
GRANT EXECUTE ON FUNCTION public.cancel_reservation(UUID) TO service_role;