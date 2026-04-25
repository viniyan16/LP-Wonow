# Architecture Patterns: B2B Procurement & Compliance Systems

**Domain:** Brazilian B2B supplier and procurement platform organized as a catalog of 5 Products + 3 Add-Ons + Platform with orthogonal NOW/NEXT/LATER priority tags
**Researched:** 2026-04-06
**Overall confidence:** HIGH (based on deep research docs: 170+ sources, competitive analysis, and established architecture document v5)

---

## Executive Summary

B2B procurement platforms still follow a layered architecture in the software-systems sense (service tiers, data flows, bounded contexts), but Wonow's product catalog is flat (5 Products + 3 Add-Ons + Platform) and the implementation target is governed by priority tags. The **NOW-tagged slice (Milestone v2.0, promoted 2026-04-17)** is the supplier-first wedge extended downstream to close the minimal S2P loop: Suppliers & Risk product (MODULE 1, 2, 3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Intake-to-Procure partial slice (MODULE 5 — INTK-01/02/03/04/06) + Procure-to-Pay partial slice (MODULE 8 — AP-01/02) + Platform foundations. The architecture still prioritizes supplier records, compliance checks, homologation review, document validity tracking, and monitoring as the foundation; v2.0 then layers on a minimal buyer-side intake + approval + NF-e match surface on top of that foundation.

**Key validation:** the compliance engine remains a foundational dependency. v2.0 attaches it to both supplier qualification (original framing) and the intake-approval gate (INTK-04 embeds the compliance check in the approval flow). Source-to-Pay (MODULE 6), full MODULE 7, INTK-05 (budget control), and AP-03/04/05 (tax, payment approval, PIX/Boleto) remain committed in the catalog with LATER tag; they are simply not the NOW scope.

**Key additions over existing architecture doc:** this document adds formal state machines, detailed TOTVS Protheus integration patterns, and a priority-driven build sequence aligned to the current NOW-tagged v2.0 slice.

> **Scope update (2026-04-20):** the NOW framing above was updated to reflect v2.0's downstream extension (MODULE 5 partial + MODULE 8 partial). Canonical detail in `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md`. If this file and canonical planning disagree, canonical wins.

**Precedence note (2026-04-12):** Sections 1-10 preserve the original architecture-v5 reasoning and patterns. For current-build execution topology, background infrastructure, and HITL runtime mechanics, Section 11 is authoritative and supersedes any earlier `Temporal/BullMQ/AWS` references in this document.

---

## 1. Recommended Architecture

### High-Level Component Map

```
                    PRESENTATION LAYER
    +--------------------------------------------------+
    |  Next.js App Router (Makerkit)                    |
    |  +-- Dashboard (supplier queue, alerts, reviews)  |
    |  +-- Supplier Detail (history, docs, findings)    |
    |  +-- Batch Scan (CSV upload, progress)            |
    |  +-- Homologation Workspace                       |
    |  +-- HITL Review Queue (Temporal signals)         |
    |  +-- Risk Report Viewer (PDF/HTML)                |
    |  +-- Admin (tenant rules, thresholds)             |
    +-------------------------+------------------------+
                              |
                     API LAYER (Next.js API Routes)
    +-------------------------+------------------------+
    |  CRUD Operations (Drizzle + RLS)                  |
    |  +-- /api/suppliers      (CRUD + search)          |
    |  +-- /api/compliance     (trigger checks)         |
    |  +-- /api/reports        (generate/list)          |
    |  +-- /api/decisions      (HITL approve/reject)    |
    |  +-- /api/admin          (rules config)           |
    +-------+--------------------------+---------------+
            |                          |
    WORKFLOW LAYER                JOB LAYER
    +-------+-------------+   +---+-------------------+
    | Temporal Cloud       |   | BullMQ (Upstash)      |
    | (durable, critical)  |   | (fire-and-forget)     |
    | +-- Batch Scan       |   | +-- Email alerts       |
    | +-- Single Check     |   | +-- Webhook dispatch   |
    | +-- HITL Review      |   | +-- PDF generation     |
    | +-- Scheduled        |   | +-- Report queue       |
    | |   Re-check         |   +-----------------------+
    | +-- [V2] Approval    |
    |      Workflow         |
    +-------+--------------+
            |
    DECISION LAYER
    +-------+---------------------------------------------+
    |  Compliance Rules Engine (TypeScript library)        |
    |  +-- Level 1: Deterministic Rules (60-70%)          |
    |  |   +-- REJECT rules (short-circuit)               |
    |  |   +-- FLAG rules (accumulate + score)            |
    |  +-- Level 2: Similarity/Embeddings (20%) [later]   |
    |  |   +-- pgvector nearest-neighbor                  |
    |  +-- Level 3: LLM via Mastra (10-20%) [later]       |
    |      +-- Mistral primary, Claude fallback           |
    +-------+---------------------------------------------+
            |
    DATA ACQUISITION LAYER
    +-------+---------------------------------------------+
    |  External Data Sources (each a Temporal Activity)    |
    |  +-- BigDataCorp API (CNPJ, KYC, lawsuits)          |
    |  +-- CEIS/CNEP Scraper (sanctions)                  |
    |  +-- Receita Federal (cadastral status)             |
    |  +-- TST (labor court)                              |
    |  +-- SERPRO (official audit trail)                   |
    |  +-- OFAC/SDN (international sanctions)             |
    |  +-- [V3] SEFAZ (NF-e XML validation)               |
    +-------+---------------------------------------------+
            |
    PERSISTENCE LAYER
    +-------+---------------------------------------------+
    |  +-- PostgreSQL (Supabase)                          |
    |  |   +-- Business data (RLS per tenant)             |
    |  |   +-- pgvector (embeddings, later)               |
    |  |   +-- Audit log (INSERT-only, 7yr, partitioned)  |
    |  |   +-- AI traces (Mastra observability)           |
    |  +-- Redis (Upstash)                                |
    |      +-- Cache (TTL per data source)                |
    |      +-- BullMQ queues                              |
    |      +-- Rate limiting per tenant                   |
    +----------------------------------------------------- +
```

### Component Boundaries

| Component | Responsibility | Communicates With | Boundary Type |
|-----------|---------------|-------------------|---------------|
| **Next.js Frontend** | UI rendering, user interaction, client-side validation | API Routes (HTTP) | Process boundary (Vercel) |
| **API Routes** | Auth, authorization (RLS), CRUD, workflow triggers | Temporal (gRPC start), BullMQ (Redis enqueue), Supabase (SQL) | Same deploy unit (Vercel serverless) |
| **Temporal Cloud** | Durable workflow orchestration, retry, fan-out, HITL signals | Activities (worker process), Supabase (SQL via activities) | Network boundary (Temporal Cloud SaaS) |
| **Temporal Workers** | Execute activities: data fetching, rules engine, DB writes | External APIs (HTTP), Supabase (SQL), Redis (cache) | Process boundary (AWS ECS) |
| **BullMQ Workers** | Non-critical async jobs: emails, webhooks, PDF generation | Redis (queue), Supabase (read data), email/webhook APIs | Process boundary (AWS ECS or Lambda) |
| **Compliance Rules Engine** | Deterministic rule evaluation, risk scoring | Called by Temporal activities (in-process, same runtime) | Library boundary (npm package) |
| **Mastra AI Service** | LLM routing, similarity search, RAG (later layer) | LLM APIs (HTTP), pgvector (SQL) | Library or co-located service boundary |
| **Data Providers** | External compliance data (BigDataCorp, CEIS, Receita, etc.) | Called by Temporal activities (HTTP with cache-aside) | Network boundary (external APIs) |
| **Supabase PostgreSQL** | Persistence, RLS, audit trail, vector search | All backend components (SQL over network) | Network boundary (Supabase Cloud) |
| **Upstash Redis** | Caching, queues, rate limiting | API Routes, Workers (Redis protocol) | Network boundary (Upstash Cloud) |

### Key Boundary Decision: Rules Engine as Library, Not Service

The Compliance Rules Engine is a TypeScript library (npm package) imported by Temporal workers, NOT a separate microservice.

**Rationale:**
1. **Latency:** Rules execute in microseconds. A network hop adds 1-5ms for zero benefit.
2. **Team size:** Two-person team cannot operate a separate service.
3. **Versioning:** Git-versioned TypeScript functions with hash-based audit trail. Deploys with the worker.
4. **Testability:** Pure functions with Zod schemas are trivially unit-testable without service mocking.

The engine becomes a service only if: (a) non-TypeScript consumers need it, or (b) evaluation volume requires independent scaling. Neither applies at seed stage.

---

## 2. Data Flow Patterns

