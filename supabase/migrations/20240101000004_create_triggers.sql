-- Migration: Create triggers for automatic updated_at updates
-- Created: 2024-11-29
-- Description: Ensure updated_at columns are automatically maintained

-- Create trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for tables with updated_at column
CREATE TRIGGER update_pooja_kits_updated_at
    BEFORE UPDATE ON pooja_kits
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_delivery_slot_inventory_updated_at
    BEFORE UPDATE ON delivery_slot_inventory
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();