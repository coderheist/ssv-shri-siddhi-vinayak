# Shri Siddhi Vinayak — UI/UX Specification (as built)

Version 1.0 · Documents the website exactly as it is implemented today. Section 13 lists where it falls short and what to change. Earlier planning docs: `PRD.md`, `UI-UX-Design.md` (intent). This file is the source of truth for what ships.

---

## 1. Product summary

| | |
|---|---|
| Business | Construction-chemical supplier and applicator, Mathura, Uttar Pradesh. Authorized **Fosroc** distributor. Also supplies Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa, Bondone, microsilica, fly ash (supplied, **not** authorized). |
| Primary job of the site | Turn a worried visitor (leak, crack, damaged structure) into a lead: WhatsApp, call, quote, or site-inspection request. |
| Secondary job | Look credible next to local dealers: brands, projects, 10+ years, service areas. |
| Stack | React 18, Vite, React Router 6, Tailwind 3, three.js (one optional hero object). Express + MongoDB API. |
| Conversion actions | Find My Solution (5-step modal) · Book Site Inspection · Get Quote (pre-filled from product) · WhatsApp · Call. |

## 2. Audience

| Persona | Need | Enters through | Converts via |
|---|---|---|---|
| Homeowner with a leak | "Fix this, tell me what to do" | Google local search, WhatsApp share | Find My Solution, WhatsApp, call |
| Contractor / builder | Product names, quantities | Products page | Product card → quote |
| Project manager | Proof of experience | Projects, About | Contact, site inspection |
| Existing customer | Fast contact | Direct | Call / WhatsApp |

Traffic is mostly mobile, Tier-2 India, 4G. Mobile is the primary design target.

## 3. Information architecture

```
/                       Home
/solutions              Solutions hub (6)
  /solutions/:slug      waterproofing · concrete-repair · grouting · sealants ·
                        crack-repair-systems · tank-waterproofing
/products               Fosroc catalog: 8 categories, 23 products
/projects               8 named projects
  /projects/:slug       Project page (name + placeholder photo)
/about
/contact                WhatsApp query card, direct details, map
/book-site-inspection   Form + what-happens-next
/get-quote              Form + what-happens-next (?product=Name pre-fills)
*                       404 (noindex)
```

Global navigation: Solutions · Products · Projects · About · Contact, plus WhatsApp text link and **Get Quote** button. Mobile: hamburger menu + sticky bottom bar (Call Now / WhatsApp).

## 4. Design tokens

### 4.1 Colour

| Token | Hex | Use |
|---|---|---|
| `bg` | `#F3EFE7` | Page background (warm off-white) |
| `card` | `#FFFFFF` | Cards, inputs, alternate sections |
| `primary` | `#16233D` | Headings, dark bands, PageHeader, primary buttons |
| `dark` | `#101A2C` | Footer, dark sections |
| `secondary` | `#6E6A61` | Body copy, labels |
| `accent` | `#C1502C` | CTAs, links, card top-rule, focus ring |
| `accent-light` | `#E08A63` | Eyebrows on dark |
| `border` | `#E3DFD3` | Card and divider lines |
| `dark-text` | `#F3EFE7` | Text on dark |
| error | `text-red-600` | Field errors |

Contrast: white on `primary`, `bg` on `accent` (≈4.5:1), `primary` on `bg` all pass AA for body-size text. `secondary/60` marquee text is decorative only.

### 4.2 Typography

Single family: **Manrope** (400, 500, 600, 700, 800), `font-display: swap`. Fallback Plus Jakarta Sans → system-ui.

| Role | Size | Weight | Notes |
|---|---|---|---|
| Hero H1 | 48 px mobile / 72 px md | 800 | line-height 1.05, tracking-tight |
| Page H1 (PageHeader) | 36 / 48 px | 800 | max-width 2xl, line-height 1.1 |
| Section H2 | 30 / 36 px | 700 | max-width xl |
| Card title | 18–24 px | 600–700 | |
| Body large | 18–20 px | 400 | Hero and header supporting copy, line-height relaxed |
| Body | 16 px | 400 | `secondary` colour |
| Eyebrow / label | 12 px | 600 | UPPERCASE, tracking 0.1–0.15em |
| Button | 14 px | 600 | UPPERCASE, tracking-wide |

### 4.3 Spacing, shape, elevation

- Container: max 1440 px, side padding 24 px (mobile) / 64 px (md+).
- Section padding: 64 px mobile / 112 px md+ (`Section`).
- Grid gaps: 24 px cards, 40–64 px between text/visual halves.
- Radius: `rounded-sm` (2 px) for buttons, cards, inputs; full pill for badges.
- Borders over shadows: 1 px `border`. Hover-lift cards add `shadow-lg` and 4 px rise.
- Card accent: 2 px `accent` top border on catalog and solution cards.