### 2.1 Batch Supplier Compliance Scan (Core MVP Flow)

This is the most important data flow. It powers the Risk Report pipeline that drives sales.

```
User uploads CSV
    |
    v
API Route: POST /api/compliance/batch
    | Validates CSV, extracts CNPJs
    | Creates compliance_check records (status: PENDING)
    | Writes audit_log entry (batch_scan_initiated)
    | Returns { batchId, workflowId } immediately
    |
    v
Temporal: startWorkflow("batchSupplierScan", { cnpjs, account_id, batchId })
    |
    v
Parent Workflow: batchSupplierScan
    | For each CNPJ (fan-out):
    |   startChildWorkflow("checkSupplierCompliance", { cnpj, account_id })
    |       |
    |       v
    |   Child Workflow: checkSupplierCompliance
    |       |
    |       +-- Activity: fetchBigDataCorp(cnpj)
    |       |   Check Redis cache first (TTL: 12h)
    |       |   If miss: HTTP to BigDataCorp API
    |       |   Write to Redis cache on success
    |       |
    |       +-- Activity: fetchCEIS(cnpj)        [Cache TTL: 6h]
    |       +-- Activity: fetchCNEP(cnpj)        [Cache TTL: 6h]
    |       +-- Activity: fetchReceita(cnpj)     [Cache TTL: 12h]
    |       +-- Activity: fetchTST(cnpj)         [Cache TTL: 4h]
    |       +-- Activity: fetchOFAC(cnpj)        [Cache TTL: 24h]
    |       |
    |       v
    |   Activity: evaluateCompliance(aggregatedData, tenantRules)
    |       |
    |       +-- Level 1: Rules Engine
    |       |   +-- REJECT rules (short-circuit on first match)
    |       |   +-- FLAG rules (all execute, accumulate findings)
    |       |   +-- Score calculation
    |       |
    |       +-- Level 2: Similarity (if not REJECTED, later)
    |       |   pgvector: compare to historical decisions
    |       |
    |       +-- Level 3: LLM (if ambiguous, later)
    |           Mastra router: Mistral primary / Claude fallback
    |       |
    |       v
    |   ComplianceDecision { decision, confidence, risk_score, findings }
    |       |
    |       +-- If confidence >= 0.7 and decision != REJECTED: AUTO-DECIDE
    |       |   Write: supplier, findings, decision, audit_log to Supabase
    |       |
    |       +-- If confidence < 0.7 or decision == REJECTED: HITL
    |           Temporal Signal: awaitHumanReview (timeout: 48h)
    |           Dashboard shows item in review queue
    |           Reviewer decides via API -> API sends Signal to Temporal
    |           Workflow resumes, writes decision
    |
    v
Parent Workflow: all children complete (allSettled)
    | Aggregate portfolio results
    | Calculate portfolio risk distribution
    |
    v
BullMQ Job: generateRiskReport({ batchId, account_id })
    | Fetch aggregated data from Supabase
    | Render PDF/HTML (@react-pdf/renderer or Puppeteer)
    | Upload to Supabase Storage
    | Update risk_reports table (status: READY, pdf_url)
    |
    v
BullMQ Job: sendNotification({ type: "report_ready", account_id, userId })
    | Email to requesting user
    Done
```

**Why this flow structure matters:**
- Each child workflow retries independently. If BigDataCorp is slow for one CNPJ, others proceed.
- Cache prevents redundant API calls across suppliers in the same batch.
- Temporal handles fan-out natively (no custom queue management).
- HITL does not block the entire batch -- only the specific supplier awaits human review.
- Report generation is BullMQ (non-critical) because the compliance data is already persisted.

### 2.2 Single Supplier Compliance Check

Same as the child workflow in batch mode, but triggered directly. Sources:
- Manual check from supplier detail page
- Webhook from ERP (V2+: TOTVS supplier creation event)
- Scheduled re-check (Temporal cron workflow)

### 2.3 Scheduled Re-Check (Proactive Monitoring)

```
Temporal Cron Workflow: every 24h at 02:00 BRT
    |
    v
Activity: getSuppliersDueForRecheck(account_id)
    | Query: suppliers WHERE last_check_at < NOW() - recheck_interval
    | recheck_interval based on risk_score:
    |   LOW    (0-30):  every 30 days
    |   MEDIUM (31-60): every 14 days
    |   HIGH   (61-80): every 7 days
    |   CRITICAL (81-100): every 3 days
    |
    v
For each supplier due:
    startChildWorkflow("checkSupplierCompliance")
        Same flow as Section 2.1
        If risk_score changed significantly (delta > 15):
            BullMQ: alert email to admin + compliance reviewer
```

### 2.4 Cache-Aside Data Acquisition Pattern

Every external data source call follows this pattern:

```typescript
// Pseudocode for each Temporal Activity
async function fetchDataSource(cnpj: string): Promise<SourceData> {
  const cacheKey = `${source}:${cnpj}`;
  const cached = await redis.get(cacheKey);

  if (cached) {
    return { ...JSON.parse(cached), cached: true };
  }

  const data = await sourceApi.fetch(cnpj);
  await redis.setex(cacheKey, TTL_BY_SOURCE[source], JSON.stringify(data));

  return { ...data, cached: false };
}
```

**TTL values per source:**

| Source | TTL | Rationale |
|--------|-----|-----------|
| CNPJ Status | 24h | Rarely changes |
| BigDataCorp company | 12h | Moderate change frequency |
| Receita Federal | 12h | Can change with fiscal action |
| CEIS/CNEP | 6h | Can update daily |
| CND (certidao negativa) | 2h | Can change with fiscal execution |
| OFAC/SDN | 24h | Weekly updates |
| DataJud/TST | 4h | New decisions throughout day |

**Proactive invalidation rule:** Transactions above R$500K force a cache refresh on CND for the supplier. This is a business rule encoded in the compliance check workflow.

### 2.5 Data Flow for LATER-Tagged Intake-to-Procure Product: Purchase Request + Approval

```
Employee submits purchase request (intake form)
    |
    v
API Route: POST /api/requests
    | Validate form (Zod), create purchase_request (status: DRAFT -> SUBMITTED)
    | audit_log entry
    |
    v
Temporal: startWorkflow("purchaseApproval", { requestId, account_id })
    |
    +-- Activity: checkSupplierCompliance(supplierId)
    |   Runs cached compliance check (same engine)
    |   If REJECTED: auto-reject request, notify requester, end
    |
    +-- Activity: determineApprovalChain(request, orgRules)
    |   Based on: amount, category, cost_center, department, is_new_supplier
    |   Returns: ordered list of approvers with conditions
    |
    +-- For each approval level:
    |   |
    |   +-- Temporal Signal: awaitApproval(approverId, level)
    |   |   Notification to approver (email + in-app via BullMQ)
    |   |   Approver reviews in dashboard
    |   |   Actions: Approve / Reject / Request Changes / Delegate
    |   |   Timeout: configurable (e.g., 48h) -> escalate to manager
    |   |
    |   +-- If rejected at any level: notify requester, end
    |   +-- If changes requested: signal back to requester, wait for resubmit
    |
    v
All levels approved
    |
    +-- [V2+] Activity: createPurchaseOrder(request)
    |   Generate PO number, write to DB
    |   [V2+] Sync to ERP via ERPAdapter
    |
    +-- BullMQ: notifyParties({ type: "request_approved" })
    Done
```

---

## 3. State Machines

### 3.1 Supplier Lifecycle State Machine

```
                    +----------+
     CSV Import --> | PENDING  | <-- Manual Create
     ERP Sync ---> |          | <-- API Import
                    +----+-----+
                         |
              First compliance check triggered
                         |
                    +----v-----+
                    | CHECKING |
                    +----+-----+
                         |
              +----------+----------+
              |          |          |
         APPROVED   REVIEW_REQ   REJECTED
              |          |          |
         +----v----+ +--v---+ +---v----+
         | ACTIVE  | |REVIEW| |BLOCKED |
         +----+----+ +--+---+ +---+----+
              |         |         |
              |    Human decides  |
              |    +----+----+    |
              |    |         |    |
              |  Approve   Reject |
              |    |         |    |
              <----+         +--->
              |                   |
         Re-check           Re-check
         finds issues       clears issues
              |                   |
              +------> <---------+
              |  ACTIVE <-> BLOCKED  |
              |  (based on re-checks)|
              |                      |
         Manual archive         Manual archive
              |                      |
         +----v------+         +----v------+
         | ARCHIVED  |         | ARCHIVED  |
         +-----------+         +-----------+
         (soft delete, data preserved for compliance)
```

**Transition table:**

