# UI/UX Design Specification
## Shri Siddhi Vinayak — Frontend Design System & Page Blueprints

**Companion to:** PRD.md, TRD.md

---

## 1. Design Principles

1. **Premium industrial, not "local contractor."** Engineering-grade visual language: restrained color, strong type hierarchy, real photography, generous whitespace.
2. **Problem-first UX.** Every path on the site should let a non-technical visitor describe their *problem*, not force them to know a *product name*.
3. **No dead ends.** Every page ends in a conversion action (Book Site Inspection, Get Quote, WhatsApp, Call, Talk to an Expert).
4. **Subtle motion, real performance.** Animation supports comprehension (scroll storytelling, reveals) — it never replaces content or slows load.
5. **Mobile-first.** The majority of inbound traffic (phone-call-driven business, local search) will be mobile; design mobile layouts first, then scale up.

---

## 2. Visual Design System

### 2.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#F5F4F0` | Page background (warm off-white) |
| `--color-primary` | `#111111` | Headlines, primary text, dark sections, primary buttons |
| `--color-secondary` | `#6B6B67` | Body copy, secondary text, technical gray labels |
| `--color-card` | `#FFFFFF` | Card surfaces |
| `--color-accent` | *TBD from logo* | CTAs, active states, highlights — provisional accent: a construction-industrial tone (e.g., safety-adjacent but muted, not cheap yellow/orange) until logo is finalized |
| `--color-border` | `#E4E2DC` | Hairline borders, dividers |
| `--color-dark-section-bg` | `#111111` | Final CTA section, footer |
| `--color-dark-section-text` | `#F5F4F0` | Text on dark sections |

**Explicitly avoid:** bright/cheap yellow-orange combinations, gradients as primary decoration, more than one accent color, saturated primary colors typical of generic contractor templates.

### 2.2 Typography

- **Font family:** Manrope (primary recommendation), fallback Plus Jakarta Sans or Geist, system-ui fallback
- **Scale (desktop / mobile):**
  - Display/H1: 64–80px / 36–44px, weight 700–800, tight letter-spacing, uppercase optional for hero headline
  - H2 (section headline): 40–48px / 28–32px, weight 700
  - H3 (card/subsection): 22–28px / 20–22px, weight 600
  - Body: 16–18px / 15–16px, weight 400–500, line-height 1.6
  - Eyebrow/label: 12–13px, weight 600, letter-spacing 0.08–0.12em, uppercase, color secondary or accent
- **Hierarchy rule:** Only one H1 per page; headlines are large, bold, and short (per PRD copy examples like "BUILT TO PROTECT WHAT YOU BUILT.")

### 2.3 Spacing & Grid

- 8px base spacing unit (Tailwind default scale)
- Max content width: ~1280–1440px desktop container, with generous side padding (min 24px mobile, 64–96px desktop)
- Section vertical rhythm: 96–140px desktop, 56–72px mobile between major sections
- 12-column grid desktop; single-column stacked mobile

### 2.4 Components (design tokens)

| Component | Style notes |
|---|---|
| Primary button | Solid `--color-primary` bg, `--color-bg` text, sharp or minimally-rounded corners (2–4px), uppercase label, small arrow icon on hover-shift |
| Secondary button | Outline (1px `--color-primary` border), transparent bg, fills on hover |
| Accent button (CTA) | Uses `--color-accent`, reserved for the single most important action per section (avoid overusing accent color) |
| Card | White bg, 1px hairline border or subtle shadow (avoid heavy drop shadows), consistent padding (24–32px), number/label eyebrow at top |
| Nav (transparent) | Over hero: transparent bg, white/light text |
| Nav (sticky) | On scroll: `--color-bg` at ~90% opacity + blur, `--color-primary` text, subtle bottom border |
| Form fields | Minimal underline or bordered inputs, clear focus state using accent color, generous touch targets (min 44px height) |
| Stepper (multi-step form) | Numbered steps with progress indicator, back/next controls, current step highlighted in accent |

---

## 3. Photography Guidelines

- Real site/application/team photography prioritized (per PRD Section 6)
- Where unavailable at launch: use clearly structured placeholder blocks (e.g., a labeled gray/off-white frame with a small caption like "Project photo — to be added") rather than generic stock construction imagery filling the whole design
- Hero image: large, real project/application photo, subtle 1.05→1.0 scale reveal on load
- Project gallery: asymmetrical layout (varying card sizes) to avoid a "cheap product grid" feel
- Before/after: side-by-side or slider treatment on case study pages

