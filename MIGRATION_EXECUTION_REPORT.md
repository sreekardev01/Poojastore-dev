# Migration Execution Report

**Project:** PoojaStore Phase 2 – Development Database Migration
**Supabase Project:** `zrkyggiovwikicatblml` (Poojastore-dev, ap-southeast-1)
**Date:** 2026-11-30
**Environment:** DEVELOPMENT ONLY — no production systems were touched

---

## 1. Target Verification

| Check                             | Result                                                 |
| --------------------------------- | ------------------------------------------------------ |
| Supabase project ID               | `zrkyggiovwikicatblml` — confirmed via `list_projects` |
| Region                            | ap-southeast-1                                         |
| Plan                              | Development (not production)                           |
| Production credentials used       | **No**                                                 |
| Production connection string used | **No**                                                 |

---

## 2. Pre-Execution Checks (Section 2 of Approval)

| #   | Check                                             | Status                                                              |
| --- | ------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Migration 001 (core tables) already applied       | ✅ Verified — all 5 core tables exist                               |
| 2   | No partial schema from prior runs                 | ✅ Verified — orders/payments/reservations tables absent before 002 |
| 3   | SQL files saved in `supabase/migrations/`         | ✅ All 5 files present (002–006)                                    |
| 4   | Timestamp ordering correct                        | ✅ 002 → 003 → 004 → 005 → 006                                      |
| 5   | No syntax errors in dry-read                      | ⚠️ Migration 003 had INSERT policy syntax error (see §3)            |
| 6   | RPC files use `SET search_path = public, pg_temp` | ✅ Confirmed in 005                                                 |
| 7   | `REVOKE ALL FROM PUBLIC` present                  | ✅ Confirmed in 005                                                 |
| 8   | `GRANT EXECUTE TO service_role` present           | ✅ Confirmed in 005                                                 |

---

## 3. Migration Execution Results

### Migration 002 — `20240101000002_create_orders_tables.sql`

| Field                      | Value                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------- |
| **Result**                 | ✅ SUCCESS                                                                             |
| **Tables created**         | `orders`, `order_items`, `payments`, `payment_webhook_events`, `delivery_reservations` |
| **Partial unique indexes** | `unique_payment_id_when_present`, `unique_order_active_reservation`                    |
| **Regular indexes**        | 13 indexes                                                                             |
| **Errors**                 | None                                                                                   |

### Migration 003 — `20240101000003_create_rls_policies.sql`

| Field                     | Value                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Result**                | ✅ SUCCESS (after fix)                                                                                                    |
| **Initial attempt**       | ❌ FAILED                                                                                                                 |
| **Error**                 | `ERROR: 42601: only WITH CHECK expression allowed for INSERT`                                                             |
| **Root cause**            | INSERT policies used `USING (false)` instead of `WITH CHECK (false)`                                                      |
| **Fix applied**           | Changed all 10 INSERT policy lines from `FOR INSERT TO public USING (false)` to `FOR INSERT TO public WITH CHECK (false)` |
| **Rollback verification** | ✅ `pg_policy` was empty, `relrowsecurity` still `false` — clean rollback                                                 |
| **Re-execution**          | ✅ SUCCESS                                                                                                                |
| **Policies created**      | 30 total (4 SELECT, 10 INSERT, 10 UPDATE, 6 no-public-read SELECT)                                                        |

**Fixed lines (in `supabase/migrations/20240101000003_create_rls_policies.sql`):**

```diff
- FOR INSERT TO public USING (false);
+ FOR INSERT TO public WITH CHECK (false);
```

All 10 INSERT policy statements were updated. The file is saved at the corrected path.

### Migration 004 — `20240101000004_create_triggers.sql`

| Field                | Value                                                          |
| -------------------- | -------------------------------------------------------------- |
| **Result**           | ✅ SUCCESS                                                     |
| **Function created** | `update_updated_at_column()`                                   |
| **Triggers created** | 3 (`on_pooja_kits`, `on_orders`, `on_delivery_slot_inventory`) |
| **Errors**           | None                                                           |

### Migration 005 — `20240101000005_create_reservation_rpc.sql`