| From | To | Trigger | Validation | Side Effects |
|------|----|---------|------------|-------------|
| PENDING | CHECKING | Compliance check initiated | Must have valid CNPJ | Create compliance_check record |
| CHECKING | ACTIVE | Decision = APPROVED | Check must be COMPLETED | Update risk_score, last_check_at, audit_log |
| CHECKING | REVIEW | Decision = REVIEW_REQUIRED or REJECTED | confidence < 0.7 or REJECT decision | HITL queue entry, notification email |
| CHECKING | BLOCKED | Decision confirmed as REJECTED by human policy | Reviewer or policy finalizes block | audit_log, alert to admin |
| REVIEW | ACTIVE | Human approves | Must be authorized reviewer | audit_log (decided_by: human, decided_by_user) |
| REVIEW | BLOCKED | Human rejects | Must be authorized reviewer | audit_log (decided_by: human, decided_by_user) |
| ACTIVE | CHECKING | Re-check triggered | last_check_at exceeds schedule | New compliance_check record |
| ACTIVE | BLOCKED | Re-check finds critical issue | REJECT rule triggered on re-check | Alert email, audit_log |
| BLOCKED | CHECKING | Re-check or manual override | Admin action or schedule | New compliance_check record |
| BLOCKED | ACTIVE | Re-check clears all issues | No REJECT rules, acceptable score | audit_log, notification |
| Any (except ARCHIVED) | ARCHIVED | Admin archives supplier | Must be admin role | Soft delete, data preserved for 7yr |

**Implementation pattern:**

```typescript
const ALLOWED_TRANSITIONS: Record<SupplierStatus, SupplierStatus[]> = {
  PENDING:  ['CHECKING'],
  CHECKING: ['ACTIVE', 'REVIEW', 'BLOCKED'],
  ACTIVE:   ['CHECKING', 'BLOCKED', 'ARCHIVED'],
  REVIEW:   ['ACTIVE', 'BLOCKED'],
  BLOCKED:  ['CHECKING', 'ACTIVE', 'ARCHIVED'],
  ARCHIVED: [], // Terminal state (no transitions out)
};

function validateTransition(from: SupplierStatus, to: SupplierStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}
```

### 3.2 Compliance Check Lifecycle State Machine

```
    +----------+
    | PENDING  |  Created when check is requested
    +----+-----+
         |
    Temporal workflow starts
         |
    +----v-----+
    | RUNNING  |  Data sources being queried
    +----+-----+
         |
         +-- All sources responded, Rules Engine decides
         |   |
         |   +-- confidence >= 0.7
         |   |   +------------+
         |   +-->| COMPLETED  |  Auto-decided by engine or LLM
         |       +------------+
         |
         +-- confidence < 0.7 or REJECTED -> HITL needed
         |   +------------------+
         |   | AWAITING_REVIEW  |  Temporal Signal waiting
         |   +--------+---------+
         |            |
         |       Human reviews (approve or reject)
         |            |
         |       +----v-------+
         |       | COMPLETED  |  Decided by human
         |       +------------+
         |
         +-- Timeout (48h, no human response)
         |   +-----------+
         +-->| ESCALATED |  Higher authority notified
             +-----+-----+
                   |
              Higher authority reviews
                   |
              +----v-------+
              | COMPLETED  |
              +------------+

    Error paths:
    +----------+
    | FAILED   |  External API failure after Temporal retries exhausted
    +----------+  (admin can manually re-trigger)

    +-----------+
    | CANCELLED |  Admin cancels pending check
    +-----------+
```

**Transition table:**

| From | To | Trigger | Side Effects |
|------|----|---------|-------------|
| PENDING | RUNNING | Temporal workflow starts executing | Workflow ID stored |
| RUNNING | COMPLETED | All sources responded and decision is safe to auto-finalize | Decision + findings + audit_log written |
| RUNNING | AWAITING_REVIEW | Decision confidence < 0.7 or decision = REJECTED | HITL queue entry, reviewer notification |
| RUNNING | FAILED | Temporal retry policy exhausted | Error details logged, admin alert |
| AWAITING_REVIEW | COMPLETED | Human reviewer decides | Decision with decided_by: human, audit_log |
| AWAITING_REVIEW | ESCALATED | 48h timeout with no action | Higher authority notification |
| ESCALATED | COMPLETED | Higher authority decides | Decision with decided_by: human, audit_log |
| PENDING | CANCELLED | Admin cancels before execution starts | audit_log |

**Key design decisions:**
- COMPLETED is terminal. A re-check creates a new compliance_check record, not an update to the old one.
- `triggered_by` enum: `manual | batch | schedule | webhook | erp_sync` records how the check was initiated.
- `decided_by` enum on ComplianceDecision: `engine | llm | human` records who made the final call.

### 3.3 Purchase Request Lifecycle State Machine (MVP Slim / V2 Expansion)

```
    +-------+
    | DRAFT |  User creating the request
    +---+---+
        |
   User submits
        |
    +---v------+
    |SUBMITTED |  Enters workflow
    +---+------+
        |
   Compliance pre-check on supplier
        |
        +-- Supplier BLOCKED or REJECT
        |   +----------+
        +-->| REJECTED |  Compliance block (auto)
        |   +----------+
        |
        +-- Supplier OK -> approval chain starts
        |
    +---v------------+
    | IN_APPROVAL    |  Moving through approval levels
    +---+------------+
        |
        +-- Approver approves
        |   +-- More levels? -> stays IN_APPROVAL (next level)
        |   +-- All levels done?
        |       +----------+
        |       | APPROVED |
        |       +----+-----+
        |            | [V2+: deeper procurement execution begins here]
        |            |
        |       +----v---------+
        |       | PO_CREATED   |
        |       +----+---------+
        |            | [V3: receiving + matching]
        |       +----v---------+
        |       | RECEIVED     |  Goods/services confirmed
        |       +----+---------+
        |            |
        |       +----v---------+
        |       | MATCHED      |  NF-e matched to PO + receipt
        |       +----+---------+
        |            |
        |       +----v---------+
        |       | PAID         |  Payment executed (terminal)
        |       +--------------+
        |
        +-- Approver rejects
        |   +----------+
        +-->| REJECTED |
            +----------+
        |
        +-- Approver requests changes
        |   +--------------------+
        +-->| CHANGES_REQUESTED  | -> Back to requester
            +---------+----------+
                      |
                 User revises and re-submits
                      +-- -> SUBMITTED (re-enters approval)
        |
        +-- Approval timeout
            +-----------+
            | ESCALATED | -> Higher authority
            +-----------+
```

**Approval chain configuration pattern (stored in DB, not code):**

```typescript
interface ApprovalRule {
  id: string;
  account_id: string;
  priority: number;        // Evaluation order
  condition: {
    amount_gte?: number;      // R$ threshold
    amount_lt?: number;
    category?: string[];       // e.g., ["IT", "Marketing", "MRO"]
    cost_center?: string[];
    department?: string[];
    is_new_supplier?: boolean; // First purchase from this supplier
  };
  levels: Array<{
    role: string;              // "department_head" | "cfo" | "ceo"
    user_id?: string;          // Specific user override
    timeout_hours: number;     // Before escalation
    can_delegate: boolean;
  }>;
}
```

This is the pattern Zip uses (no-code drag-and-drop approval chain builder) and Pivot (configurable workflow engine). The key is making it configurable per tenant without deploy -- rules in `tenant_approval_rules` DB table, read at workflow start.

### 3.4 Risk Report Lifecycle State Machine

```
    +------------+
    | PROCESSING |  Batch scan running, checks in progress
    +-----+------+
          |
     All checks complete, PDF generating
          |
     +----v--+
     | READY |  PDF available, URL in DB (terminal)
     +-------+

     +--------+
     | FAILED |  Generation error (retryable via BullMQ retry)
     +--------+
```

Simple three-state machine. Risk reports are immutable once READY -- a new scan creates a new report.

---

## 4. Patterns to Follow

### Pattern 1: Activity-Level Granularity in Temporal

**What:** Each external API call is its own Temporal Activity. Do not bundle multiple API calls into one Activity.

**When:** Always, for all compliance workflows.

**Why:** Temporal retries at the Activity level. If BigDataCorp succeeds but CEIS fails, only CEIS retries. Bundling means retrying everything on any failure.

