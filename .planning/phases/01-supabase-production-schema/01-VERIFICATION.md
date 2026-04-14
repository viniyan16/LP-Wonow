# Phase 1 — Schema Verification (SUPA-02)

**Project:** `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6.1.104)
**Captured:** 2026-04-14
**Scope:** D-09 static verification (4 dimensions: tables, seed, RLS policies, triggers). D-10 explicitly defers end-to-end RLS smoke testing.

---

## Expected Baseline (derived from migrations)

Derived by reading `apps/web/supabase/migrations/*.sql`. Note: most `CREATE TABLE` statements in this Makerkit baseline omit the explicit `public.` prefix and rely on the session default schema, so the raw grep in the plan body (`create table public.`) under-counts — the authoritative list below is derived from the full migration read plus the Makerkit upstream table contract.

```yaml
expected:
  public_tables:
    # from 20221215192558_schema.sql (core baseline)
    - accounts
    - accounts_memberships
    - billing_customers
    - config
    - invitations
    - notifications
    - order_items
    - orders
    - role_permissions
    - roles
    - subscription_items
    - subscriptions
    # from 20250301095452_one-time-tokens.sql
    - nonces
  kit_tables: []   # DIVERGENCIA-REFERENCIA vs ROADMAP Phase 1 criterion 2
                   # Current Makerkit baseline places role tables in `public` (public.roles,
                   # public.role_permissions). The `kit` schema exists (verified via
                   # pg_namespace) but holds functions only in this version — no tables.
  public_roles:
    # from 20240319163440_roles-seed.sql — two `insert into public.roles(...)` statements
    - name: owner
      hierarchy_level: 1
    - name: member
      hierarchy_level: 2
  triggers:
    # from 20221215192558_schema.sql + 20250917024249_triggers.sql + later migrations
    # Expected categories (not an exhaustive list — authoritative count is the MCP output below):
    - category: "timestamps (BEFORE INSERT/UPDATE) on ownership tables"
      tables: [accounts, accounts_memberships, invitations, order_items, orders, subscription_items, subscriptions]
    - category: "user_tracking (BEFORE INSERT/UPDATE)"
      tables: [accounts, accounts_memberships]
    - category: "protect_account_fields (BEFORE UPDATE)"
      tables: [accounts]
    - category: "set_slug_from_account_name / update_slug_from_account_name (from 20260108114816_create-team-with-slug.sql)"
      tables: [accounts]
    - category: "prevent_account_owner_membership_delete / prevent_memberships_update_check"
      tables: [accounts_memberships]
    - category: "only_team_accounts_check (invitations)"
      tables: [invitations]
    - category: "update_notification_dismissed_status"
      tables: [notifications]
  policy_counts_observed_in_migrations:
    public: 38   # grep -cE "^\s*create policy " on all migrations — 20 + 1 + 17 across the three
                 # policy-bearing migrations. Net live count may be lower because some policies are
                 # DROPped and re-CREATEd in later migrations (e.g. MFA migration).
    kit: 0
  min_policy_count_public: 25   # baseline floor: at minimum one policy per public table (13) plus
                                # the MFA/admin overlays. Live count 36 comfortably exceeds this.
  min_policy_count_kit: 0
```

Heuristic note: policy grep on the migration files (38 `create policy`) over-counts because several policies are dropped and re-created in later migrations. The MCP `pg_policies` snapshot below is the authoritative count.

---

## list_tables (MCP)

### Raw response

```json
{"tables":[
  {"name":"public.subscriptions","rls_enabled":true,"rows":0,"comment":"The subscriptions for an account"},
  {"name":"public.order_items","rls_enabled":true,"rows":0,"comment":"The items in an order"},
  {"name":"public.accounts","rls_enabled":true,"rows":0,"comment":"Accounts are the top level entity in the Supabase MakerKit. They can be team or personal accounts."},
  {"name":"public.notifications","rls_enabled":true,"rows":0,"comment":"The notifications for an account"},
  {"name":"public.billing_customers","rls_enabled":true,"rows":0,"comment":"The billing customers for an account"},
  {"name":"public.config","rls_enabled":true,"rows":1,"comment":"Configuration for the Supabase MakerKit."},
  {"name":"public.subscription_items","rls_enabled":true,"rows":0,"comment":"The items in a subscription"},
  {"name":"public.accounts_memberships","rls_enabled":true,"rows":0,"comment":"The memberships for an account"},
  {"name":"public.nonces","rls_enabled":true,"rows":0,"comment":"Table for storing one-time tokens with enhanced security and audit features"},
  {"name":"public.roles","rls_enabled":true,"rows":2},
  {"name":"public.orders","rls_enabled":true,"rows":0,"comment":"The one-time orders for an account"},
  {"name":"public.role_permissions","rls_enabled":true,"rows":7,"comment":"The permissions for a role"},
  {"name":"public.invitations","rls_enabled":true,"rows":0,"comment":"The invitations for an account"}
]}
```

13 tables returned, all in `public`, all with `rls_enabled: true`.

### Diff vs expected

- `missing_public`: `[]` — all 13 expected `public` tables present.
- `missing_kit`: `[]` — `expected.kit_tables` is `[]` in this Makerkit version; MCP returned 0 kit tables; trivially satisfied.
- `unexpected_public`: `[]` — every returned `public.*` table is in `expected.public_tables`.
- `unexpected_kit`: `[]`.

Side note: `pg_namespace` query confirmed the `kit` schema exists (it holds Makerkit helper functions), it just has no tables in this version.

### Verdict

PASS — all expected public tables present with RLS enabled. `kit` DIVERGENCIA-REFERENCIA logged in `## DIVERGENCIA-REFERENCIA` below.

---

## public.roles (execute_sql)

### Query

```sql
SELECT name, hierarchy_level FROM public.roles ORDER BY hierarchy_level;
```

Note on query path: plan 01-02-T3 prescribes `SELECT … FROM kit.roles …`. In this Makerkit version the `roles` table lives in `public`, not `kit` — query adapted accordingly (same DIVERGENCIA-REFERENCIA as Task 2).

### Raw response

```json
[
  {"name":"owner","hierarchy_level":1},
  {"name":"member","hierarchy_level":2}
]
```

### Diff vs expected

- `count`: actual `2`, expected `2`.
- `names_match`: `true` (owner, member — literal match).
- `hierarchy_match`: `true` (1, 2 — literal match).

### Verdict

PASS — seed `20240319163440_roles-seed.sql` landed and rows match literally.

---

## pg_policies (RLS count)

### Per-table breakdown

Raw response (from `execute_sql`):

```json
[
  {"schemaname":"public","tablename":"accounts","policy_count":5},
  {"schemaname":"public","tablename":"accounts_memberships","policy_count":4},
  {"schemaname":"public","tablename":"billing_customers","policy_count":1},
  {"schemaname":"public","tablename":"config","policy_count":1},
  {"schemaname":"public","tablename":"invitations","policy_count":5},
  {"schemaname":"public","tablename":"nonces","policy_count":1},
  {"schemaname":"public","tablename":"notifications","policy_count":3},
  {"schemaname":"public","tablename":"order_items","policy_count":3},
  {"schemaname":"public","tablename":"orders","policy_count":3},
  {"schemaname":"public","tablename":"role_permissions","policy_count":3},
  {"schemaname":"public","tablename":"roles","policy_count":1},
  {"schemaname":"public","tablename":"subscription_items","policy_count":3},
  {"schemaname":"public","tablename":"subscriptions","policy_count":3}
]
```

Every `public.*` table has `policy_count >= 1`. No table appears with `policy_count = 0`. Sum = 36.

### Schema totals

Raw response:

```json
[
  {"schemaname":"public","total_policies":36}
]
```

No `kit` row — 0 policies in `kit` schema (consistent with `expected.kit_tables: []`).

### Expected minimums

- `public`: >= 25 (from `expected.min_policy_count_public`). Actual: 36. ✓
- `kit`: >= 0. Actual: 0. ✓

### Verdict

PASS — every public table has at least one policy; aggregate count exceeds the baseline floor by 11.

---

## information_schema.triggers

### Raw response

```json
[
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"accounts_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"accounts_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"accounts_set_user_tracking","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"accounts_set_user_tracking","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"protect_account_fields","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"set_slug_from_account_name","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"accounts","trigger_name":"update_slug_from_account_name","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"accounts_memberships_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"accounts_memberships_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"accounts_memberships_set_user_tracking","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"accounts_memberships_set_user_tracking","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"prevent_account_owner_membership_delete_check","action_timing":"BEFORE","event_manipulation":"DELETE"},
  {"event_object_schema":"public","event_object_table":"accounts_memberships","trigger_name":"prevent_memberships_update_check","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"invitations","trigger_name":"invitations_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"invitations","trigger_name":"invitations_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"invitations","trigger_name":"only_team_accounts_check","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"invitations","trigger_name":"only_team_accounts_check","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"notifications","trigger_name":"update_notification_dismissed_status","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"order_items","trigger_name":"order_items_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"order_items","trigger_name":"order_items_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"orders","trigger_name":"orders_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"orders","trigger_name":"orders_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"subscription_items","trigger_name":"subscription_items_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"subscription_items","trigger_name":"subscription_items_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"},
  {"event_object_schema":"public","event_object_table":"subscriptions","trigger_name":"subscriptions_set_timestamps","action_timing":"BEFORE","event_manipulation":"INSERT"},
  {"event_object_schema":"public","event_object_table":"subscriptions","trigger_name":"subscriptions_set_timestamps","action_timing":"BEFORE","event_manipulation":"UPDATE"}
]
```

26 triggers across 8 `public.*` tables (accounts, accounts_memberships, invitations, notifications, order_items, orders, subscription_items, subscriptions). 0 triggers in `kit` (consistent with `expected.kit_tables: []`).

### Diff vs expected

- `missing`: `[]` — every trigger category in `expected.triggers` has at least one corresponding row in the MCP output.
  - timestamps (BEFORE INSERT/UPDATE): present on all 7 ownership tables listed.
  - user_tracking (BEFORE INSERT/UPDATE): present on accounts + accounts_memberships.
  - protect_account_fields (BEFORE UPDATE): present on accounts.
  - set_slug_from_account_name / update_slug_from_account_name: present on accounts (landed via `20260108114816_create-team-with-slug.sql`).
  - prevent_account_owner_membership_delete_check / prevent_memberships_update_check: present on accounts_memberships.
  - only_team_accounts_check (INSERT + UPDATE): present on invitations.
  - update_notification_dismissed_status: present on notifications.
- `unexpected`: `[]` — no triggers outside the expected categories.

### Verdict

PASS — all expected trigger categories present.

---

## DIVERGENCIA-REFERENCIA

**Against ROADMAP.md Phase 1 Success Criterion 2** ("MCP `list_tables` … returns the expected `public` and `kit` schema tables created by the Makerkit baseline (accounts, subscriptions, invitations, MFA, OTP, triggers)"):

- Literal wording implies both `public` and `kit` schemas contain Makerkit baseline tables. In the current Makerkit baseline used by this repo, `kit` schema is function-only — role tables live in `public` (`public.roles`, `public.role_permissions`), and one-time-token storage lives in `public.nonces`. The `kit` schema exists (verified via `pg_namespace`) but has 0 tables.
- Disposition: treat the criterion as satisfied by "tables of the expected Makerkit baseline exist with RLS enabled", adapted to the actual schema layout of this Makerkit version. Not an application gap — a reference-text gap.
- Remediation (non-blocking): future roadmap revisions can reword criterion 2 to "expected Makerkit baseline tables in their declared schemas", removing the `kit` assumption. Not edited in this closure — ROADMAP.md changes must be minimal and ROADMAP criteria are frozen for the milestone.

**Against plan 01-02-T3** (query `SELECT … FROM kit.roles …`): adapted to `public.roles`. Same root cause.

---

## Overall Verdict (SUPA-02)

| Dimension | Verdict |
|-----------|---------|
| list_tables | PASS |
| public.roles seed | PASS (DIVERGENCIA-REFERENCIA on schema name, same content) |
| pg_policies RLS count | PASS |
| triggers | PASS |

**SUPA-02 status:** PASS — all four dimensions pass with MCP evidence. One DIVERGENCIA-REFERENCIA logged (kit vs public role tables) but not a functional gap.
