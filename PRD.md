# Product Requirements Document (PRD)
## Shri Siddhi Vinayak — Website & Lead Generation Platform

**Version:** 1.0
**Date:** September 2026
**Owner:** Shri Siddhi Vinayak
**Status:** Draft for build

---

## 1. Executive Summary

Shri Siddhi Vinayak is a construction chemical supply and professional application business based in Mathura, Uttar Pradesh, and an authorized distributor of **Fosroc** and **Dr. Fixit**. The business currently has no website and relies entirely on phone-based inquiries.

This PRD defines the requirements for a premium, technically credible company website that functions simultaneously as:

1. A brand-building digital presence (premium, engineering-grade, not a generic contractor site)
2. A **lead generation system** built around a problem-first customer journey
3. The **foundation** for a future CRM, site-inspection app, quotation engine, and AI-assisted lead qualification

The guiding principle: *the customer should not need to know construction chemical terminology to get help — they describe their problem, and the site guides them to a solution and a conversion action.*

---

## 2. Goals & Success Metrics

### 2.1 Business Goals
- Establish premium brand credibility distinct from "local chemical dealer" perception
- Convert organic/local search, social, and word-of-mouth traffic into qualified leads
- Reduce dependency on inbound phone calls as the only lead channel
- Create a content and data foundation that supports future CRM/automation without rebuilding

### 2.2 Success Metrics (initial, directional — no fabricated targets)
| Metric | Description |
|---|---|
| Lead form completions | "Find My Solution" + "Book Site Inspection" + "Get Quote" submissions |
| WhatsApp click-throughs | Clicks on WhatsApp CTA (call-to-chat) |
| Call CTA clicks | Click-to-call attribution on mobile |
| Organic search visibility | Ranking for local + high-intent keywords (Section 9) |
| Page-to-lead conversion rate | % of sessions on Solutions/Products/Projects pages that reach a conversion action |
| Bounce rate on landing pages | Especially for paid/social traffic |

These are tracked via analytics (GA4 or equivalent) + form/CRM submission logs once backend is live.

---

## 3. Target Users / Personas

### Persona 1 — "The Homeowner with a Leak" (Residential)
- Non-technical, frustrated, searching "waterproofing near me" or "terrace leakage solution Mathura"
- Wants reassurance and a simple next step, not a product catalog
- Converts via: Problem-first form, WhatsApp, Call

### Persona 2 — "The Contractor / Builder" (Commercial/Industrial)
- Semi-technical, may already know product names (e.g., "Fosroc Nitoproof")
- Wants product specs, packaging, technical data, and pricing on request
- Converts via: Product page → Request Quote, direct call

### Persona 3 — "The Project Manager / Procurement" (Hospitality/Infrastructure)
- Evaluates credibility, past project experience, and authorization status before engaging
- Wants to see case studies (hotel projects, Char Dham project), credentials
- Converts via: Contact form, Book Site Inspection, direct outreach after reviewing Projects/About

### Persona 4 — "Existing Customer / Referral"
- Already trusts the business; needs quick contact info and maybe a review link
- Converts via: Call, WhatsApp, testimonial/Google review page

---

## 4. Customer Journey / Conversion Funnel

```
Discovery (Google / Social / Referral)
        ↓
Landing on Website
        ↓
Identifies with a problem or product need
        ↓
Guided to a Solution / Product / Service page
        ↓
Converts: Call / WhatsApp / Form (Find My Solution, Get Quote, Book Site Inspection)
        ↓
LEAD captured (future: stored in MongoDB → CRM)
        ↓
Human follow-up: Site Inspection → Quotation → Order → Application → Completion → Review
```

The website's job ends at **qualified lead capture** and **initial trust-building**; everything after (CRM, quotation automation) is Phase 2+ per Section 11.

---

## 5. Scope

### 5.1 In Scope — Phase 1 (Production v1)
Pages:
1. Home
2. Solutions (hub) + Waterproofing, Floor Hardening, Concrete Repair (detail pages)
3. Products (hub) + Fosroc, Dr. Fixit (brand pages)
4. Projects (gallery) + individual case study template
5. About
6. Contact
7. Book Site Inspection (dedicated conversion page/flow)
8. Get Quote (form flow)
9. "Find My Solution" multi-step problem diagnosis tool (site-wide modal/flow, not just a page)

Functional features:
- Responsive, mobile-first design with sticky bottom CTA bar (mobile)
- Multi-step "Tell Us Your Problem" lead form with photo upload
- WhatsApp deep-link integration (click-to-chat with prefilled message)
- Click-to-call on mobile
- Contact form (general inquiry)
- Product pages structured for "Request Quote" (no fixed pricing)
- Project case study template (reusable for future projects)
- Basic SEO structure (meta tags, semantic HTML, local business schema markup)
- Placeholder-driven content system (clearly marked where real photos/testimonials will replace placeholders)
- Lead data captured client-side and posted to a backend endpoint (API contract defined in TRD), even if the CRM UI itself is not built yet