```typescript
// GOOD: One activity per data source
async function checkSupplierCompliance(cnpj: string): Promise<ComplianceDecision> {
  const bigdata = await activities.fetchBigDataCorp(cnpj);
  const ceis = await activities.checkCEIS(cnpj);
  const cnep = await activities.checkCNEP(cnpj);
  const receita = await activities.checkReceitaFederal(cnpj);
  const tst = await activities.checkTST(cnpj);

  const findings = aggregateFindings([bigdata, ceis, cnep, receita, tst]);
  const decision = await activities.applyRulesEngine(findings);

  if (decision.confidence < 0.7 || decision.decision === 'REJECTED') {
    const humanDecision = await workflow.condition(
      () => reviewSignalReceived,
      '48h'
    );
  }

  await activities.persistDecision(decision);
  return decision;
}

// BAD: Bundled activities -- if any API fails, entire thing retries
async function checkAll(cnpj: string) {
  const bigdata = await fetchBigDataCorp(cnpj);
  const ceis = await checkCEIS(cnpj);
  // A failure here retries BigDataCorp too
}
```

### Pattern 2: Cache-Aside with TTL per Data Source

**What:** Check Redis cache before calling external APIs. Write to cache after successful call. Different TTLs per source.

**When:** Every external data source call in a Temporal Activity.

**Why:** BigDataCorp charges R$0.02-0.13 per query. A batch scan of 500 suppliers hits 6 data sources each = 3,000 API calls. Cache reduces this to only cache misses. On a second scan within TTL, cost is near zero.

```typescript
const CACHE_TTL: Record<DataSource, number> = {
  'cnpj_status': 24 * 3600,
  'bigdatacorp': 12 * 3600,
  'receita':     12 * 3600,
  'ceis':         6 * 3600,
  'cnep':         6 * 3600,
  'cnd':          2 * 3600,
  'ofac':        24 * 3600,
  'datajud':      4 * 3600,
};
```

### Pattern 3: REJECT Short-Circuit, FLAG Accumulate

**What:** Rule evaluation splits into two phases. REJECT rules execute first and short-circuit on first match. FLAG rules all execute and accumulate findings for weighted risk scoring.

**When:** Every compliance decision evaluation.

**Why:** Mirrors how human compliance analysts work. CEIS-sanctioned = immediate no-go. Expired CND + pending labor cases = nuanced risk score.

```typescript
function evaluateCompliance(data: SupplierProfile, rules: TenantRules): ComplianceDecision {
  // Phase 1: REJECT rules (short-circuit)
  for (const rule of REJECT_RULES) {
    const result = rule.evaluate(data, rules);
    if (result.triggered) {
      return {
        decision: 'REJECTED',
        confidence: 1.0,
        risk_score: 100,
        findings: [result.finding],
        reasoning: `Auto-rejected: ${result.finding.detail}`,
      };
    }
  }

  // Phase 2: FLAG rules (accumulate all)
  const findings: Finding[] = [];
  for (const rule of FLAG_RULES) {
    const result = rule.evaluate(data, rules);
    if (result.triggered) findings.push(result.finding);
  }

  // Phase 3: Scoring
  const risk_score = calculateWeightedScore(findings);
  const decision = risk_score <= 60 ? 'APPROVED' : 'REVIEW_REQUIRED';
  const confidence = findings.length === 0 ? 1.0 : calculateConfidence(findings);

  return { decision, confidence, risk_score, findings, reasoning: generateReasoning(findings) };
}
```

### Pattern 4: INSERT-Only Audit Log with Monthly Partitioning

**What:** `audit_log` table allows only INSERTs. No UPDATE, no DELETE. Partitioned by month.

**When:** Every compliance decision, every state change, every human action.

**Why:** Seven-year retention (Lei 12.846). Auditors need complete, unmodified history.

```sql
CREATE TABLE audit_log (
  id UUID DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  action TEXT NOT NULL,
  actor_id UUID,
  actor_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  ip_address INET,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (created_at);

-- Revoke destructive operations from application role
REVOKE UPDATE, DELETE ON audit_log FROM authenticated;
```

### Pattern 5: ERP Adapter Interface

**What:** Abstract all ERP integrations behind a common TypeScript interface. TOTVS is the first implementation.

**When:** Define the interface before implementing any ERP-specific adapter.

**Why:** SAP B1 integration is a later ERP expansion. Sankhya, Senior, Omie may follow. A common interface prevents rewriting sync logic for each ERP.

```typescript
interface ERPAdapter {
  readonly name: string;

  // Initial read operations for supplier sync
  fetchSuppliers(account_id: string, since?: Date): Promise<WonowSupplier[]>;

  // Later write operations for deeper procurement flows
  pushComplianceStatus(supplierId: string, status: ComplianceStatus): Promise<void>;
  createPurchaseOrder?(request: ApprovedRequest): Promise<string>;

  // Event operations when the ERP supports them
  onSupplierChange?(callback: (event: SupplierChangeEvent) => void): void;
}

class TOTVSProtheusAdapter implements ERPAdapter {
  readonly name = 'totvs-protheus';
  // Maps A2_CGC -> cnpj, A2_NOME -> razao_social, etc.
}

class SAPBusinessOneAdapter implements ERPAdapter {
  readonly name = 'sap-b1';
  // Later expansion via Service Layer REST API
}
```

### Pattern 6: Temporal Signal for Human-in-the-Loop

**What:** When a compliance decision has low confidence or a purchase request needs approval, the Temporal workflow pauses via Signal, waiting for human action.

**When:** Compliance decisions with low confidence or REJECT outcomes, plus later purchase request approvals.

**Why:** Temporal Signals survive worker restarts, have built-in timeout, and integrate naturally with durable execution. The alternative (polling a DB flag) is fragile and loses correlation.

---

## 5. Anti-Patterns to Avoid

### Anti-Pattern 1: Fat API Routes

**What:** Putting business logic in Next.js API route handlers.

**Why bad:** API routes should be thin orchestrators. Business logic in routes is untestable, unreusable, and couples HTTP to domain logic.

**Instead:** API routes validate input (Zod), check auth, then delegate to service functions or start Temporal workflows. Rules Engine, compliance logic, and data integrations live in separate modules.

### Anti-Pattern 2: Temporal for Everything

**What:** Using Temporal for emails, webhooks, PDF generation.

**Why bad:** Temporal Cloud bills per action. Email sending does not need durable execution or workflow state. Using Temporal for fire-and-forget jobs wastes money.

**Instead:** Temporal for compliance workflows (durable, auditable). BullMQ for everything else.

### Anti-Pattern 3: Shared Zod Schemas Without Boundary Separation

**What:** Using the same Zod schema for API input, database insertion, and external API response.

**Why bad:** External APIs change independently. DB schema evolves. Coupling them means a BigDataCorp API change breaks DB insertion.

**Instead:** Separate schemas per boundary: `BigDataCorpResponse` (external), `SupplierProfile` (internal domain), `SupplierRow` (database). Map between them explicitly.

### Anti-Pattern 4: Skipping RLS Testing

**What:** Assuming RLS policies work without explicit cross-tenant tests.

**Why bad:** A single missing RLS policy means Tenant A sees Tenant B's data. For a compliance product handling sensitive risk data, this is LGPD liability (up to R$50M per violation).

**Instead:** Integration tests that explicitly verify cross-tenant isolation for every table, every operation. Test with two tenants minimum.

### Anti-Pattern 5: Storing Rule Logic in the Database

**What:** Putting compliance rule code in DB so it can be edited via admin UI at MVP.

**Why bad:** Rules have legal consequences. A rule that fails to REJECT a sanctioned supplier creates liability. Database-stored logic bypasses git, CI/CD, code review, and testing.

**Instead:** Rules are TypeScript functions in git. Thresholds (configurable parameters) live in DB (`tenant_rule_configs`). V2 can introduce a DSL for non-engineer rule authoring, but MVP rules are code.

### Anti-Pattern 6: Synchronous Compliance Checks in API Routes

**What:** Calling BigDataCorp, CEIS, etc. from a Next.js API Route and waiting for responses.

**Why bad:** External APIs take 2-30 seconds. Vercel has 60s execution limit. Multiple sequential calls are fragile. No retry, no progress tracking, no partial result persistence.

**Instead:** API Route starts a Temporal workflow, returns workflow ID immediately. Frontend polls status or subscribes to Supabase Realtime on the compliance_check record.

---

## 6. How Procurement Platforms Handle Key Features

### 6.1 Approval Chains (Zip, Pivot, Coupa Pattern)

All mature procurement platforms use a **configurable, multi-level approval engine**:

1. **Rule-based routing:** Chain determined by request attributes (amount, category, department, supplier risk).
2. **Sequential levels:** Level 1 must approve before Level 2 sees the request. Some support parallel at same level.
3. **Delegation:** Approvers can delegate to substitutes (vacation, workload).
4. **Escalation on timeout:** No action within N hours escalates to manager.
5. **Conditional branches:** New supplier requires legal review; existing supplier skips it.

