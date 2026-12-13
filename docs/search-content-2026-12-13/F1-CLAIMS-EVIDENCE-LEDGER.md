# F1 — Claims & Evidence Ledger (For Owner Review)

Prepared: 13 December 2026  
Reference: `ANTIGRAVITY-SEARCH-CONTENT-HANDOVER-2026-12-13.md` (Ticket F1) & `GOLDFISH-SEARCH-AND-CONTENT-MASTER-PLAN-2026-12-13.md` (Section 3, P0)

> **Purpose:** Record every published budget minimum, AI capability claim, and case-study outcome metric so Malack can **Verify** (with records + permission), **Qualify** (add scope/timeframe/conditions), or **Withhold** before `C1` copy updates go live.

---

## 1. Service-Page Claims (`app/services/data/servicesData.ts`)

| Route / File | Exact Published Wording (Summary) | Claim Type | Evidence / Decision Needed | Recommended Action | Owner Decision |
|---|---|---|---|---|---|
| `/services/digital-presence-paid-growth-management` (`servicesData.ts:515–517`) | *"Why insist on a minimum ad budget of KShs 150k–350k ($1.2k–$2.8k)? Can't we test with KShs 25,000?"* + *"Meta and Google bidding models are machine-learning algorithms that require a mathematical minimum of 50..."* | Universal ad-budget minimum & algorithm rule | Confirm actual Goldfish acceptance criteria; separate **agency management fee** from **client media spend** without universal algorithm minimums. | **Qualify / Rewrite** (replace universal minimum with scoped test-budget guidance) | ☐ Approve rewrite |
| `/services/ai-automation-sme` (`servicesData.ts:639–641`) | *"What if the AI hallucinates, quotes incorrect prices, or argues with a VIP client on WhatsApp?"* | AI reliability / hallucination prevention | Confirm deterministic guardrails (e.g. structured price lookups + human handoff) without implying hallucinations are physically impossible. | **Qualify** (state guardrails + human-in-the-loop fallback; no zero-error AI claim) | ☐ Approve qualification |
| `/services/ai-automation-sme` (`servicesData.ts:630`) | *"Within 45 days, the firm achieved zero missed inquiries..."* | Operational outcome claim | Confirm whether this refers to a verified client record with permission or an illustrative scenario. | **Verify or Label** (attach client record or label as illustrative) | ☐ Verify / ☐ Label |
| `/services/brand-identity-content-creation` (`servicesData.ts:413`) | *"You own 100% of your digital property unconditionally..."* | IP / asset ownership | Reconcile with licensed third-party assets (fonts, stock, plugins/SaaS). | **Qualify** (own custom code/assets upon settlement; third-party licences subject to vendor terms) | ☐ Approve qualification |

---

## 2. Portfolio & Case-Study Metrics (`app/portfolio/data/publishedProjects.ts`)

| Project / Route | Published Metric / Claim | Evidence Needed | Recommended Action | Owner Decision |
|---|---|---|---|---|
| `/portfolio/diani-ocean-view-residences` (`publishedProjects.ts:44–47`) | `15%–20%` Net Margin Reclaimed vs OTAs; `0%` Calendar Collisions (Beds24 Sync); `90 Days` Evergreen 4K Media Runway; `100%` KRA eTIMS Audit Readiness | Confirm Beds24/eTIMS integration records, timeframe, and client permission to publish. | **Verify & Add Timeframe** (e.g. "100% eTIMS-ready checkout" + measurement period) | ☐ Verified / ☐ Qualify |
| `/portfolio/sizzlers-steakhouse-diani` (`publishedProjects.ts:74–77`) | `50+` Confirmed Table Bookings; `33.1%` Google Organic Conv. Rate; `4.8 / 5` Google Rating (200+ Reviews); `Sub-1s` Mobile Menu Load Speed | Confirm GA4 (`G-FM29F5EB...`) date range for `33.1%` & `50+`, plus client permission. | **Verify & Date-Stamp** (add measurement window & source) | ☐ Verified / ☐ Qualify |
| `/portfolio/beakim-hospitality-group` (`publishedProjects.ts:90`) | *"Beakim operates 65+ accommodation..."* and associated metrics | Confirm current property count and permission from Peter & Terri Gitahi. | **Verify Permission** | ☐ Verified / ☐ Withhold |

---

## 3. Technical Metadata Status (Completed in This Pass)
- **Fixed:** Duplicated `| Goldfish Marketing` title suffixes on the 5 service pages (`app/services/[slug]/page.tsx`) and `website-design-cost-kenya-pricing-guide` (`app/insights/[slug]/page.tsx`).