### 4.4 Breakpoints (Tailwind defaults)

`sm 640` · `md 768` (nav switches, 2–3 column grids, sticky bar hides) · `lg 1024` (4-column product grid, 3D hero object allowed).

## 5. Layout patterns

| Pattern | Spec |
|---|---|
| **Navbar** | Fixed, 80 px tall, z-40. **Home:** transparent with white text until 100 px scroll, then `bg/90` + blur + bottom border. **All other routes:** solid from first paint (they open on a light page). |
| **Hero (Home)** | min-height 92 vh, left-aligned text column max 672 px on a solid navy scrim covering the left ~54 %, fading to the photo on the right. Photo: applicator on rooftop, zoomed and darkened so the photo's own baked-in text is not legible. |
| **PageHeader (inner pages)** | Full-width `primary` band, top padding 144–176 px (clears fixed nav), eyebrow + H1 + optional description. |
| **Two-column form pages** | Form left, numbered "what happens next" list right; stacks on mobile. |
| **Card grids** | 1 col mobile → 2 (`sm`) → 3 or 4. Products: 1/2/4. Solutions: 1/3. |
| **Section rhythm (Home)** | Alternates `bg` → white → dark → white to separate chapters. |
| **Footer** | 4 columns (About, Sitemap, Contact, Service areas); single column on mobile, links padded to 44 px tap height. |

## 6. Component specification

| Component | Variants / states | Behaviour |
|---|---|---|
| **Button** | `primary` (navy fill), `secondary` (outline), `accent` (terracotta), `ghost` (outline on dark) | Renders `<Link>`, `<a>` or `<button>`. Primary/accent show a `→` that nudges 4 px right on hover. Min tap height ≈ 46 px. |
| **Card** | default, `hoverLift` | White, 1 px border; hover: -4 px, shadow, darker border. |
| **Badge** | — | Pill, uppercase 12 px, border only. Used for solution sub-types. |
| **Eyebrow** | — | Uppercase 12 px label above headings. |
| **NumberedItem** | — | `01`-style counter + title + text; fades up on scroll-in. Only used for real sequences (process, steps). |
| **CountUp** | — | Counts from 0 once when in view, 1.2 s; static if reduced motion. |
| **Section** | `dark` | Wrapper with standard padding and container. |
| **PageHeader** | eyebrow, title, description | See layout. |
| **Placeholder** | aspect ratio prop | Grey block "Photo coming soon". Used for project photos. |
| **Modal** | — | Full-screen on mobile, centred 672 px dialog on `sm+`. Esc closes, body scroll locked, 44 px close button, `role=dialog aria-modal`. |
| **Stepper** | total, current | Progress dots for multi-step form. |
| **FormField** (Text, Textarea, Select, OptionCards) | default, error | 44 px min height, visible label, 2 px accent focus ring, inline red error text. |
| **PhotoUploadField** | — | Tap-to-add, up to 6 photos, JPG/PNG/WebP, 5 MB each, thumbnails with remove button. |
| **StickyMobileBar** | — | Mobile only, fixed bottom, 56 px, Call Now (navy) + WhatsApp (accent). Page gets 64 px bottom padding. |
| **BrandMarquee** | — | Looping brand-name ticker, pauses on hover/focus. |
| **SEO** | — | Per-page title, description, canonical, OG/Twitter, robots, LocalBusiness JSON-LD. |

## 7. Page specifications

### 7.1 Home (order top to bottom)

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Hero | Eyebrow "Authorized Fosroc Distributor · Mathura", H1 "Waterproofing that actually stops the leak.", brand list paragraph, CTAs **Find My Solution** + **Book Free Site Inspection** | State offer, start conversion |
| 2 | Brand marquee | Fosroc, Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa, Bondone | Brand credibility |
| 3 | Trust strip | 10+ years · 8+ projects delivered · 3 service areas (count-up) | Proof |
| 4 | Problem grid | 6 problem cards (retaining wall & roof, basement, bathroom, cracks, pools & tanks, not sure). Each opens Find My Solution pre-filled. | Problem-first entry |
| 5 | Consult · Supply · Apply | 3 numbered steps, dark | Explain service model |
| 6 | Technical approach | 6 steps + 3D exploded layer diagram (substrate / membrane / coating) revealing labels on hover/focus | Engineering credibility |
| 7 | Solutions grid | 6 solution cards with sub-type badges | Browse services |
| 8 | Services list | Row list linking every solution | Scannable index |
| 9 | Brands | Fosroc card (links to Products) + "Other brands we supply" | Authorized vs supplied |
| 10 | Experience | "10+ years…" + project-type pills, dark | Positioning |
| 11 | Project showcase | 4 featured projects (name + placeholder photo) | Proof |
| 12 | About teaser | Two sentences + link | Trust |
| 13 | Testimonials | Empty state "Customer reviews are coming soon" | Honest placeholder |
| 14 | Service areas | Mathura, Vrindavan, Govardhan pills, dark | Local relevance |
| 15 | Closing CTA | Terracotta band → Book Free Site Inspection | Final conversion |