**Wonow V2 approach:** Use Temporal workflows. Each approval level is a Signal wait with timeout. Configuration stored in PostgreSQL (not code), editable via admin dashboard.

### 6.2 Three-Way Matching (V3)

**Industry pattern:** Validates three documents agree before payment:
1. **Purchase Order (PO):** What was ordered
2. **Goods Receipt / Service Confirmation:** What was received
3. **Invoice (NF-e in Brazil):** What was billed

**Brazil-specific advantage:** NF-e is structured XML. Wonow can do exact field matching without OCR, while Zip/Coupa would need OCR pipelines for Brazilian invoices. This is a technical moat.

```typescript
interface ThreeWayMatch {
  po: PurchaseOrder;
  receipt: GoodsReceipt;
  nfe: ParsedNFeXML;

  discrepancies: Array<{
    field: 'quantity' | 'unit_price' | 'total' | 'tax';
    po_value: number;
    nfe_value: number;
    receipt_value?: number;
    tolerance_pct: number;  // Configurable per tenant
    within_tolerance: boolean;
  }>;

  status: 'MATCHED' | 'PARTIAL_MATCH' | 'MISMATCH' | 'PENDING_RECEIPT';
}
```

### 6.3 Spend Analytics (V3)

Requires classifying every purchase into a taxonomy then aggregating by category, supplier, cost center, and time period. Only meaningful once P2P captures purchase data. Plan for it in schema now (category and cost_center fields on purchase_requests), build in V3.

---

## 7. Integration Patterns for Brazilian ERPs

### 7.1 TOTVS Protheus Integration (Conservative First Step)

**Protheus architecture context:** Built on AdvPL (proprietary, derived from Clipper/xBase). Uses SQL Server or PostgreSQL (varies by client install). Integration approaches ordered by preference:

| Approach | Method | Complexity | When to Use |
|----------|--------|------------|-------------|
| **REST API (TOTVS REST)** | Protheus built-in REST server. Standard CRUD on entities. | LOW-MEDIUM | Client has Protheus 12.1.33+ with REST enabled. **Preferred.** |
| **TOTVS Smart Link / Mingle** | TOTVS cloud middleware with pre-built connectors. | LOW | Client uses TOTVS cloud ecosystem. Less common in mid-market. |
| **SOAP Web Services** | Protheus SOAP endpoints for specific entities. | MEDIUM | Older Protheus versions. Widely deployed. |
| **Custom AdvPL REST** | Custom REST endpoints built in AdvPL for specific data. | HIGH | Standard APIs don't cover the use case. Requires TOTVS developer. |
| **Database Direct** | Read/write directly to Protheus DB tables. | HIGH (risk) | Avoid. Bypasses business rules. Only for read-only reporting as last resort. |
| **File-based (CSV/XML)** | Export/import via shared filesystem or SFTP. | LOW (tech) / HIGH (ops) | Legacy fallback. Some clients still use this. |

**Recommended integration progression:**

```
Initial integration target: read-only or CSV-backed supplier sync
  Wonow <-- REST GET --> TOTVS Protheus (SA2 table: suppliers)
  - Temporal cron workflow: sync every N hours
  - Map Protheus fields to Wonow supplier schema
  - Wonow enriches with compliance data
  - Push compliance status back as custom field

Later expansion: bidirectional sync for procurement operations
  Wonow <-- Webhook --> TOTVS Protheus
  - Protheus supplier created -> webhook -> trigger compliance check
  - Wonow approval -> create PO in Protheus (SC7 table)
  - Protheus goods receipt (SD1) -> notify Wonow for matching

Deep integration later
  - NF-e from SEFAZ -> match to Protheus NF entry (SD1/SF1)
  - Payment status sync (SE2)
  - Spend data extraction for analytics
```

**TOTVS Protheus entity mapping:**

| Protheus Table | Protheus Description | Key Fields | Wonow Mapping |
|---------------|---------------------|------------|---------------|
| **SA2** | Fornecedores (Suppliers) | A2_COD, A2_LOJA, A2_NOME, A2_CGC (CNPJ), A2_MUN, A2_EST | `suppliers` table |
| **SC1** | Solicitacoes de Compra (Purchase Requisitions) | C1_NUM, C1_PRODUTO, C1_QUANT, C1_OBS | `purchase_requests` (V2) |
| **SC7** | Pedidos de Compra (Purchase Orders) | C7_NUM, C7_FORNECE, C7_PRODUTO, C7_QUANT, C7_PRECO | `purchase_orders` (V2) |
| **SD1** | Nota de Entrada (Goods Receipt/Incoming NF) | D1_DOC, D1_SERIE, D1_FORNECE, D1_QUANT, D1_VUNIT | `receipts` / `nfe_documents` (V3) |
| **SF1** | Cabecalho NF Entrada (Invoice Header) | F1_DOC, F1_SERIE, F1_FORNECE, F1_VALBRUT | `nfe_documents` (V3) |
| **SE2** | Contas a Pagar (Accounts Payable) | E2_PREFIXO, E2_NUM, E2_FORNECE, E2_VALOR | `payments` (V3) |

**Critical implementation detail:** Protheus field names are cryptic (e.g., `A2_COD`, `A2_CGC`). A dedicated mapping/adapter layer is essential. Each client may have custom fields (user fields like `A2_XCOMPL`). The adapter must be configurable per tenant to handle custom field mappings.

### 7.2 Other ERP Integration Patterns (Later Expansion)

| ERP | Integration Method | Priority | Notes |
|-----|-------------------|----------|-------|
| **SAP Business One** | Service Layer (REST API, modern) or DI API (COM, legacy) | later | Service Layer is preferred. B1 targets mid-market. JSON/REST. |
| **Sankhya** | REST API via Sankhya Hub | later | Growing mid-market player. Modern API. |
| **Senior** | REST API via Senior X Platform | later | Strong in services/HR verticals. |
| **Omie** | REST API (omie.com.br/dev) | later | SMB-focused but some mid-market. Clean modern API. |
| **Oracle EBS** | REST API + PL/SQL procedures | much later | Enterprise only. Complex. |

**Universal adapter pattern:** All ERP integrations implement the `ERPAdapter` interface. Adding a new ERP means implementing one adapter, not modifying core platform logic.

### 7.3 Integration Architecture: Webhook-First, Sync-as-Fallback

| Pattern | When | Why |
|---------|------|-----|
| **Webhook (ERP pushes to Wonow)** | Supplier created/updated, PO created, goods received | Real-time, no wasted API calls, low latency |
| **Scheduled sync (Wonow pulls from ERP)** | Initial data load, daily reconciliation, ERP without webhooks | Fallback for reliability; catches anything webhooks missed |
| **Hybrid (recommended)** | All production deployments | Webhooks for real-time + daily reconciliation ensures completeness |

Not all Protheus installations support webhooks natively. Some require a custom AdvPL trigger that POSTs to an external URL on record changes. This is a known pattern and TOTVS consultants are familiar with building it.

---

## 8. Event-Driven vs. Request-Driven for Compliance Monitoring

**Recommendation: Event-driven with Temporal as the event processor.**

| Aspect | Request-Driven | Event-Driven (Temporal) |
|--------|---------------|------------------------|
| Trigger | User clicks "check now" | Schedule, webhook, threshold breach |
| Latency tolerance | Low (user waiting) | High (background processing) |
| Failure handling | Show error to user | Retry automatically |
| Scale pattern | Synchronous, limited by timeout | Async, fan-out unlimited |
| Audit trail | Harder (request context lost) | Natural (Temporal workflow history) |

The system should be **primarily event-driven** with request-driven as the manual override:

1. **Schedule-driven (primary):** Temporal cron workflows re-check suppliers based on risk-adjusted frequency.
2. **Event-driven (V2):** ERP webhooks trigger checks on new/updated suppliers.
3. **Threshold-driven:** High-value transactions force fresh compliance checks.
4. **Request-driven (manual):** User can always trigger a check (starts Temporal workflow, returns immediately).

---

## 9. Scalability Considerations

| Concern | initial scale | growth scale | large scale |
|---------|-------------------|----------------------|----------------------|
| **Supplier volume** | ~15K suppliers | ~100K suppliers | ~500K+ suppliers |
| **Checks/day** | ~50-200 | ~500-2,000 | ~5,000-20,000 |
| **Temporal workers** | 1-2 (AWS ECS) | 3-5 workers | 10+ with auto-scaling |
| **PostgreSQL** | Supabase Pro ($25) | Supabase Team or RDS | RDS Multi-AZ, read replicas |
| **Redis** | Upstash pay-as-you-go | Upstash Pro | ElastiCache |
| **Data provider cost** | R$200-700/mo | R$2K-7K/mo | R$10K-35K/mo |
| **Multi-tenancy** | RLS sufficient | RLS + connection pooling | RLS + pooling + potential shard |
| **Audit log** | Single partition | Monthly partitions | Monthly + cold storage archival |
| **PDF generation** | BullMQ worker | Dedicated PDF worker | Separate container |