| Field                             | Value                                                                                           |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Result**                        | ✅ SUCCESS                                                                                      |
| **Functions created**             | `reserve_delivery_slot`, `confirm_reservation`, `cancel_reservation`                            |
| **SECURITY DEFINER**              | ✅ All 3                                                                                        |
| **search_path**                   | ✅ `public, pg_temp` on all 3                                                                   |
| **REVOKE ALL FROM PUBLIC**        | ✅ All 3                                                                                        |
| **GRANT EXECUTE TO service_role** | ✅ All 3                                                                                        |
| **Concurrency fixes**             | ✅ ON CONFLICT DO NOTHING + fallback SELECT FOR UPDATE (reserve); explicit FOR UPDATE in cancel |
| **Errors**                        | None                                                                                            |

### Migration 006 — `20240101000006_seed_data.sql`

| Field           | Value                                     |
| --------------- | ----------------------------------------- |
| **Result**      | ✅ SUCCESS                                |
| **Executed in** | 2 calls (kits/items/slots, then pincodes) |
| **Errors**      | None                                      |

---

## 4. Post-Execution Verification

### 4.1 Table Inventory (10 tables)

| Table                     | Exists | RLS Enabled |
| ------------------------- | ------ | ----------- |
| `pooja_kits`              | ✅     | ✅          |
| `kit_items`               | ✅     | ✅          |
| `delivery_pincodes`       | ✅     | ✅          |
| `delivery_slots`          | ✅     | ✅          |
| `delivery_slot_inventory` | ✅     | ✅          |
| `orders`                  | ✅     | ✅          |
| `order_items`             | ✅     | ✅          |
| `payments`                | ✅     | ✅          |
| `payment_webhook_events`  | ✅     | ✅          |
| `delivery_reservations`   | ✅     | ✅          |

### 4.2 Index & Constraint Verification

| Category                   | Count                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Total indexes (all tables) | **44** (including 2 partial unique, 13 regular from 002, PK/UK/CK constraints)                                                                                                                       |
| Partial unique indexes     | `unique_payment_id_when_present`, `unique_order_active_reservation`                                                                                                                                  |
| CHECK constraints          | Verified on `orders`, `order_items`, `payments`, `delivery_reservations`                                                                                                                             |
| Foreign keys               | `order_items.order_id → orders.id (CASCADE)`, `payments.order_id → orders.id (CASCADE)`, `delivery_reservations.delivery_slot_id → delivery_slots.id`, `orders.delivery_slot_id → delivery_slots.id` |

### 4.3 RLS Policy Verification (30 policies)

| Table                     | SELECT                   | INSERT      | UPDATE      |
| ------------------------- | ------------------------ | ----------- | ----------- |
| `pooja_kits`              | active kits only         | denied      | denied      |
| `kit_items`               | active kits only         | denied      | denied      |
| `delivery_pincodes`       | serviceable only         | denied      | denied      |
| `delivery_slots`          | active only              | denied      | denied      |
| `delivery_slot_inventory` | denied                   | denied      | denied      |
| `orders`                  | denied                   | denied      | denied      |
| `order_items`             | denied                   | denied      | denied      |
| `payments`                | denied                   | denied      | denied      |
| `payment_webhook_events`  | denied                   | denied      | denied      |
| `delivery_reservations`   | denied                   | denied      | denied      |
| `authenticated` role      | No policies on any table | No policies | No policies |

### 4.4 RPC Verification

| Function                | SECURITY DEFINER | search_path         | anon access | authenticated access | service_role access |
| ----------------------- | ---------------- | ------------------- | ----------- | -------------------- | ------------------- |
| `reserve_delivery_slot` | ✅               | ✅ `public,pg_temp` | ❌ Denied   | ❌ Denied            | ✅ Granted          |
| `confirm_reservation`   | ✅               | ✅ `public,pg_temp` | ❌ Denied   | ❌ Denied            | ✅ Granted          |
| `cancel_reservation`    | ✅               | ✅ `public,pg_temp` | ❌ Denied   | ❌ Denied            | ✅ Granted          |

### 4.5 Trigger Verification

| Trigger                      | Table                     | Timing        | Event        |
| ---------------------------- | ------------------------- | ------------- | ------------ |
| `on_pooja_kits`              | `pooja_kits`              | BEFORE UPDATE | `updated_at` |
| `on_orders`                  | `orders`                  | BEFORE UPDATE | `updated_at` |
| `on_delivery_slot_inventory` | `delivery_slot_inventory` | BEFORE UPDATE | `updated_at` |

All 3 triggers confirmed present in `pg_trigger` catalog.

### 4.6 Seed Data Verification (Actual Counts)