---

## 4. Animation System

| Context | Behavior |
|---|---|
| Page load (hero) | Sequential reveal: headline (fade+slide up) → supporting text → CTAs → hero image (fade+scale 1.05→1.0) → floating info card (fade in), staggered ~80–150ms apart |
| Cards (Problem grid, Solutions grid) | On hover: slight upward/lateral translate (4–8px), image reveal or zoom (scale 1.0→1.05), arrow icon translates right, border/background color transition — all under 250ms ease-out |
| Project gallery | Subtle parallax on scroll (transform only, GPU-friendly), image reveal on enter viewport via `IntersectionObserver` |
| Numbers (stats) | Animated count-up when scrolled into view (8+ years, etc.) — trigger once, do not repeat on re-scroll |
| Navigation | Transparent → solid/blurred transition tied to scroll position (threshold ~80–120px) |
| Consult→Supply→Apply process | Sticky left-side labels, right-side image swaps synced to scroll progress within the section (scroll-driven storytelling, not scroll-jacking) |
| Global rule | All motion respects `prefers-reduced-motion: reduce` — reveals become instant/opacity-only; no parallax or scale animation when set |
| Cursor micro-interaction (desktop only) | Optional custom cursor state change (dot → ring, or small "View" label) when hovering interactive cards/images, reinforcing that project photos and product cards are clickable |
| Marquee (brand/service strip) | Continuous, slow, linear-speed horizontal scroll (CSS transform, not JS-driven), pauses on hover/focus |
| Modal / Stepper transitions (Find My Solution) | Step changes: outgoing step fades+slides out (~150ms), incoming step fades+slides in (~200ms), progress indicator animates fill rather than snapping |
| Page/route transitions | Lightweight fade (150–200ms) between routes — avoid full-screen wipes or heavy transition libraries that delay content |

**Explicitly avoid:** scroll-jacking that traps the user, excessive simultaneous animations, decorative animation with no comprehension purpose.

---

## 4A. 3D & Immersive Elements

3D is used **sparingly and purposefully** — to reinforce the "premium engineering company" positioning, not as decoration. Every 3D element must have a static fallback so performance and accessibility are never compromised on lower-end mobile devices, which make up the majority of expected traffic.

### 4A.1 Where 3D Adds Value

| Placement | Concept | Rationale |
|---|---|---|
| Hero background (optional, desktop only) | Slow-rotating abstract 3D form — e.g., an extruded cross-section of a protected concrete slab/wall (layered waterproofing membrane, substrate, coating) rendered as a subtle low-poly or line-art 3D object behind/beside the headline | Visually communicates "protection system" without stock imagery; reinforces technical credibility |
| "Technical Approach" section (Site → Requirement → System → Product → Application → Inspection) | Interactive 3D or pseudo-3D exploded diagram — layers separate slightly as the user scrolls or hovers, showing how a waterproofing/repair system is built up | Turns a static process list into something that *looks* engineered |
| Consult → Supply → Apply scroll section | Optional: a simple 3D object (e.g., a stylized material canister/tool) that rotates or transforms subtly as each stage becomes active, synced to scroll progress | Adds premium motion to an already-planned scroll-driven section without adding a new section |
| Product detail page (Phase 2 candidate) | 360°-style product spin (image-sequence based, not full WebGL) for hero product shots, if enough product photography is available | Common in premium product UX; low technical cost via image sequence rather than true 3D |
| Char Dham / featured project section | Subtle 3D parallax/tilt on the hero project image (mouse-move or gyroscope-based tilt within a bounded range) rather than a full 3D model | Cheap, high-impact way to make a flagship project feel premium |

### 4A.2 What to Avoid

- Full 3D product models of chemical packaging (no CAD assets exist; do not fabricate)
- Heavy WebGL scenes that block first paint or tank mobile performance
- 3D used on more than 1–2 sections per page — restraint keeps it feeling premium rather than gimmicky
- Any 3D element without a tested fallback on mid/low-tier Android devices common in Tier-2 India

### 4A.3 Technical Approach for 3D

