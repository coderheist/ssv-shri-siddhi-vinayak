# Technical Requirements Document (TRD)
## Shri Siddhi Vinayak — Website & Lead Generation Platform

**Version:** 1.0
**Companion to:** PRD.md, Backend-Schema.md, UI-UX-Design.md

---

## 1. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| Frontend framework | React + Vite | JavaScript/JSX only — **no TypeScript** unless explicitly requested |
| Styling | Tailwind CSS | Utility-first; design tokens defined in `tailwind.config.js` per UI/UX doc |
| Backend | Node.js + Express | REST API; structured for future CRM endpoints |
| Database | MongoDB Atlas | Document store for leads, products, projects, testimonials |
| Authentication | Firebase Authentication | Not needed for Phase 1 public site; reserved for future CRM/admin login |
| AI (future) | FastAPI + Gemini API | Separate microservice, not part of Phase 1 |
| Image/object storage (future) | Cloudinary or equivalent | Phase 1 may use static/optimized assets in-repo or a basic upload endpoint; migrate to Cloudinary when CRM/photo volume grows |
| Hosting (recommended) | Static frontend (Vercel/Netlify-style) + Node API host (Render/Railway-style) + MongoDB Atlas | Exact provider left to business preference; architecture is host-agnostic |

### 1.1 Guiding Principles
- Avoid unnecessary libraries/dependencies; avoid overengineering
- Component-based, reusable architecture
- Clean separation of concerns: presentation (React components) vs. content data (structured JSON/config) vs. API layer
- Every lead-capturing form must hit a real backend endpoint from day one (even before a CRM UI exists) so no lead data is ever lost
- Code structured so CRM, quotation engine, and AI layer can be added without rewriting the frontend or lead schema

---

## 2. System Architecture

```
┌─────────────────────────┐
│   React + Vite Frontend │  (marketing site + lead forms)
│   Tailwind CSS           │
└────────────┬─────────────┘
             │ REST (JSON over HTTPS)
             ▼
┌─────────────────────────┐
│  Node.js + Express API   │  (/api/leads, /api/contact,
│                           │   /api/products, /api/projects)
└────────────┬─────────────┘
             │
             ▼
┌─────────────────────────┐
│      MongoDB Atlas        │  (leads, products, projects,
│                           │   testimonials, inspections*)
└─────────────────────────┘

* inspections collection reserved for Phase 4

Future additions (not built in Phase 1):
┌─────────────────────────┐      ┌──────────────────────┐
│  CRM Dashboard (React)   │◄────►│ Firebase Auth (staff) │
└─────────────────────────┘      └──────────────────────┘
┌─────────────────────────┐
│ FastAPI + Gemini service │  (lead qualification, summaries,
│                           │   product discovery assistant)
└─────────────────────────┘
```

### 2.1 Frontend Structure

```
/src
  /assets            (logos, placeholder images, icons)
  /components
    /layout           Navbar, Footer, StickyMobileBar, Layout
    /ui                Button, Card, Badge, FormField, Modal, Stepper
    /sections          Hero, TrustStrip, BrandMarquee, ProblemGrid,
                        FindMySolutionCTA, ProcessScroll, SolutionsGrid,
                        BrandSection, ProjectShowcase, ExperienceSection,
                        ServicesList, TechnicalApproach, Testimonials,
                        ServiceAreaSection, CTASection, ContactBlock
    /forms             FindMySolutionForm (multi-step), SiteInspectionForm,
                        QuoteRequestForm, ContactForm
  /pages
    Home.jsx
    Solutions/ (SolutionsHub, Waterproofing, FloorHardening, ConcreteRepair)
    Products/ (ProductsHub, Fosroc, DrFixit, ProductDetail)
    Projects/ (ProjectsGallery, ProjectCaseStudy)
    About.jsx
    Contact.jsx
    BookSiteInspection.jsx
    GetQuote.jsx
  /data               (structured JSON/config: solutions.js, products.js,
                        projects.js, testimonials.js — content editable
                        without touching component code)
  /hooks              (useMultiStepForm, useScrollProcess, useMediaQuery)
  /lib                (api.js — fetch wrapper, validators.js, constants.js)
  /styles             (tailwind.css, animation utilities)
  App.jsx
  main.jsx
```