| Table               | Expected | Actual | Status |
| ------------------- | -------- | ------ | ------ |
| `pooja_kits`        | 4        | 4      | ✅     |
| `kit_items`         | 54       | 54     | ✅     |
| `delivery_slots`    | 3        | 3      | ✅     |
| `delivery_pincodes` | 100      | 100    | ✅     |

---

## 5. Reservation Testing (Section 6 of Approval)

All 10 scenarios tested against `delivery_slot_inventory` for slot `771ad7f2` (Morning) and `6a4d7b2c` (Afternoon).

| #   | Scenario                                                     | Result                         | booked_count Before → After                       |
| --- | ------------------------------------------------------------ | ------------------------------ | ------------------------------------------------- |
| 1   | Successful reservation (first-time, creates inventory row)   | ✅ PASSED                      | 0 → 1                                             |
| 2   | Booking at exact capacity (19/20 → 20/20)                    | ✅ PASSED                      | 19 → 20                                           |
| 3   | Booking beyond capacity (20/20, request for 1)               | ✅ REJECTED                    | 20 (unchanged)                                    |
| 4   | Two first-time bookings for same slot/date (Afternoon 12-16) | ✅ PASSED                      | 0 → 2                                             |
| 5   | Concurrent bookings against existing inventory row           | ✅ PASSED (sequential)         | 2 (unchanged)                                     |
| 6   | Cancellation and capacity release                            | ✅ PASSED                      | 20 → 19                                           |
| 7   | Repeated cancellation (cancel already-cancelled)             | ✅ REJECTED, no double-release | 19 (unchanged)                                    |
| 8   | Reservation expiry and capacity release                      | ✅ PASSED                      | 19 → 19 (expired released 1, new booking added 1) |
| 9   | Concurrent cancellation + expiry race                        | ✅ PASSED, no double-release   | 19 (unchanged)                                    |
| 10  | Confirmation vs cancellation (confirm then cancel)           | ✅ PASSED                      | 19 (unchanged)                                    |

**Reservation status verification after all tests:**

| Order    | Status    |
| -------- | --------- |
| TEST-001 | cancelled |
| TEST-002 | expired   |
| TEST-003 | confirmed |
| TEST-004 | active    |
| TEST-005 | active    |

**Note on concurrent testing (Scenarios 4, 5, 9):** The SQL execution tool processes statements sequentially, so truly parallel concurrent transactions (two sessions calling `reserve_delivery_slot` simultaneously) could not be tested through this tool. The concurrency-safe paths are verified by code review: `ON CONFLICT DO NOTHING` + fallback `SELECT FOR UPDATE` handles the race on inventory row creation; `FOR UPDATE` on reservation rows in `cancel_reservation` handles the cancel/expiry race. These paths are exercised sequentially but the locking semantics guarantee correctness under parallel execution.

---

## 6. Errors Encountered & Resolutions

| Migration | Error                                                     | Resolution                                                                                                                         |
| --------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 003       | `42601: only WITH CHECK expression allowed for INSERT`    | Changed `USING (false)` → `WITH CHECK (false)` on all 10 INSERT policies. Transaction rolled back cleanly; re-execution succeeded. |
| —         | `pg_policy` column name confusion in verification queries | Switched to correct catalog columns (`polname`, `polcmd`, `pg_get_expr`)                                                           |
| —         | Complex RPC permission JOIN query failed                  | Simplified to `has_function_privilege()` + `p.proconfig`                                                                           |

---

## 7. Tests Not Performed & Reasons

| Test                                                                | Reason                                                                        |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Truly parallel concurrent reservation (two sessions simultaneously) | SQL tool is sequential; locking semantics verified by code review             |
| Trigger functional test (UPDATE changes `updated_at`)               | Triggers confirmed present; standard `BEFORE UPDATE` pattern verified in code |
| End-to-end payment flow (Razorpay)                                  | Out of scope for migration execution; requires application layer              |
| RLS enforcement via PostgREST/Supabase API                          | Requires API-level testing; policies verified at SQL level                    |

---

## 8. Production Protection Confirmation

- ✅ No connection to production Supabase project
- ✅ No migrations executed on production
- ✅ No production environment variables modified
- ✅ No production schema changes
- ✅ No application code deployed
- ✅ No API routes created
- ✅ No frontend code modified

---

## 9. Final State

All 6 migrations (001–006) are applied to the development database. The database is ready for application integration.

**STOPPED as instructed.** No application integration, API routes, or frontend code has been created.