### 5.2 In Scope — Phase 2 (Near-term follow-up, not built now but designed for)
- Remaining Solutions sub-pages (Terrace/Roof/Basement/Bathroom/Tank Waterproofing, Crack/Honeycomb/Spalling/RCC/Structural Repair, Grouting, Protective Coatings, Sealants)
- Resources/Blog section (SEO content)
- Full Services hub with individual service pages
- Testimonials page with more reviews
- Hospitality Projects (3 hotels) and Char Dham dedicated feature page

### 5.3 Out of Scope (Phase 1)
- CRM dashboard / lead management UI
- Site inspection mobile app
- Automated quotation/PDF generation
- Firebase Authentication-gated areas (no login needed for a public marketing site)
- AI chatbot / Gemini-powered assistant (architecture should allow it later)
- Payment processing

---

## 6. Functional Requirements

### 6.1 Homepage
- Hero: eyebrow, headline ("BUILT TO PROTECT WHAT YOU BUILT."), supporting copy, primary CTA (Book Site Inspection), secondary CTA (Call), tertiary CTA (WhatsApp), trust statement (8+ years)
- Trust strip (4 stat/credibility items)
- Brand marquee (Fosroc, Dr. Fixit, service keywords)
- Problem-first interactive grid (6 problem categories, each links into the "Find My Solution" flow or a Solutions detail page)
- "Find My Solution" feature CTA block
- Consult → Supply → Apply scroll-driven process section
- Solutions overview grid (8 categories, "Explore Solution" links)
- Brand section (Fosroc + Dr. Fixit cards)
- Project showcase (up to 4 initial projects)
- Experience section (8+ years, authorized distributor, sectors served)
- Services horizontal list (6 items)
- Technical approach section (Site → Requirement → System → Product → Application → Inspection)
- About teaser
- Testimonials (real reviews only; if none available at launch, section is omitted or shows "Reviews coming soon" — never fabricated)
- Local service area section (Mathura, Vrindavan, Govardhan)
- Site inspection CTA section
- Final dark CTA section with phone/email
- Footer with sitemap, contact, service areas, social

### 6.2 "Find My Solution" Multi-Step Form
Must be accessible from: homepage CTA, sticky mobile bar (optional), nav (optional), Solutions pages.

Steps and required fields:
1. Problem type (single-select, required): Water Leakage, Dampness, Terrace Leakage, Basement Leakage, Bathroom Leakage, Concrete Cracks, Concrete Damage, Floor Damage, Waterproofing, Other
2. Location of problem (single-select, required): Terrace, Basement, Bathroom, Floor, Wall, RCC Structure, Other
3. Project type (single-select, required): Residential, Commercial, Industrial, Hotel, Other
4. Contact & project info (required): Name, Phone; (optional): Location/Area text, Approximate area (sq. ft.), Description (free text)
5. Photo upload (optional, multiple files, client-side validated for type/size)

On submit: "REQUEST SITE ASSESSMENT" → payload posted to `/api/leads` (see TRD) with a `source: "find_my_solution"` tag. Confirmation screen shown; optional WhatsApp handoff ("Send us these details on WhatsApp too").

Validation:
- Phone: required, numeric, min/max length appropriate for Indian mobile numbers
- Name: required, non-empty
- Photos: optional; max file count and size enforced client-side (exact limits defined in TRD)

### 6.3 Book Site Inspection
Dedicated page/flow. Fields: Name, Phone, Email (optional), Location/Address, Project type, Preferred date/time (optional), Notes. Submits to `/api/leads` with `source: "site_inspection"`.

### 6.4 Get Quote
Can be triggered from a Product page ("Request Product Quote") or Solutions page ("Request Project Pricing"). Pre-fills product/solution context. Fields: Name, Phone, Product/Solution (auto-filled, editable), Quantity/Area estimate, Location, Notes. Submits to `/api/leads` with `source: "quote_request"`.

### 6.5 Product Pages
Each product page includes: Product Name, Brand, Category, "What is it?", "Where is it used?", Typical applications, Suitable surfaces, Available packaging, Technical information (as provided by manufacturer datasheets — no invented specs), "Request Product Quote" CTA, "Need help selecting a product?" CTA (routes to Find My Solution or Contact).

No fixed prices are displayed anywhere on the site.

### 6.6 Project Case Studies
Template fields: Project Title, Project Type, Location, Area/Scale, The Problem, Site Condition, Our Approach (numbered steps), Products/Systems Used, Application Photos, Before/After (if available), Project Result (factual, no unverified performance claims), "Book Similar Project" CTA.

Only published for projects where content has been supplied and verified by the business owner. Placeholder projects are not published.

### 6.7 Contact Page
Business name, phone, WhatsApp, email, location, service areas, embedded Google Maps, directions link, general contact form, WhatsApp CTA, call CTA.