### 7.2 Solutions
Hub: PageHeader + 6 cards (accent top rule, name, tagline, sub-type badges). Detail: eyebrow trail, tagline as H1, intro, sub-type badges, three-step Consult/Supply/Apply, **Find My Solution** button. Unknown slug redirects to hub.

Solutions and sub-types: Waterproofing (Retaining Wall, Roof, Basement, Bathroom, Tank) · Concrete Repair (Crack Repair, Honeycomb Repair, Brick Bat Coba, Structural Repair) · Grouting (Non-Shrink, Anchor, Epoxy) · Sealants (Expansion Joint, Construction Joint, Polysulphide, Polyurethane) · Crack & Joint Systems (Epoxy Injection, Polyurethane Injection, Joint Fillers) · Tank Waterproofing (Swimming Pool, Potable, Underground, Overhead).

### 7.3 Products
PageHeader ("Genuine Fosroc products, by category") then 8 category headings, each a grid of product cards: square photo (contain, white), name, "Fosroc", "Request a quote →". Card links to `/get-quote?product=<Name>`. Categories: Admixtures · Surface Treatments · Grouts and Anchors · Concrete Repairs · Industrial Floorings · Joint Sealants · Waterproofing · Adhesives. No prices anywhere.

### 7.4 Projects
Gallery of 8 named projects (ITC Welcome Mathura, Char Dham, Hotel Shri Radha Resort, Myra Hotel, Vrindavan Orchid, Garg Brother Complex, Techman City, Gurukripa Anandham). Card = placeholder photo + name. Project page = name + placeholder. No invented details.

### 7.5 About
PageHeader (10+ years headline, authorized vs supplied brands, service areas), 3 value cards, Experience band, Service-area band, closing CTA.

### 7.6 Contact
PageHeader, left column direct details (phone, email, address, WhatsApp link), right card **Send your query on WhatsApp** (button opens WhatsApp with prefilled message), full-width embedded Google Map. No contact form.

### 7.7 Book Site Inspection / Get Quote
PageHeader, form left, three-step "what happens next" list right. Quote form pre-fills the details field when opened from a product.

### 7.8 404
Centred "404", short message, Back to Home button. `noindex`.

## 8. Key flows

**Find My Solution (modal, 5 steps)**
1. Problem type (10 options) → 2. Where (retaining wall, basement, bathroom, floor, wall, RCC, other) → 3. Project type (residential, commercial, industrial, hotel, other) → 4. Name, mobile (validated 10-digit Indian), optional email, address → 5. Optional photos (≤ 6). Submit → success screen with Call / WhatsApp. Opens from hero, problem cards, solution pages; problem cards pre-fill step 1.

**Submission:** `POST /api/leads` (JSON, or multipart when photos) → MongoDB. Sources: `find_my_solution`, `site_inspection`, `get_quote`. Rate limited (10 per 15 min per IP). Errors show inline text plus fallback call/WhatsApp.

**Product → quote:** product card → `/get-quote?product=Nitoproof` → details field reads "I need a quote for Nitoproof."

## 9. Motion

| Motion | Spec | Purpose |
|---|---|---|
| Hero entrance | 4 staggered rise-ins, 0.7 s, delays 0.05 / 0.2 / 0.35 / 0.5 s | One orchestrated arrival |
| Hero photo drift | 20 s slow scale 1 → 1.06, alternate | Life without distraction |
| Route change | 120 ms fade out, 150 ms fade in | Continuity |
| Scroll reveal | Numbered items fade + rise 16 px, 500 ms, once | Sequence emphasis |
| Count-up | 1.2 s once | Stats |
| Marquee | 30 s linear loop, pauses on hover/focus | Ticker |
| Card hover | -4 px, shadow, 200 ms | Affordance |
| Button arrow | +4 px on hover | Direction |
| Exploded layers | 0.5 s, staggered, hover/focus | Explains layered system |
| 3D hero object | three.js, lazy-loaded, desktop only, skipped on low-memory devices | Optional enhancement (currently invisible under the scrim on most screens) |

Reduced motion: a global rule floors all animation and transition durations; count-up shows final value; video is not rendered.

## 10. Responsive behaviour