### 2.2 Backend Structure

```
/server
  /src
    /routes
      leads.routes.js
      contact.routes.js
      products.routes.js     (optional: serve product data from DB vs. static JSON)
      projects.routes.js
    /controllers
      leads.controller.js
      contact.controller.js
    /models
      Lead.model.js
      Product.model.js
      Project.model.js
      Testimonial.model.js
    /middleware
      validateLead.js
      rateLimiter.js
      fileUpload.js           (multer or equivalent, size/type limits)
      errorHandler.js
    /config
      db.js                   (MongoDB connection)
      env.js
    app.js
    server.js
  package.json
```

---

## 3. API Contract (Phase 1)

All endpoints return JSON. Base path: `/api`.

### 3.1 `POST /api/leads`
Creates a lead from any of the site's lead-capturing forms.

**Request body:**
```json
{
  "source": "find_my_solution | site_inspection | quote_request | contact_form",
  "name": "string (required)",
  "phone": "string (required, Indian mobile format)",
  "email": "string (optional)",
  "problemType": "string (optional, from Find My Solution)",
  "problemLocation": "string (optional)",
  "projectType": "residential | commercial | industrial | hotel | other (optional)",
  "location": "string (optional, free text address/area)",
  "approximateArea": "string (optional)",
  "description": "string (optional)",
  "productContext": "string (optional, for quote requests)",
  "preferredDate": "string (optional, ISO date, for site inspection)",
  "photos": ["url or file reference (optional, multiple)"],
  "utm": {
    "source": "string (optional)",
    "medium": "string (optional)",
    "campaign": "string (optional)"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "leadId": "mongo-object-id",
  "message": "Lead captured successfully"
}
```

**Validation errors (400):** field-level messages returned; frontend must map these back to the relevant form step.

### 3.2 `POST /api/leads/:id/photos`
Handles multipart photo upload separately if not embedding base64 in the main payload (recommended for performance). Accepts up to N files (limit defined in Section 5), validates MIME type (jpeg/png/webp) and size (e.g., 5MB per file — confirm with business before final build), stores to disk/Cloudinary, and appends URLs to the lead document.

### 3.3 `POST /api/contact`
General contact form submission. Same underlying `Lead` model with `source: "contact_form"`, simplified field set (name, phone/email, message).

### 3.4 `GET /api/products` / `GET /api/products/:slug`
Serves product catalog data (brand, category, description, applications, packaging, technical info). Phase 1 may source this from static `/data/products.js` in the frontend instead of the DB; the endpoint is defined here so it can be swapped in without changing frontend consumption code.

### 3.5 `GET /api/projects` / `GET /api/projects/:slug`
Serves project case study data. Same static-vs-DB flexibility as products.

### 3.6 `GET /api/testimonials`
Serves published testimonials only (`published: true`).

### 3.7 Future (not implemented Phase 1, contract reserved)
- `GET/PATCH /api/leads/:id` (CRM lead management)
- `POST /api/inspections`
- `POST /api/quotations`
- `POST /api/ai/classify-problem` (Gemini-backed)

---

## 4. Data Flow — Lead Capture

```
User completes form (client-side validation)
        ↓
Frontend POST /api/leads (JSON, or multipart if photos included directly)
        ↓
Express middleware: validateLead → rateLimiter
        ↓
Controller creates Lead document in MongoDB (status: "new")
        ↓
Response to frontend → confirmation screen
        ↓
(Optional Phase 1 enhancement) Notification: email or WhatsApp Business API
  alert to business owner on new lead — evaluate feasibility/cost before commit
        ↓
(Phase 3) CRM dashboard reads Lead collection, staff updates status through pipeline
```

---

## 5. Form Validation Rules

| Field | Rule |
|---|---|
| Name | Required, 2–100 chars |
| Phone | Required, 10-digit Indian mobile pattern (optionally with +91), server-side regex validation |
| Email | Optional, standard email format validation when present |
| Problem type / location / project type | Required where applicable to the specific form, must match allowed enum values |
| Description | Optional, max length cap (e.g., 1000 chars) to prevent abuse |
| Photos | Optional; max file count (suggested 5–8) and max size per file (suggested 5MB); accepted types: jpg, jpeg, png, webp |
| All forms | Basic honeypot or rate-limiting to reduce spam; no CAPTCHA friction unless spam becomes a real problem |