**When to re-architect (not before):**
- **Read replicas:** When dashboard queries impact worker write performance (~100 clients).
- **Worker auto-scaling:** When batch scans from multiple clients overlap (~50 clients).
- **Separate Rules Engine service:** Only if non-TypeScript consumers need it (likely never at this stage).
- **Database sharding:** Unlikely before 500+ clients on single PG instance.

---

## 10. Suggested Build Order (Priority-Driven)

Build order should follow the current product priority, not a dated phase plan.

### Current NOW Scope: Supplier-First Wedge (Suppliers & Risk + CLM slim + Platform)

```
1. Database schema + RLS policies
   - organizations, users, suppliers, compliance_checks,
     findings, compliance_decisions, audit_log, tenant_rule_configs,
     onboarding_reviews, supplier_documents, risk_reports

2. Makerkit setup + Vercel deploy
   - auth, multi-tenancy, basic shell, org context

3. Redis cache layer
   - cache-aside utility, TTLs, rate limiting

4. Data provider integrations
   - BigDataCorp, CEIS/CNEP, Receita, TST, OFAC/SDN

5. Compliance Rules Engine library
   - REJECT + FLAG rules, scoring, structured output

6. Temporal workflows
   - single supplier check
   - batch supplier scan
   - HITL review for low-confidence and REJECT outcomes

7. Supplier list/detail views
   - search, filters, statuses, history, findings

8. Homologation workspace
   - checklist, reviewer actions, supplier status decisions

9. Document management
   - required docs, expiry dates, reminders, review states

10. Alerts, dashboard, and risk reports
    - review queue, supplier alerts, portfolio visibility
```

### Candidate NEXT/LATER — Intake-to-Procure Product

```
11. ERPAdapter interface definition
12. Initial TOTVS supplier sync (read-only or CSV-backed)
13. Narrow purchase-request schema + API
14. Approval routing and approval groups
15. Risk-aware purchase blocking based on supplier status
16. Later supplier self-service portal
```

### Later Layers

```
17. PO creation and ERP-connected procurement operations
18. Goods receipt tracking
19. NF-e XML parsing and matching
20. Invoice / AP workflows
21. Spend analytics and pricing intelligence
22. Broader sourcing and suite expansion
```

---

## 11. Architecture Validation Against Current Decisions

### What the Current Architecture Gets Right

| Decision | Assessment | Confidence |
|----------|------------|------------|
| Temporal for compliance workflows | Correct. Fan-out, per-supplier retry, HITL signals, durable execution. Right tool for this exact use case. | HIGH |
| BullMQ for non-critical jobs | Correct. Clean separation. Reports and emails do not need durable execution. | HIGH |
| 3-level AI decision routing | Correct. 60-70% deterministic rules is the moat. LLM only for ambiguous cases. Auditable and cost-effective. | HIGH |
| PostgreSQL with RLS | Correct. ACID for compliance, RLS for multi-tenancy, pgvector for future RAG. | HIGH |
| Redis cache with per-source TTL | Correct. Reduces API costs and improves batch scan performance. | HIGH |
| INSERT-only audit trail | Correct. Legal requirement (7-year, Lei 12.846). Monthly partitioning is right. | HIGH |
| Makerkit as boilerplate | Correct for speed. Auth, billing, multi-tenancy free. Fork risk mitigated by lifetime license. | HIGH |
| Drizzle over Prisma | Correct. Closer to SQL, lighter, native pgvector/RLS support. | HIGH |
| Rules as TypeScript functions (not DB) | Correct for MVP. Version control, testing, code review on business-critical logic. | HIGH |

### Gaps to Address

| Gap | Severity | Recommendation | Priority |
|-----|----------|---------------|------|
| **No formal state machine enforcement** | Medium | Implement `ALLOWED_TRANSITIONS` map for supplier and check status. Validate in application code before DB writes. Prevents invalid states. | current build |
| **No ERPAdapter interface defined yet** | Medium | Define interface before building any ERP-specific adapter. Forces clean boundaries in data model. | next |
| **No rate limiting for external APIs** | Medium | BigDataCorp and others may have rate limits. Use Temporal activity task queue `maxConcurrentActivityExecutions` to limit concurrent calls. | current build |
| **No fallback for CEIS/CNEP scraper failure** | Low | If CEIS/CNEP is unavailable, flag the finding as `source_unavailable` and lower confidence rather than marking supplier clean. | current build |
| **No circuit breaker for external APIs** | Low | Add explicit circuit breaker once external volume becomes material. Temporal activity timeouts are the first layer only. | later |
| **No explicit schema reservation for later procurement tables** | Low | Consider reserving naming for `purchase_requests` and `purchase_orders` early to avoid schema churn later. | next |

---

## Sources

- `docs/engineering/wonow-architecture.md` -- Wonow Architecture v5 (HIGH confidence, internal primary source)
- `docs/research/zip-hq-deep-research.md` -- Zip deep research, April 2026, 30+ sources (HIGH confidence)
- `docs/research/strategic-analysis.md` -- Strategic analysis, 170+ sources (HIGH confidence)
- `docs/research/mid-market-procurement-brazil.md` -- Brazil mid-market procurement research (HIGH confidence)
- `docs/benchmarks/competitive-landscape.md` -- Competitive landscape analysis (HIGH confidence)
- `.planning/PROJECT.md` -- Project context and requirements (HIGH confidence, internal)
- TOTVS Protheus integration patterns: Based on knowledge of AdvPL, REST API, SOAP services, and standard Protheus table structures (SA2, SC1, SC7, SD1, SF1, SE2). **Confidence: MEDIUM** -- specific API endpoints and version compatibility should be validated against TOTVS TDN documentation when ERP integration becomes active.
- Temporal workflow patterns: Based on Temporal documentation. **Confidence: HIGH.**
- PostgreSQL RLS and partitioning: Based on PostgreSQL documentation. **Confidence: HIGH.**
- Zip/Pivot/Coupa architecture patterns: Inferred from product capabilities in competitive research. No direct access to their backend code. **Confidence: MEDIUM** for specific implementation details, HIGH for general patterns.

---

## 11. Scope Addendum (2026-04-12 — post-CEO + Eng review)

Following the CEO review (2026-04-12) and the eng review immediately after (same day), the current build scope was expanded from 43 to **53 requirements**, and the deploy topology was revised in favor of a Vercel-native stack that eliminates ECS + Temporal Cloud + BullMQ. This section supersedes the deploy topology choices stated in Sections 1, 7, and 10 for the current build only. Later sections remain valid for the migration target.

### 11.0 Stack Revision — Vercel-Native (V1) with Inngest as Planned Migration Target

**Previous assumption (ARCHITECTURE v5):** Temporal Cloud + AWS ECS Fargate workers + BullMQ on Upstash Redis.

**Revised for current build:**

```
                  ┌──────────────────────────────────────────────┐
 Users (browser) ▶│  Vercel Pro (Next.js App Router)             │
                  │  ─ Edge functions (reads, dashboards)         │
                  │  ─ Serverless functions (API routes)          │
                  │  ─ Fluid Compute (14min, for batch scans)     │
                  │  ─ Vercel Cron (scheduled jobs)               │
                  │  ─ Vercel Queues (fire-and-forget)            │
                  │  ─ Vercel Observability (runtime logs, metrics)│
                  └────┬────────────────────────┬────────────────┘
                       │                        │
                       ▼                        ▼
      ┌──────────────────────────┐   ┌────────────────────────┐
      │ Supabase sa-east-1        │   │ Upstash Redis          │
      │ ─ Postgres + RLS          │   │ ─ cache-aside (providers)│
      │ ─ Storage (PDFs, docs)    │   │ ─ rate limiting         │
      │ ─ Vault (secrets)         │   │ ─ idempotency keys      │
      │ ─ feature_flags_cache     │   └────────────────────────┘
      │ ─ workflow state machine  │
      └──────────────────────────┘
                       │
                       ▼
             ┌──────────────────┐
             │ External providers│  BigDataCorp, CEIS, CNEP,
             │ (HTTP)            │  Receita, TST, OFAC
             └──────────────────┘

 Product layer (separate plane):
      ┌──────────────────────────────────────┐
      │ PostHog (product analytics,           │
      │          feature flags SoT,           │
      │          error tracking,              │
      │          session replay)              │
      └──────────────────────────────────────┘

 Email:  Resend (React Email templates)
```