- **Library:** `three.js` (via React Three Fiber if the team prefers a declarative React API) for true 3D elements; reserve for desktop/tablet viewports only where feasible
- **Lightweight alternative (preferred default):** CSS 3D transforms (`perspective`, `rotateX/Y`, `translateZ`) for card tilts, exploded-diagram layers, and hover depth effects — no WebGL dependency, far cheaper on mobile, and sufficient for most of the effects described above
- **Image-sequence "fake 3D"** (a series of pre-rendered/photographed frames swapped on scroll or drag) is the recommended approach for any product-spin or hero-object effect, since it avoids shipping a 3D engine at all
- **Loading strategy:** any true WebGL/three.js scene must be code-split and lazy-loaded only when its section scrolls into view, with a static image/illustration shown until it's ready
- **Fallback rule:** if `prefers-reduced-motion` is set, or on low-memory/low-end devices (feature-detect via `navigator.deviceMemory` or connection type where available), replace the 3D element with its static equivalent image — never leave a blank space
- **Mobile default:** CSS-3D tilt/parallax only; skip WebGL 3D scenes on mobile entirely unless performance testing proves otherwise

### 4A.4 Priority

3D/immersive elements are a **visual enhancement layer**, sequenced after the core Phase 1 build (Sections 5–9 of this document) is functional, responsive, and fast. Recommended build order: ship the site with the CSS-3D tilt effects and image-sequence techniques first (cheap, safe); evaluate a true three.js hero object only once real performance budgets on target devices are confirmed.

---

## 5. Page-by-Page UX Blueprints

### 5.1 Homepage (see PRD Section 8 for full copy/content spec)
Layout order: Nav → Hero (with floating info card) → Trust Strip → Brand Marquee → Problem-First Grid → Find My Solution CTA → Consult/Supply/Apply scroll section → Solutions Grid → Brand Section (Fosroc/Dr. Fixit) → Project Showcase → Experience Section → Services List → Technical Approach → About Teaser → Testimonials → Service Area → Site Inspection CTA → Final Dark CTA → Footer.

UX notes:
- Hero must load fast — hero image should be optimized/preloaded; text renders before image finishes loading (no layout shift)
- Problem-first grid is the primary top-of-funnel interaction — each card should visibly signal interactivity (cursor, hover state) and lead either directly into the Find My Solution flow (pre-filling Step 1 with that problem type) or to the relevant Solutions detail page
- Floating info card over hero must not obscure key hero copy on smaller desktop breakpoints; hidden or repositioned below image on mobile

### 5.2 Find My Solution (multi-step flow)
UX pattern: modal or full-screen takeover (mobile) triggered from multiple entry points across the site.
- Progress indicator showing 5 steps
- Each step: single clear question, large tappable option cards (not tiny radio buttons) for steps 1–3
- Step 4: standard form fields, phone field uses numeric keypad on mobile (`inputmode="tel"`)
- Step 5: drag-and-drop/tap-to-upload photo picker with thumbnail previews and remove option; clearly marked optional
- Back navigation available at every step; entered data persists if user goes back
- Final confirmation screen: clear "what happens next" messaging (e.g., "Our team will review your details and contact you shortly") + WhatsApp/Call fallback in case of urgency

### 5.3 Solutions Hub & Detail Pages (Waterproofing, Floor Hardening, Concrete Repair)
- Hub: grid of solution categories (per PRD Section 17), each card → detail page
- Detail page structure: Headline/intro → sub-types (e.g., under Waterproofing: Terrace, Roof, Basement, Bathroom, Tank) → "how we approach this problem" (Consult/Supply/Apply reinforced) → relevant products (linking into Products section) → relevant project examples (if available) → CTA (Book Site Inspection / Get Quote)

### 5.4 Products Hub, Fosroc, Dr. Fixit, Product Detail
- Hub: two large brand entry cards (Fosroc, Dr. Fixit) + category filter (optional, keep simple in Phase 1)
- Brand page: brand intro, category list, product cards (name, category, short description, "View Product")
- Product detail: structured per PRD Section 19 fields; no price anywhere; two clear CTAs ("Request Product Quote" primary, "Need help selecting a product?" secondary linking to Find My Solution/Contact)