### 6.8 Global / Cross-Cutting
- Sticky bottom CTA bar on mobile (Call Now / WhatsApp)
- Transparent navbar over hero → sticky/blurred on scroll
- WhatsApp click-to-chat links use `https://wa.me/919219792647?text=...` with context-aware prefilled messages where feasible
- All forms degrade gracefully if JS fails to submit (show clear error + fallback phone/WhatsApp)
- All lead-capturing forms must store submissions even if the CRM doesn't yet consume them (i.e., backend must persist to MongoDB from day one — see TRD)

---

## 7. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | Fast load on 3G/4G mobile networks common in Tier-2 India; Lighthouse performance score target 85+ |
| Responsiveness | Mobile-first; fully functional from 320px width up |
| Accessibility | Semantic HTML, sufficient color contrast, keyboard-navigable forms, `prefers-reduced-motion` respected |
| SEO | Server-renderable or pre-rendered meta tags per page, local business schema (JSON-LD), clean URLs, sitemap.xml, robots.txt |
| Browser support | Latest 2 versions of Chrome, Safari, Edge, Firefox; Android Chrome and iOS Safari prioritized (majority mobile traffic expected) |
| Security | Form inputs sanitized/validated server-side; file uploads type/size restricted and scanned before storage; HTTPS only |
| Data integrity | No fabricated content — projects, reviews, certifications, and claims must be sourced from the business owner or marked as placeholder |
| Maintainability | Component-based frontend (React), content structured so a non-developer can eventually update text/images via a lightweight CMS or structured JSON/config (Phase 2+) |

---

## 8. Content & Placeholder Policy

- Do not invent projects, reviews, certifications, product claims, performance guarantees, or authorization claims.
- Where real assets (photos, reviews, certificates) are not yet available, use clearly structured placeholders (e.g., labeled placeholder image blocks, "Photos coming soon") that are easy to swap later.
- Product technical information must come from actual Fosroc/Dr. Fixit datasheets supplied by the business — not fabricated specs.
- Testimonials section only publishes real customer reviews; if none are supplied at launch, the section links to "See more reviews on Google" or is hidden.

---

## 9. SEO Requirements

Primary local/high-intent keyword themes to structure content around (not to stuff):
- waterproofing contractor in Mathura / Vrindavan / Govardhan
- terrace / basement waterproofing Mathura
- construction chemical supplier Mathura
- Fosroc dealer Mathura, Dr Fixit dealer Mathura
- concrete repair contractor Mathura
- floor hardening Mathura
- construction chemical applicator Mathura

Each Solutions/Service page should contain genuinely useful, unique content (not templated keyword-stuffed copy). Educational Resources/Blog content (Phase 2) should cover terrace leakage, waterproofing basics, concrete cracks, basement leakage, concrete repair, floor hardening, product selection guidance.

Technical SEO: JSON-LD LocalBusiness schema, per-page unique title/meta description, Open Graph tags, image alt text, XML sitemap, canonical URLs.

---

## 10. Brand & Design Constraints (summary — full detail in UI/UX doc)

- Premium industrial aesthetic; avoid generic contractor template look
- Palette: warm off-white background (#F5F4F0), deep charcoal primary (#111111), technical gray secondary (#6B6B67), white cards, accent TBD from logo
- Typography: Manrope / Plus Jakarta Sans / Geist, strong heading hierarchy
- Real photography prioritized over stock; stock only as temporary, clearly replaceable placeholders
- Subtle, purposeful animation only; performance prioritized over visual flourish; `prefers-reduced-motion` respected

---

## 11. Future Roadmap (context for architecture decisions — not built in Phase 1)

| Phase | Capability |
|---|---|
| Phase 2 | Full Solutions sub-pages, Resources/Blog, Hospitality/Char Dham dedicated pages, more testimonials |
| Phase 3 | CRM dashboard (lead pipeline: New → Contacted → Site Visit → Quotation → Negotiation → Order Confirmed → Application → Completed → Payment → Review), Firebase Auth for internal staff login |
| Phase 4 | Mobile-first Site Inspection form/app feeding directly into CRM |
| Phase 5 | Quotation engine (products → quantity → rate → application cost → transportation → GST → total → PDF → WhatsApp/Email) |
| Phase 6 | AI assistance (FastAPI + Gemini): lead qualification, problem classification from photos/descriptions, FAQ answering, product discovery, lead/inspection summaries, draft quotations, follow-up messages. AI does not make final structural/chemical engineering decisions — human + manufacturer guidance remains authoritative. |

The Phase 1 website's data model and API contracts (see TRD and Backend Schema) are designed so leads captured today can be ingested directly into the Phase 3 CRM without re-architecture.

---

## 12. Assumptions & Open Items

- Company logo not yet finalized → accent color is provisional until logo is supplied
- Real project photography, testimonials, and certificates to be supplied progressively; placeholders used until then
- Exact hotel project names/Char Dham project details to be confirmed for public disclosure before publishing
- Pricing is never displayed; all pricing is quote-on-request
- No existing analytics/CRM system to migrate from

---

## 13. Approval

This PRD should be reviewed and confirmed by the business owner (Shri Siddhi Vinayak) before frontend build begins, particularly Sections 5 (Scope) and 8 (Content Policy).