**Rationale:**

1. **Two-person team operational budget.** ECS + Temporal Cloud + BullMQ is three infrastructure surfaces to monitor, upgrade, and debug. Vercel + Supabase + Upstash + PostHog is one deploy dashboard plus three managed SaaS accounts.

2. **Cost at seed stage.** Projected monthly infra at 15 clients:
   - Vercel Pro: $20
   - Supabase Pro (sa-east-1): $25
   - Upstash pay-as-you-go (cache only, smaller footprint without BullMQ): $10-30
   - PostHog Free tier → Growth as needed: $0-50
   - Resend: $20
   - Total: **~$75-145/mo** (BDC excluded)
   - vs prior topology: ~$350-500/mo

3. **HITL pattern fits.** `compliance_checks.status = 'hitl_wait'` plus reviewer API call that advances the state machine — no 48h sleep required. State lives in Postgres, resumption is event-driven (reviewer action = API call = new function invocation).

4. **Migration triggers are concrete (not hypothetical).** We migrate to Inngest when:
   - HITL queue sustains >100 concurrent items
   - Any batch scan routinely exceeds the 14min Fluid Compute ceiling
   - Retry complexity requires declarative policies per error class that become untenable in code
   - Debugging stuck workflows consumes >4h/week of dev time
   - Invocation cost exceeds $100/mo (~500k invocations)

5. **Inngest chosen over Temporal as migration target.** `step.waitForEvent()` collapses 30% of HITL complexity vs Temporal Signals. TS-native DX fits the team. Cost at 10x scale remains manageable (~$50-100/mo vs $400-800 for Temporal Cloud). Temporal is fallback only if Wonow pivots to enterprise-first (contradicts mid-market ICP).

### 11.1 Module 7 slim — Contract Expiry Control

**New entity: `contracts` table**

```
contracts
  id                 uuid PK
  account_id    uuid FK (RLS)
  supplier_id        uuid FK -> suppliers
  pdf_url            text   (Supabase Storage signed URL)
  vigencia_start     date
  vigencia_end       date   (indexed — cron scan target)
  value_cents        bigint
  currency           text default 'BRL'
  status             enum (active | expiring | expired | renewed | archived)
  notes              text
  created_by         uuid FK -> users
  created_at         timestamptz
  updated_at         timestamptz
  archived_at        timestamptz NULL
```

Indexes: `(account_id, vigencia_end)` for cron scan; `(supplier_id, status)` for supplier detail aggregation.

**Pipeline — `contractExpiryChecker` Vercel Cron (daily 05:00 UTC = 02:00 BRT)**

- `vercel.json` `crons` entry invokes `/api/cron/contract-expiry`
- Route handler validates `Authorization: Bearer ${CRON_SECRET}` (Vercel injects)
- Idempotency via Redis key `contract_expiry_cron:{yyyy-mm-dd}` with 48h TTL
- For each contract approaching or past `vigencia_end`, compute derived status, update if changed, enqueue email via Vercel Queue on threshold-cross
- Heartbeat logged: `await posthog.capture('cron.completed', { job: 'contract_expiry', duration_ms })`
- Dead-man switch: separate cron runs every 6h, checks PostHog for cron.completed event in last 25h, pages if missing

**Supplier detail aggregation:** view computes `max(contract.status)` per supplier with precedence expired > expiring > active > none. Badge rendered accordingly.

**Block flag (CNTR-SLIM-03):** surfaced as read-only UI signal in supplier detail. Real purchase-flow enforcement via INTK-06 stays deferred until Module 5 ships.

### 11.2 QSA Cross-Referencing (COMP-DATA-12)

**New serverless function: `/api/compliance/cross-reference-qsa`** invoked as a step after BigDataCorp enrichment completes within the same batch scan invocation chain. On Fluid Compute so it can handle larger supplier sets synchronously within the parent batch.

Pseudocode:

```typescript
// apps/web/app/api/compliance/cross-reference-qsa/route.ts
export async function POST(req: Request) {
  const { supplier_id, account_id, qsa } = await req.json();
  const pepper = await vault.get(`qsa_pepper:${account_id}`);

  const hashed = qsa.map(m => ({
    cpf_hash: sha256(m.cpf + pepper),
    name_normalized: normalizePtBR(m.name),
    role: m.role,
  }));

  const matches = await db.query(/* join qsa_members + suppliers ... */);

  const strongMatches = matches.filter(m => hashed.some(h => h.cpf_hash === m.cpf_hash));
  const weakMatches = matches.filter(/* name + role overlap */);

  if (strongMatches.length === 0 && weakMatches.length === 0) return NextResponse.json(null);

  await emitFinding({
    finding_type: 'qsa_overlap_with_existing_supplier',
    severity: strongMatches.length > 0 ? 'flag' : 'info',
    linked_supplier_ids: [...new Set([...strongMatches, ...weakMatches].map(m => m.supplier_id))],
    payload: { strong: strongMatches.length, weak: weakMatches.length },
  });
}
```

**Privacy:** CPFs hashed with org-scoped pepper from Supabase Vault. Raw CPF never persisted. LGPD alignment per PLAT-06.

**Rule interaction:** COMP-DATA-12 emits the `qsa_overlap_with_existing_supplier` finding and feeds reviewer context plus tenant-configurable scoring inputs without changing the canonical 4 REJECT + 7 FLAG rule count in `REQUIREMENTS.md`.

**New table:** `qsa_members` (account_id, supplier_id, cpf_hash, name_normalized, role, entry_date, exit_date). Indexed on `(account_id, cpf_hash)` and `(account_id, name_normalized, role)`.

### 11.3 Source Transparency (SUPP-07)

Every finding and external data point carries:
- `source_type`: enum (automatic_fetch | manual_upload | supplier_provided | scraper | human_override)
- `fetched_at`: timestamptz
- `source_provider`: string (bigdatacorp | ceis | cnep | receita | tst | ofac | serpro | upload | portal | ...)

UI renders Linkana-style badge. Zero backend cost beyond columns.

### 11.4 Batch Public Data Download (SUPP-08)

```
User clicks "Baixar informações públicas"
  |
  v
API route enqueues Vercel Queue message: { type: 'bundlePublicData', supplier_id, requested_by }
  |
  v
Queue consumer (Fluid Compute function):
  fetch all findings with source_provider IN (public sources)
  for each: render PDF (@react-pdf/renderer) with timestamp + source metadata
  zip into single archive
  upload to Supabase Storage (24h expiry signed URL)
  email download link to requested_by via Resend
```

### 11.5 Error Registry (COMP-ERR-01)

Canonical exception hierarchy for data acquisition layer:

```
DataSourceError (base)
  ├─ TransientError (retry eligible)
  │    ├─ TimeoutError
  │    ├─ RateLimitError             (backoff required)
  │    └─ UpstreamUnavailable        (5xx, connection refused)
  ├─ PermanentError (stop workflow, alert admin)
  │    ├─ PaymentRequired            (BigDataCorp 402 — CRITICAL alert via PostHog)
  │    ├─ AuthenticationFailed       (401)
  │    └─ ForbiddenForCNPJ           (403 on specific CNPJ)
  ├─ DataQualityError (do NOT treat as PASSED)
  │    ├─ JSONParseError
  │    ├─ ZodValidationError         (schema drift detected)
  │    └─ UpstreamSchemaDrift
  └─ ScrapingError
       ├─ ScraperLayoutChange
       ├─ CaptchaEncountered
       └─ ExpectedElementMissing
```

**Retry policy (implemented in code, not platform):**
- `withRetry()` higher-order wraps each provider call
- Decides retry based on error class + attempt count + backoff function
- Emits `wonow.external_api.retry{provider, error_class, attempt}` metric
- Permanent errors short-circuit immediately, emit alert, route to DATA_UNAVAILABLE

**Zod enforcement:** every external response validated against versioned schema before persistence. Schema violations trigger `UpstreamSchemaDrift` alert.

### 11.6 LGPD Retention (PLAT-06)

**Retention classes:**

| retention_class            | Applies to                              | TTL                        |
|----------------------------|-----------------------------------------|----------------------------|
| `raw_third_party_payload`  | BigDataCorp JSON, scraper HTML snapshots | 30 days                    |
| `finding_summary`          | Extracted findings (structured)         | 7 years                    |
| `compliance_decision`      | Decisions + rule_version + reasoning    | 7 years                    |
| `audit_log`                | All audit_log rows                      | 7 years                    |
| `document_pdf`             | Supplier documents, contracts           | 7 years after archive      |
| `user_profile`             | Users / actors                          | Indefinite (active) / 2y post-delete |

