# F2 — Indexing & Measurement Audit (13 December 2026)

Prepared: 13 December 2026  
Reference: `ANTIGRAVITY-SEARCH-CONTENT-HANDOVER-2026-12-13.md` (Ticket F2)

---

## 1. Contact & GA4 Tracking Audit (`lib/contact-analytics.ts`)

- **PII Protection (PASS):** `trackContactEvent(event, channel)` deliberately excludes names, emails, phone numbers, messages, budgets, reference IDs, and query strings.
- **Channel Allowlist (PASS):** Only `whatsapp_quick_chat`, `strategy_call`, `diagnostic`, `whatsapp`, `phone`, `email` are accepted.
- **Event Mapping (PASS):**
  - `lead_request_accepted` → emits `lead_request_accepted` (`contact_channel`, `page_path`) **and** `generate_lead` (`lead_source`, `page_path`).
  - `contact_channel_click` (`whatsapp`) → emits `contact_channel_click` **and** `whatsapp_click` (`page_path`).
  - `contact_channel_click` (`phone`) → emits `contact_channel_click` **and** `phone_click` (`page_path`).
- **Semantics:** Provider acceptance (`lead_request_accepted` / `generate_lead`) remains distinct from inbox delivery and qualified sales opportunities.

---

## 2. GSC URL Inspection Status (9 Priority URLs)

- **Status:** **Blocked by network/token reachability** (`request to https://oauth2.googleapis.com/token failed` during read-only `webmasters.readonly` auth, including IPv4-first retry). Proceeding with `C1` and `C2` per owner instruction.
- **Priority URLs queued for inspection:**
  1. `https://www.goldfishmarketing.co.ke/`
  2. `https://www.goldfishmarketing.co.ke/diani`
  3. `https://www.goldfishmarketing.co.ke/services`
  4. `https://www.goldfishmarketing.co.ke/services/smart-web-app-ecosystems`
  5. `https://www.goldfishmarketing.co.ke/services/advanced-visibility-engineering`
  6. `https://www.goldfishmarketing.co.ke/services/digital-presence-paid-growth-management`
  7. `https://www.goldfishmarketing.co.ke/portfolio`
  8. `https://www.goldfishmarketing.co.ke/contact`
  9. `https://www.goldfishmarketing.co.ke/insights/website-design-cost-kenya-pricing-guide`
- **Next Action:** Re-run `urlInspection.index.inspect` once `oauth2.googleapis.com` is reachable from the workstation.
