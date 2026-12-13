# Preview Branch Review Notes (`preview/search-content-batch-1`)

Prepared: 13 December 2026  
Branch: `preview/search-content-batch-1` (NOT pushed to `origin/main`)

---

## A. Approved Changes Included in This Preview
1. **F1 Duplicated `<title>` Suffixes Fixed:**
   - `app/services/[slug]/page.tsx` and `app/insights/[slug]/page.tsx` no longer append `| Goldfish Marketing` when already present.
2. **W1 Website Package (`KShs 50,000–100,000`) & Boundaries:**
   - Updated across `lib/service-offers.ts`, `app/page.tsx`, `app/diani/page.tsx`, `app/mombasa/page.tsx`, `app/contact/components/DiagnosticTab.tsx`, `app/services/data/servicesData.ts`, `app/insights/data/insightsData.ts`, and `app/insights/data/articleContent.ts`.
   - Includes **up to 20 agreed pages** at the KShs 100,000 end, **3 consolidated revision rounds**, **30 days post-launch defect correction**, and approved **ownership** direction.
3. **S1 SEO Outcome Copy & Pricing:**
   - Updated `servicesData.ts` (`advanced-visibility-engineering`) with the exact approved non-guarantee SEO visibility wording and owner-selected pricing (`KShs 10,000` Audit, `KShs 10,000–20,000/mo` Local SEO, `KShs 25,000–35,000/mo` SEO Growth).
4. **Advertising Budget Explanation:**
   - Replaced the universal `KShs 150k–350k` minimum FAQ in `servicesData.ts` with the approved 3-paragraph client-controlled budget explanation.
5. **Case-Study & AI Refinements:**
   - **Diani Ocean View (`publishedProjects.ts`, `app/mombasa/page.tsx`):** Clarified `15%–20%` as **OTA Booking Commission Avoided** (not net margin) and qualified `KRA eTIMS` as `eTIMS-Ready / Structured KRA Invoice Workflow`.
   - **Sizzlers (`publishedProjects.ts`):** Clarified `50+ Client-Confirmed WhatsApp Reservations (~4 mo)` distinct from the separate GA4 `33.1%` organic conversion rate.
   - **45-Day Enquiry Capture (`servicesData.ts`):** Git history trace (`cd6d6f7`) showed no named client record in the repo; kept unattributed per owner decision using the approved wording.
   - **AI Quality & Senior Reviewer (`servicesData.ts`):** Replaced zero-hallucination guarantee with grounded QA/fallback/human-escalation wording and attributed **20 years of coding experience** to the senior reviewer.

---

## B. Items Still Awaiting Final Sign-Off Before Production Push
1. **S1 Monthly Deliverable Quantities:** Exact page/article counts per SEO tier (`W1-S1-PACKAGE-SCOPE-MATRICES.md`).
2. **AI Quality Paragraph:** Final sign-off on the exact customer-facing AI quality & safeguards wording in `servicesData.ts`.
3. **Sizzlers GA4 Date Window:** Confirm/attach the exact GA4 measurement window for the `33.1%` organic conversion rate if you want it date-stamped.