---

## 6. SEO & Rendering Strategy

- Vite + React is a client-rendered SPA by default; for SEO-critical marketing pages, evaluate one of:
  - **Pre-rendering** key public routes at build time (e.g., via `vite-plugin-ssr`/`vite-react-ssg` or a static prerender step) so crawlers and social previews see full HTML, **or**
  - Migrating the marketing shell to a lightweight SSR/SSG framework later if organic SEO underperforms
- Phase 1 minimum requirement regardless of rendering approach: every route must have correct `<title>`, meta description, Open Graph tags, and JSON-LD `LocalBusiness` schema injected (via `react-helmet`-style head management or equivalent) at build/render time — not left blank for the SPA shell.
- `sitemap.xml` and `robots.txt` generated as static assets, updated when new pages are added.

---

## 7. Performance Requirements

- Images: served in modern formats (WebP/AVIF with fallback), responsive `srcset`, lazy-loaded below the fold
- Code-splitting per route (React lazy + Suspense) so Home doesn't load Product/Project page bundles upfront
- Fonts: self-hosted or Google Fonts with `font-display: swap`
- Animations implemented with CSS transforms/opacity (GPU-friendly) and `IntersectionObserver` for scroll-triggered reveals rather than heavy JS animation libraries where avoidable
- Respect `prefers-reduced-motion` media query — disable non-essential motion
- Target Lighthouse Performance ≥ 85 on mobile, Accessibility ≥ 90, SEO ≥ 90

---

## 8. Security Requirements

- HTTPS enforced everywhere
- Server-side validation/sanitization of all form inputs (never trust client validation alone)
- File upload restrictions: MIME-type allowlist, size caps, filename sanitization, storage outside of publicly executable paths
- Rate limiting on `/api/leads` and `/api/contact` to mitigate spam/bot abuse
- Environment variables (DB connection strings, future API keys) never committed to source control (`.env` + `.gitignore`)
- CORS configured to only allow the production frontend origin (plus localhost in dev)
- MongoDB Atlas access restricted by IP allowlist / VPC peering where the hosting provider supports it

---

## 9. Environments

| Environment | Purpose |
|---|---|
| Local development | `.env.local`, local or Atlas dev cluster |
| Staging (recommended) | Mirrors production for client review before go-live |
| Production | Live site, production Atlas cluster, production API keys (when AI/Cloudinary added later) |

---

## 10. Deployment & CI (recommended, lightweight)

- Frontend: build via Vite (`npm run build`) → deploy static output to a static host / CDN
- Backend: deploy Node/Express app to a Node-friendly host with environment variables configured
- Basic CI: lint + build check on push (GitHub Actions or equivalent) before deploy; can start manual and formalize later
- No unnecessary DevOps complexity for Phase 1 — prioritize simplicity and reliability over sophisticated pipelines

---

## 11. Extensibility Notes for Future Phases

- **CRM (Phase 3):** The `Lead` model already includes `status`, `assignedTo`, `nextFollowUp`, and `notes` fields (see Backend Schema) even though no UI consumes them yet — this avoids a breaking schema migration later.
- **Firebase Auth (Phase 3):** Reserve `/admin` or `/crm` route namespace and an `authMiddleware.js` stub in the backend; do not build until needed.
- **Quotation engine (Phase 5):** `Quotation` model defined in Backend Schema as a forward-looking reference; not implemented in Phase 1 API.
- **AI service (Phase 6):** Designed as a separate FastAPI microservice consuming the same MongoDB (read access to leads/products) rather than being embedded in the Express app, to keep concerns isolated and allow independent scaling/deployment.

---

## 12. Testing Requirements (Phase 1 minimum)

- Manual QA checklist across breakpoints (mobile 320–428px, tablet 768px, desktop 1024px+)
- Form validation testing (required fields, invalid phone/email, file size/type limits)
- Cross-browser smoke test (Chrome, Safari, Firefox, Edge; iOS Safari + Android Chrome specifically)
- Lighthouse audit on Home, a Solutions page, a Product page, and Contact before launch
- API integration test for `/api/leads` (happy path + validation failure path)