### 5.5 Projects Gallery & Case Study
- Gallery: asymmetrical grid, initial 4 featured projects (3 hotel + Char Dham), filter by type (Residential/Commercial/Industrial/Hospitality/Major) optional in Phase 1 if project count is small
- Case study: long-form structured page per PRD Section 21; ends in "Book Similar Project" CTA
- Char Dham project gets elevated visual treatment on homepage (large feature block) and its own case study page

### 5.6 About
- Company story, 8+ years, Fosroc/Dr. Fixit authorization, team, credentials, sectors served
- Ends in dual CTA: Book Site Inspection + Contact

### 5.7 Contact
- Left/right (desktop) or stacked (mobile): contact details + map on one side, form on the other
- Map embed (Google Maps), directions link, WhatsApp and call buttons prominent above the fold

### 5.8 Book Site Inspection / Get Quote
- Simpler single-page forms (not multi-step) since intent is already high (user has actively chosen this action)
- Same visual language as Find My Solution steps (large fields, clear labels, mobile-optimized inputs)

---

## 6. Mobile-Specific UX

- **Sticky bottom bar:** two-button split — "CALL NOW [phone]" / "WHATSAPP CONTACT US" — persists across all pages except possibly within the Find My Solution full-screen flow (where its own step navigation takes priority)
- Simple, collapsible hamburger nav; primary CTA ("Get Quote" or "Book Site Inspection") remains visible/accessible even when nav is collapsed
- Forms: large touch targets, minimal typing (favor single-select tappable cards over dropdowns for steps 1–3 of Find My Solution), numeric keypad for phone fields
- Images: served at appropriately reduced sizes/resolutions for mobile bandwidth
- Avoid hover-dependent interactions (all hover effects must have a functional tap/click equivalent on touch devices)

---

## 7. Navigation Structure

**Desktop nav:** Logo/wordmark — Solutions · Products · Projects · Services · About · Resources — WhatsApp icon — "GET QUOTE" button (accent, prominent)

**Behavior:** Transparent over hero (light text/icons) → transitions to solid/blurred `--color-bg` background with dark text once scrolled past hero (per Section 2.4 / Section 4)

**Mobile nav:** Hamburger menu revealing full-screen or slide-in panel with same links; sticky bottom CTA bar remains the primary conversion path rather than relying on the nav's "Get Quote" button.

---

## 8. Accessibility Checklist

- Color contrast: body text on `--color-bg` and `--color-card` must meet WCAG AA (4.5:1) — verify accent color choice against this once logo is finalized
- All interactive elements reachable and operable via keyboard (forms, modal/stepper, nav)
- Form fields have associated `<label>` elements (not placeholder-only labeling)
- Images have descriptive `alt` text (project/application photos especially — describe the work shown, not just "image")
- Motion respects `prefers-reduced-motion`
- Sufficient touch target size (min 44×44px) throughout mobile UI, including sticky bar buttons

---

## 9. Component Inventory (for frontend build reference)

```
Layout:        Navbar, Footer, StickyMobileBar, PageContainer
UI primitives: Button (primary/secondary/accent), Badge, Card, Divider,
               IconLabel, FormField (text/tel/select/textarea/file),
               Modal, Stepper, ProgressDots, Accordion (FAQs, Resources)
Sections:      Hero, FloatingInfoCard, TrustStrip, BrandMarquee,
               ProblemFirstGrid, FindMySolutionCTA, ProcessScroll
               (Consult/Supply/Apply), SolutionsGrid, BrandSection,
               ProjectShowcase, ProjectCard, ExperienceStats,
               ServicesList, TechnicalApproachDiagram, TestimonialCard,
               ServiceAreaSection, SiteInspectionCTA, FinalDarkCTA
Forms:         FindMySolutionForm (5-step), SiteInspectionForm,
               QuoteRequestForm, ContactForm, PhotoUploadField
Page templates: SolutionDetailTemplate, ProductDetailTemplate,
               ProjectCaseStudyTemplate
3D/Immersive:  HeroObject3D (lazy-loaded, WebGL, desktop-only, with static
               fallback), ExplodedDiagram (CSS-3D layered system, used in
               Technical Approach section), TiltImage (CSS-3D mouse/gyro
               tilt, used on featured/Char Dham project imagery),
               ImageSequenceSpin (scroll/drag-driven frame swap, for future
               product-spin use)
```

This inventory maps directly to the frontend file structure defined in TRD Section 2.1, so design and engineering stay in sync as pages are built.