**Enforcer:** Vercel Cron invokes `/api/cron/retention-enforcer` nightly (04:00 UTC). Deletes/archives per class. Every deletion writes to `audit_log` with actor `system:retention`. Guard: migration + runtime assertion refuse any DELETE on `audit_log` itself.

**Data subject rights (LGPD Art. 18):** admin UI action triggers a multi-step flow stored in `dsr_requests` table (state: pending → collecting → ready → delivered/deleted). Vercel Queue consumer aggregates records and produces export or deletion package. Retention rules override requestable-deletion when legal obligation applies (audit_log stays 7y).

### 11.7 Observability Split (PLAT-07)

**Product layer — PostHog:**
- `posthog.capture()` for funnel events (CSV imported, batch scan triggered, first risk report generated, supplier approved in homologation)
- `posthog.captureException()` for application errors (replaces Sentry)
- Feature flags consumed via PostHog SDK with local fallback to `feature_flags_cache`
- Session replay scoped to review workspace only (privacy: excluded on supplier upload forms)

**Infra layer — Vercel Observability:**
- Runtime logs: pino structured, tagged with `account_id`, `workflow_id`, `cnpj`, `actor`, `trace_id`
- Function metrics: duration, invocations, errors, cold starts (Vercel native)
- Cron history: Vercel dashboard shows success/failure timestamps per scheduled job

**Metrics (emitted via PostHog event or custom endpoint, consumed in dashboards):**
- `wonow.cache.hit_ratio{source, endpoint}`
- `wonow.external_api.call_count{provider, endpoint, tenant}`
- `wonow.external_api.cost_brl_cents{provider, endpoint, tenant}` → rolls up into `tenant_api_costs` nightly
- `wonow.compliance.decision_count{decision, tenant}`
- `wonow.hitl.queue_depth{tenant}`, `wonow.hitl.oldest_seconds{tenant}`
- `wonow.scraper.success_rate{source}`
- `wonow.contract.status_transitions{from, to, tenant}`

**Alerts (routed to email + Slack via PostHog):**
- `bigdatacorp.payment_required` → pager severity, block subsequent compliance invocations
- `scraper.consecutive_failures_exceeded{source}` → threshold 5
- `hitl.queue_backlog_24h{tenant}` → item older than 24h
- `retention.job_failure` → cron did not complete
- `upstream.schema_drift{provider}` → fired by ZodValidationError
- `cron.missed{job}` → dead-man switch (heartbeat absent >25h)

### 11.8 Feature Flags Hybrid (PLAT-08)

**Source of truth:** PostHog.

**Cache table:**

```sql
feature_flags_cache (
  account_id uuid NULL,   -- NULL = global
  flag_key text,
  enabled boolean,
  config jsonb,
  synced_at timestamptz,
  source text default 'posthog',
  PRIMARY KEY (COALESCE(account_id::text, 'global'), flag_key)
)
```

**Sync job:** Vercel Cron every 10 minutes invokes `/api/cron/sync-feature-flags`:
- Fetches all flag definitions from PostHog
- Resolves per-tenant targeting into rows
- Upserts into `feature_flags_cache`
- Records `synced_at`
- Emits metric `posthog.sync.flags_updated{count}`

**Runtime read path:**
```typescript
async function getFeatureFlag(org_id: string, key: string): Promise<boolean> {
  const cached = await db.query(
    `SELECT enabled FROM feature_flags_cache
     WHERE flag_key = $1 AND (account_id = $2 OR account_id IS NULL)
     ORDER BY account_id NULLS LAST LIMIT 1`,
    [key, org_id]
  );
  if (cached && isRecent(cached.synced_at)) return cached.enabled;
  // Fallback: PostHog SDK direct — still useful on cold start, but slow
  return posthog.isFeatureEnabled(key, org_id);
}
```

**Critical flags that MUST have cache fallback:**
- `rule_version_override` — tenant-specific rule set pin
- `provider_enabled_{bigdatacorp|ceis|cnep|...}` — kill switch per provider
- `module_7_slim_enabled` — emergency disable if contract cron misfires
- `hitl_required_threshold` — tenant-configurable confidence threshold

### 11.9 Revised Build Order (Priority-Driven, Vercel-Native)

Current build sequence replaces Section 10's priority list:

```
1. Monorepo skeleton + Vercel project setup
   - apps/web (Next.js Makerkit)
   - packages/db, packages/providers, packages/compliance, packages/contracts,
     packages/observability, packages/errors, packages/zod-schemas

2. Database schema + RLS policies + RLS audit test (CRITICAL)
   - organizations, users, organization_members, suppliers, compliance_checks,
     findings, raw_payloads, compliance_decisions, tenant_rule_configs,
     qsa_members, onboarding_reviews, supplier_documents, contracts,
     risk_reports, audit_log, feature_flags_cache, tenant_api_costs,
     dsr_requests
   - CI test: every table with account_id has RLS policy asserted

3. Makerkit configuration
   - Auth, multi-tenancy, RBAC (admin/reviewer/viewer), org context

4. Observability wiring (PostHog + Vercel)
   - pino logger package, posthog client init, OTEL metric helpers

5. Cache + rate limiting (Upstash)
   - cache-aside utility, TTLs, idempotency keys

6. Error registry + Zod schemas
   - DataSourceError hierarchy, withRetry helper, withCacheAndMetrics wrapper

7. Vault integration
   - Supabase Vault client helper for secrets (BigDataCorp key, QSA pepper, Resend key)

8. Feature flags (PostHog + cache)
   - PostHog SDK init, feature_flags_cache sync cron (Vercel Cron every 10min)

9. Data providers (after BigDataCorp SLA validation)
   - BigDataCorp client (Zod schemas v1) → CEIS/CNEP scrapers → Receita → TST → OFAC

10. Rules Engine (COMP-RULE-01..06 + COMP-DATA-12 integration)
    - 4 REJECT + 7 FLAG rules, with QSA overlap surfaced as contextual finding/scoring input, all pure TS

11. Batch scan orchestration (Vercel Fluid Compute + Queues)
    - /api/compliance/batch entry, fan-out to per-supplier functions,
      state tracked in compliance_checks, HITL resumption via reviewer API call

12. QSA cross-reference endpoint

13. Supplier UI (list, detail with source badges SUPP-07, batch download SUPP-08)

14. Homologation workspace (ONBD-01..04)
    - Review queue, HITL resolution flow, document expiry tracking

15. Module 7 slim: contracts entity + Vercel Cron expiry + status badges

16. LGPD retention enforcer (Vercel Cron)

17. Risk Report PDF pipeline (Vercel Queue + @react-pdf/renderer)

18. Dead-man switch cron (monitors other crons via PostHog events)
```

### 11.10 Coverage Delta

| Area                      | Before | After |
|---------------------------|--------|-------|
| Current build requirements | 43     | 53    |
| Total requirements         | 80     | 90    |
| New tables                 | —      | `contracts`, `qsa_members`, `feature_flags_cache`, `tenant_api_costs`, `raw_payloads`, `dsr_requests` |
| New cron jobs              | Retention (implicit) | `contractExpiryChecker`, `retentionEnforcer`, `featureFlagSync`, `cronHeartbeatMonitor` (all Vercel Cron) |
| Background infra          | Temporal + BullMQ + ECS | **Vercel Cron + Vercel Queues + Fluid Compute + Supabase state machine for HITL** |
| Observability             | Single backend (TBD) | **PostHog (product) + Vercel Observability (infra)** |

### 11.11 Migration Playbook — Inngest When Vercel Hits Ceiling

When any of the migration triggers fire (see 11.0), migration steps:

1. Add Inngest SDK, define Inngest functions that mirror existing Vercel routes
2. Dual-write: new workflows run on Inngest, existing ones continue on Vercel
3. Port batch scan orchestration first (highest-value workflow with most state)
4. Port HITL resolution second (benefits most from `step.waitForEvent`)
5. Leave simple cron jobs (retention, flag sync) on Vercel Cron — zero reason to move them
6. Vercel Queues optional to retain for fire-and-forget emails/PDFs
7. Retire Supabase-based workflow state tables only after Inngest workflow is canonical

Estimated migration cost at 15 clients scale: ~1 week with CC+gstack. Do not migrate preemptively.

*Addendum authored 2026-04-12 following /plan-ceo-review + /plan-eng-review. Supersedes deploy topology choices in Sections 1, 7, and 10 for the current build; later-phase sections remain valid.*