- Mobile first, verified at 375 px: no horizontal scroll on any route.
- Nav collapses to hamburger below 768 px; sticky Call/WhatsApp bar replaces the header CTAs.
- Multi-column grids collapse to one column; product grid goes 1 → 2 → 4.
- Modal becomes full screen on mobile.
- Tap targets ≥ 44 px for buttons, form fields, nav, footer links.
- Hero text column fills width on mobile; scrim stays dark behind it.

## 11. Accessibility

Semantic landmarks (`header`, `main`, `footer`, `nav`), one `<h1>` per page, labelled form fields with visible focus ring, `aria-label` on icon buttons, `role="dialog"` + Esc on modal, decorative arrows `aria-hidden`, image `alt` on products, reduced-motion support, keyboard-focusable marquee and 3D diagram. Known gaps: modal has no focus trap; hamburger menu does not trap or restore focus; the hero paragraph is white at 70 % opacity over the photo scrim, which should be checked with a contrast tool.

## 12. SEO and local (summary)

Per-page title/description/canonical; Open Graph and Twitter tags; `HomeAndConstructionBusiness` JSON-LD with geo coordinates, 3 served cities, 6 services; geo meta tags; sitemap and robots with absolute URLs; static tags in `index.html` for non-JS crawlers; solution titles "… in Mathura". Site origin comes from `VITE_SITE_URL`. The app is client-rendered; prerendering is not implemented.

## 13. Why it feels flat, and what to change

Honest assessment of the current design, in priority order.

| # | Problem | Evidence | Recommendation |
|---|---|---|---|
| 1 | **Almost no imagery.** One hero photo; everything else is text and rectangles. Project cards are grey "Photo coming soon" blocks. | Sections 7.1, 7.4 | Add real job-site photos (before/after) for the 8 projects, a crew photo on About, and a photo band on Solutions. Highest impact. |
| 2 | **Same card everywhere.** White rectangle, 2 px radius, grey border, terracotta rule. Solutions, products, values, steps all look alike. | Sections 6, 7 | Vary the treatments: full-bleed photo cards for solutions, a compact list for the brand catalog, a large single-column layout for the Consult/Supply/Apply story. |
| 3 | **One typeface, one weight family, uppercase labels on everything.** Eyebrows, badges, buttons, nav all shouty. | Section 4.2 | Keep uppercase for buttons only; use sentence case for labels; pair Manrope with a distinct display face for H1s. |
| 4 | **Palette is safe.** Cream, white, navy, terracotta. No colour that says "waterproofing" or "Mathura". | Section 4.1 | Introduce a secondary accent (deep teal/water blue) for waterproofing content and use terracotta only for actions. |
| 5 | **Little interaction.** Motion is decorative; nothing responds to what the visitor cares about. | Section 9 | Before/after slider on projects, an interactive "where is your leak" house diagram replacing the problem grid, product filter by problem or by category. |
| 6 | **Content is thin.** Solution pages are a tagline, badges and three generic steps; project pages are a name only; no testimonials, no FAQs. | Sections 7.2, 7.4 | Add per-solution FAQs, symptoms, "how we fix it", typical duration; add a short case-study template once project details exist; collect 3–5 genuine reviews. |
| 7 | **Product photos are dealer-quality**, mixed backgrounds and one diagram. | Section 7.3 | Replace with Fosroc's official image kit; unify on a white background. |
| 8 | **Hero object and video are dormant.** The 3D object is hidden by the scrim; the video slot is empty. | Section 9 | Either add the promised construction video or remove the dead 3D code. |
| 9 | **Trust signals are text-only.** | Section 7.1 | Add the Fosroc authorization certificate image, a Google rating badge, logos of project clients where permitted. |
| 10 | **Accessibility gaps** listed in section 11. | | Add a focus trap to the modal and menu; verify hero paragraph contrast. |

## 14. Content rules

- No fabricated projects, reviews, certifications, product specs or prices (PRD §8). Only Fosroc is called "authorized".
- Tone: plain, direct, second person, sentence case body copy; verbs on buttons ("Book Free Site Inspection", "Request a quote").
- Every conversion path keeps a WhatsApp/call fallback.

## 15. Asset status

| Asset | Status |
|---|---|
| Hero photo | Supplied (`/images/hero-waterproofing.webp`), baked-in text cropped out via zoom + darkening |
| Hero video | Slot ready (`/videos/hero-construction.mp4`/`.webm`), no file |
| Product photos | 23 dealer/official images in `/images/products` (Trafficguard = Fosroc diagram) |
| Project photos | Missing |
| Team / crew photo | Missing |
| Logo | Text wordmark only |
| Fosroc certificate | Missing |
| Reviews | None |
