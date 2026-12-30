# v0 Design Brief — Shri Siddhi Vinayak

Paste **Part A** into v0 first (it sets context and taste), then paste the **stage prompts** in Part D one at a time. v0 gives better results in steps than from one giant prompt. Part B (spec) and Part C (data) are reference material to paste alongside.

---

# PART A — Context and creative direction (paste first)

## A1. What this is

You are designing the website for **Shri Siddhi Vinayak**, a **construction chemical supply and application business** in **Mathura, Uttar Pradesh, India**. They do two things: they **supply** construction chemicals (they are an authorized **Fosroc** distributor and also supply Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa, Bondone, microsilica and fly ash), and they **apply** them with their own trained crew: waterproofing (APP membrane, cementitious coat, epoxy), concrete repair, grouting, expansion-joint sealing, crack injection and tank/swimming-pool waterproofing. 10+ years of experience. Service areas: Mathura, Vrindavan, Govardhan. Notable projects include ITC Welcome Mathura, Char Dham, hotels and township complexes.

This is a **trust-and-conversion website for a local B2B/B2C trade business**, not a SaaS landing page and not a generic contractor template. Every design decision should answer: *does this make a worried building owner, contractor or project manager trust us and message us on WhatsApp within 30 seconds?*

## A2. Audience and behaviour

| Who | Situation | What they need |
|---|---|---|
| Homeowner | Roof, wall or bathroom is leaking, panicking | To be told what is wrong and what to do next, in plain language |
| Contractor / builder | Knows product names, needs stock | Product catalog, quick quote |
| Project manager / hotel owner | Evaluating a vendor | Proof: projects, brands, experience |

Mostly **mobile phones, 4G, Tier-2 India**. Many will contact by **WhatsApp or phone call**, not forms. Optimise for thumb reach, speed and one-tap contact.

## A3. Design direction: make it feel like the material

Do **not** produce a generic cream-and-navy corporate template. Take the visual language from the subject: **water, concrete, membranes, coatings, layers, protection, engineering drawings, site work.**

- **Mood:** confident, technical, protective, calm. "Engineered dryness." Premium industrial, not luxury and not cheap-dealer.
- **Metaphors to use:** water beading and sheeting off a surface; layered systems (substrate → primer → membrane → coating); cross-section technical drawings; concrete texture; a shield/seal; the moment a leak stops.
- **Signature idea (pick and commit):** a *layered cross-section* motif. Sections and cards are visualised as layers of a protective system; the page reveals layers as you scroll (substrate, membrane, coating). Use it in the hero, section dividers and the process section. One memorable idea, executed well, beats ten effects.
- **Photography style:** documentary, golden-hour rooftops, hi-vis crews, wet reflective coatings, close-ups of texture. Use real photos where supplied; otherwise use tasteful placeholders that are clearly swappable.

### Palette (replace the current cream/navy/terracotta default)

| Role | Suggestion | Notes |
|---|---|---|
| Ink | Deep marine `#0B1F33` | Headings, dark sections |
| Water | Teal-blue `#0E7C9B` → `#38B6D8` gradient | Waterproofing, links, focus, hero glow |
| Signal | Safety orange `#F26A1B` | **Only** for primary actions and high-vis accents (matches site PPE) |
| Concrete | Warm grey scale `#F4F3F0`, `#E6E4DF`, `#8A8780`, `#2B2A27` | Backgrounds, cards, borders |
| Success/WhatsApp | `#25D366` | WhatsApp button only |

Provide **light theme as default** and a polished **dark theme** (dark ink background, teal glow). Meet WCAG AA contrast.

### Typography

Pair a **characterful display face** for headlines (e.g. a condensed or geometric grotesk such as "Bricolage Grotesque", "Space Grotesk" or "Sora") with **Manrope or Inter** for body. Headlines large and tight (clamp-based fluid scale, 44 to 88 px on hero). Avoid uppercase labels everywhere; use uppercase only for tiny technical tags, using a mono face ("JetBrains Mono") to evoke datasheets.

### Avoid

Stock-photo collages of smiling models, gradient blobs, identical white rounded cards repeated everywhere, tracked-out uppercase eyebrows above every heading, purple gradients, fake stats, fake reviews, fake certifications, lorem ipsum, prices.

## A4. Tech constraints for v0

Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, lucide-react icons, `next/image`, `motion` (Framer Motion, import from `motion/react`) for animation. Server components by default; client components only where interaction needs it. No external paid APIs. Forms post to `POST /api/leads` (JSON or multipart) and show success/error states; use a mock handler in the preview.

## A5. Hard rules for content

1. Only **Fosroc** is described as "authorized". Other brands are "supplied".
2. **No prices** anywhere. Every product action is "Request a quote".
3. Do not invent testimonials, certifications, project details or statistics. Use the data in Part C. Where data is missing, render a clear, well-designed "coming soon / add photo" state.
4. All contact goes through WhatsApp (`https://wa.me/919219792647`) and phone (`+91 92197 92647`). WhatsApp is the primary CTA on Contact.
5. Brand name: **Shri Siddhi Vinayak**. Language: English, with a **Hindi toggle** structure ready (see features).

---

# PART B — UI/UX specification

## B1. Goals and success

Primary: WhatsApp click, call tap, Find-My-Solution completion, Book-Inspection submit, Product → Quote. Secondary: time on Projects, catalog browsing depth. Target: LCP < 2.5 s on 4G, CLS < 0.05, INP < 200 ms, Lighthouse ≥ 90 mobile.

## B2. Information architecture

```
/                       Home
/solutions              Hub (6 solutions)
/solutions/[slug]       waterproofing · concrete-repair · grouting · sealants ·
                        crack-repair-systems · tank-waterproofing
/products               Fosroc catalog (8 categories, 23 products) + supplied brands
/projects               Portfolio (8 projects)
/projects/[slug]        Case study page
/about
/contact                WhatsApp-first contact + map
/book-site-inspection   Form
/get-quote              Form (?product= pre-fills)
/not-found              404
```

## B3. Global elements

| Element | Spec |
|---|---|
| **Header** | Sticky, transparent over hero then frosted glass with blur after 40 px; hides on scroll-down, reappears on scroll-up. Logo wordmark left; nav (Solutions, Products, Projects, About, Contact); right: WhatsApp button (green), **Get Quote** (orange). Mobile: hamburger opens a full-screen animated sheet with large links and contact buttons. |
| **Scroll progress** | Thin teal progress bar under the header showing page read progress. |
| **Floating WhatsApp button** | Bottom-right on desktop with subtle pulse ring; on mobile replaced by a **sticky bottom action bar** (Call · WhatsApp · Quote) that respects safe-area insets. |
| **Footer** | Dark ink, 4 columns (About + authorized-Fosroc line, Sitemap, Contact, Service areas), a large closing CTA strip above it, back-to-top button. |
| **Breadcrumbs** | On all inner pages, with `BreadcrumbList` structured data. |
| **Toasts / inline feedback** | shadcn `sonner` for form success/error. |
| **Cookie/consent** | Small, non-blocking, bottom-left notice (analytics only). |

## B4. Home page: sections in order

1. **Hero.** Full-viewport. Headline: *"Waterproofing that actually stops the leak."* Sub-copy listing what they do and brands. CTAs: **Find My Solution** (primary), **Book Free Site Inspection** (secondary), inline WhatsApp link. Visual: layered cross-section that assembles on load (substrate, membrane, coating), water droplets that bead and roll off the top layer, over a darkened rooftop photo (right side). Trust chips beneath: "Authorized Fosroc distributor", "10+ years", "Mathura · Vrindavan · Govardhan". Scroll cue.
2. **Brand ticker.** Infinite marquee of brand names/logos: Fosroc, Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa, Bondone. Pauses on hover.
3. **Proof strip.** Animated counters: 10+ years, 8+ projects delivered, 23 Fosroc products listed, 3 cities. Count up once in view.
4. **"What's wrong?" problem picker.** Interactive **house cross-section illustration** with hotspots (roof, retaining wall, basement, bathroom, cracks, pool/tank). Hovering/tapping a hotspot highlights the area and shows a short symptom + "Get this fixed" that opens Find My Solution pre-filled. Fallback on mobile: a 2-column icon-card grid.
5. **How we work: Consult → Supply → Apply.** Pinned scroll section (sticky) where three layers stack as you scroll, each step revealing its text and a small animation (inspection, delivery, application roller).
6. **Six-step technical approach.** Horizontal stepper (Site, Requirement, System, Product, Application, Inspection) with an exploded 3D layer diagram that separates on scroll/hover.
7. **Solutions.** Bento grid of the six solutions with photo/texture backgrounds, sub-type chips, and hover-reveal "How we fix it".
8. **Before / after.** Draggable comparison slider (uses project photos when supplied; polished placeholder otherwise).
9. **Product highlights.** Horizontal scroll-snap carousel of Fosroc product cards with a link to the full catalog.
10. **Brands & authorization.** Two-column: Fosroc (authorized, with certificate slot) and "Other brands we supply".
11. **Projects.** Featured 4 as large image cards with parallax; "See all projects".
12. **Why us / experience.** Big statement with pills for Residential, Commercial, Industrial, Hotel.
13. **Testimonials.** Empty-state designed card ("Reviews coming soon" + Google Maps link) that becomes a carousel when data exists.
14. **FAQ.** Accordion (shadcn) with real, non-fabricated general questions (see Part C).
15. **Service areas.** Interactive map or stylised map with three pins.
16. **Closing CTA band.** *"Ready to fix it, for good?"* with WhatsApp and Book Inspection.

## B5. Inner pages

- **Solutions hub:** page hero with the layer motif; filterable grid; each card links to detail.
- **Solution detail:** hero, "Symptoms we fix", sub-types as tabs, Consult/Supply/Apply timeline, related Fosroc products (linked from catalog), FAQ, sticky side CTA on desktop.
- **Products:** sticky category tabs/anchor rail, **search input with instant filter**, category filter chips, product cards (image on white, name, category, "Request a quote"). Card click opens a **quick-view drawer** with image, category, and quote button; deep link to `/get-quote?product=`. A "Brands we also supply" section beneath. Never show prices.
- **Projects:** masonry/grid with filter (Hotel, Commercial, Residential, Religious/Heritage); each card image + name; case-study page with hero image, gallery (lightbox), facts list (only supplied facts), "Book a similar project".
- **About:** story, three values, crew, authorization, service areas, CTA.
- **Contact:** WhatsApp-first hero card with big button and prefilled message, phone, email, address, embedded map, opening-hours slot (leave editable).
- **Forms:** see B7.
- **404:** playful "This page has a leak" with a dripping animation and a home button.

## B6. Component library (build these once, reuse)

Button (primary orange, secondary outline, whatsapp green, ghost; magnetic hover, arrow nudge), Card (glass/solid variants, spotlight hover), Badge/Chip, SectionHeading, LayerStack (the signature motif), Counter, Marquee, Accordion, Tabs, Drawer/Sheet, Dialog, Stepper, FormField set, FileDrop (photos), Toast, Breadcrumb, ProgressBar, CompareSlider, ProductCard, ProjectCard, SolutionCard, StickyActionBar, FloatingWhatsApp, SkeletonCard.

## B7. Forms

**Find My Solution** (dialog on desktop, full-screen sheet on mobile), 5 steps with progress and back/next, keyboard operable, auto-advance on single-select:
1. Problem (Water leakage, Dampness, Retaining wall leakage, Basement leakage, Bathroom leakage, Concrete cracks, Concrete damage, Swimming pool/tank leakage, Waterproofing, Other)
2. Where (Retaining wall, Basement, Bathroom, Floor, Wall, RCC structure, Other)
3. Project type (Residential, Commercial, Industrial, Hotel, Other)
4. Name, mobile (10-digit Indian, `[6-9]` start), optional email, address/area
5. Optional photos (max 6, JPG/PNG/WebP, 5 MB each) with previews
Success screen: thanks, "we'll contact you shortly", Call and WhatsApp buttons.

**Book Site Inspection** and **Get Quote:** short forms (name, mobile, address or project type, details), inline validation, disabled-while-submitting button, error text with WhatsApp fallback. Right column: 3-step "what happens next".

## B8. Motion, animation and effects (the "modern website" layer)

Use motion **purposefully**: one signature moment per screen, everything else quiet. All motion honours `prefers-reduced-motion` (swap to instant/opacity-only). Use spring/ease `cubic-bezier(0.22, 1, 0.36, 1)`. Durations: micro 150 ms, standard 300 to 500 ms, hero 700 to 1000 ms. Animate only `transform` and `opacity`.

| Effect | Where | Detail |
|---|---|---|
| **Layered hero assembly** | Hero | Layers slide/scale into place with stagger; water droplets bead on top layer and run off (canvas/SVG, lightweight) |
| **Text reveal** | Hero H1, section headings | Split by line/word, masked slide-up with stagger; once |
| **Scroll-linked parallax** | Hero photo, project cards | Subtle, ≤ 8 % translate |
| **Sticky/pinned scroll story** | Consult→Supply→Apply | Layers stack as you scroll |
| **Scroll progress bar** | Header | `scaleX` tied to scroll |
| **Number counters** | Proof strip | Count up once in view |
| **Marquee** | Brands | CSS infinite, pause on hover |
| **Magnetic buttons** | Primary CTAs | Slight pull toward cursor (desktop only) |
| **Card spotlight / tilt** | Solution & product cards | Radial highlight follows cursor; 3D tilt ≤ 6° (desktop only) |
| **Image hover** | Cards | Zoom 1.04 with soft overlay |
| **Before/after slider** | Projects | Draggable handle, touch friendly |
| **Bento hover reveal** | Solutions | Card expands detail on hover/focus |
| **Accordion** | FAQ | Height animation with spring |
| **Page transitions** | Route changes | Short fade/slide via View Transitions or `AnimatePresence` |
| **Skeleton loading** | Images, drawers | Shimmer placeholders, `blur-up` image placeholders |
| **Micro-interactions** | Buttons, inputs, toggles | Press scale 0.97, focus ring glow, success checkmark draw |
| **Header behaviour** | Sitewide | Hide on scroll down / show on scroll up, blur on scroll |
| **Cursor** | Desktop | Optional custom "View" cursor on project images |
| **Ambient** | Hero, CTA band | Slow water-caustic shimmer or grain overlay at 4 to 6 % opacity |
| **Reduced motion / low-end** | Everywhere | Disable parallax, tilt, marquee speed-up, caustics; keep fades |

## B9. Modern features every current site should have

1. **Fully responsive**, mobile-first, tested at 360, 390, 768, 1024, 1440.
2. **Sticky mobile action bar** and **floating WhatsApp button** with prefilled, context-aware message (page/product name).
3. **Light/dark theme** with system preference and a toggle.
4. **Language toggle (English / हिन्दी)**: build all copy through a dictionary so Hindi can be added; ship the switch UI.
5. **Global search / command palette** (`Ctrl/⌘ K`): search products, solutions, projects, pages.
6. **Product search and filters** on the catalog, URL-synced.
7. **Quick-view drawers** and **lightbox galleries**.
8. **Structured data:** LocalBusiness with geo, Service, Product-less catalog `ItemList`, BreadcrumbList, FAQPage. Open Graph and Twitter cards, canonical URLs, sitemap, robots.
9. **Performance:** `next/image` with AVIF/WebP, lazy loading below the fold, font preloading with `display: swap`, code-split heavy effects, no layout shift (explicit dimensions).
10. **Accessibility:** semantic landmarks, skip-to-content link, visible focus, focus trapping in dialogs/sheets, ARIA for accordion/tabs/dialog, 44 px targets, AA contrast, captions/alt text.
11. **PWA basics:** manifest, theme colour, add-to-home-screen icon, offline fallback page.
12. **Analytics-ready events:** `whatsapp_click`, `call_click`, `quote_start`, `quote_submit`, `find_solution_step`, `product_quote_click` (dispatch to a stub).
13. **Form quality:** inline validation, input masks for phone, autofill attributes, honeypot spam field, clear error recovery.
14. **Trust layer:** authorization badge, project list, review slot linked to Google, click-to-call, visible address.
15. **Share and save:** share button (Web Share API) on projects/products, "Save contact" vCard.
16. **Back-to-top** and **scroll restoration.**
17. **Custom 404 and error boundary pages.**
18. **Security basics:** rate limit notice, file type/size validation, no secrets in client.

## B10. Responsive rules

- Mobile: single column, 16 px gutters, hero text ≥ 40 px, sticky action bar, tap targets ≥ 44 px, sheets instead of modals.
- Tablet: 2 columns, header CTAs visible.
- Desktop: 12-column grid, max width 1280 to 1440, side rails and sticky sidebars where useful.
- Hero must be legible over the photo: use a solid/gradient scrim behind text, never text directly on busy imagery.

## B11. Acceptance checklist

- [ ] One clear signature visual (layered cross-section) used consistently.
- [ ] Palette is water-blue / ink / safety-orange on warm grey, not cream/terracotta.
- [ ] WhatsApp reachable in one tap on every screen size.
- [ ] Every product card says "Request a quote", no prices.
- [ ] Only Fosroc is called "authorized".
- [ ] All motion respects reduced-motion and animates only transform/opacity.
- [ ] Lighthouse mobile ≥ 90 performance and ≥ 95 accessibility.
- [ ] No lorem ipsum, no invented facts.

---

# PART C — Data to use (do not invent beyond this)

## Business

```json
{
  "name": "Shri Siddhi Vinayak",
  "phone": "+919219792647",
  "phoneDisplay": "+91 92197 92647",
  "whatsapp": "919219792647",
  "email": "vishaljain@ssv-constuction.com",
  "address": "Mathura, Uttar Pradesh",
  "geo": { "lat": 27.4924, "lng": 77.6737 },
  "serviceAreas": ["Mathura", "Vrindavan", "Govardhan"],
  "yearsExperience": 10,
  "authorizedBrand": "Fosroc",
  "suppliedBrands": ["Dr. Fixit", "Sika", "MYK Laticrete", "Atul", "Corsa", "Bondone", "microsilica", "fly ash"]
}
```

## Solutions

```json
[
  { "slug": "waterproofing", "name": "Waterproofing", "tagline": "Stop leakage at the source, not the symptom.", "subTypes": ["Retaining Wall", "Roof", "Basement", "Bathroom", "Tank"], "systems": ["APP membrane", "Cementitious coat", "Epoxy"] },
  { "slug": "concrete-repair", "name": "Concrete Repair", "tagline": "Restore structural integrity, not just appearance.", "subTypes": ["Crack Repair", "Honeycomb Repair", "Brick Bat Coba", "Structural Repair"] },
  { "slug": "grouting", "name": "Grouting", "tagline": "Fill the gap, restore the load path.", "subTypes": ["Non-Shrink Grouting", "Anchor Grouting", "Epoxy Grouting"] },
  { "slug": "sealants", "name": "Sealants", "tagline": "Keep joints watertight and flexible.", "subTypes": ["Expansion Joint Sealants", "Construction Joint Sealants", "Polysulphide Sealants", "Polyurethane Sealants"] },
  { "slug": "crack-repair-systems", "name": "Crack & Joint Systems", "tagline": "Seal the crack, restore the bond.", "subTypes": ["Epoxy Injection", "Polyurethane Injection", "Joint Fillers"] },
  { "slug": "tank-waterproofing", "name": "Tank Waterproofing", "tagline": "Watertight systems, safe for water storage.", "subTypes": ["Swimming Pool", "Potable Water Tanks", "Underground Tanks", "Overhead Tanks"] }
]
```

Each solution follows **Consult** (site visit, find the real cause) → **Supply** (genuine system matched to substrate and exposure) → **Apply** (trained crew, to manufacturer specification).

## Fosroc catalog (authorized)

```json
{
  "brand": "Fosroc",
  "categories": [
    { "category": "Admixtures for Concrete", "products": ["Conplast", "Structuro"] },
    { "category": "Surface Treatments for Mortar and Concrete", "products": ["Concure", "Reebakol", "Reebaklens"] },
    { "category": "Grouts and Anchors", "products": ["Cebex", "Conbextra", "Lokfix"] },
    { "category": "Concrete Repairs", "products": ["Renderoc", "Nitomortar", "Nitofill", "Nitowrap"] },
    { "category": "Industrial Floorings", "products": ["Nitoflor", "Trafficguard", "Fosroc Polyurea"] },
    { "category": "Joint Sealants", "products": ["Nitoseal", "Thioflex", "Colpor"] },
    { "category": "Waterproofing", "products": ["Brushbond", "Nitoproof", "Proofex", "Fosroc Polyurea"] },
    { "category": "Adhesives", "products": ["Nitobond", "Nitotile"] }
  ]
}
```

Product images live at `/images/products/<name>.jpg|png` (white-background pack shots). If an image is missing, show a designed placeholder.

## Projects (names only; no other facts exist)

ITC Welcome, Mathura · Char Dham · Hotel Shri Radha Resort · Myra Hotel · Vrindavan Orchid · Garg Brother Complex · Techman City · Gurukripa Anandham

## Problems the visitor may have (for the problem picker)

Retaining wall & roof leakage · Basement dampness · Bathroom & wet-area leaks · Concrete cracks & spalling · Swimming pool & tank leaks · "Not sure what's wrong" (inspection).

## FAQ seed (general, non-committal; do not promise durations or guarantees)

- *Why does my roof or wall leak even after a coat?* Usually the source was never found; coatings applied over the wrong cause fail. We inspect first.
- *Do you supply only, or also apply?* Both. We supply genuine products and our trained crew applies them to manufacturer specification.
- *Are you an authorized distributor?* Authorized for Fosroc. We also supply other brands.
- *Do you show prices?* No. Every site and quantity is different; request a quote.
- *Which areas do you serve?* Mathura, Vrindavan and Govardhan.
- *How do I book an inspection?* Use Book Free Site Inspection, WhatsApp us, or call.

---

# PART D — Stage prompts for v0 (paste one at a time)

**Stage 1: foundation and home hero**
> Using the brief above (Part A and B), create a Next.js + Tailwind + shadcn/ui design system for Shri Siddhi Vinayak, a construction chemical supply and application business in Mathura. Define tokens (marine ink, water teal, safety orange, warm concrete greys, display + body fonts, fluid type scale, radius, shadows) with light and dark themes. Build the sticky hide-on-scroll header with scroll progress bar, the mobile sticky action bar, the floating WhatsApp button, and the Home hero with the layered cross-section assembly animation, water-bead effect, text reveal, CTAs and trust chips. Use motion/react, honour reduced motion.

**Stage 2: home sections**
> Continue the Home page: brand marquee, animated proof counters, the interactive house cross-section problem picker (mobile fallback cards), the pinned Consult→Supply→Apply scroll story, the six-step approach with exploded layer diagram, the solutions bento grid with hover reveal, before/after slider, product carousel, FAQ accordion, service-area map and closing CTA. Use the data in Part C.

**Stage 3: products and solutions**
> Build /products with sticky category rail, instant search, filter chips, product cards on white with "Request a quote", a quick-view drawer, and "brands we also supply". Build /solutions and /solutions/[slug] with symptoms, sub-type tabs, timeline, related products and FAQ. No prices anywhere.

**Stage 4: projects, about, contact**
> Build /projects (filterable grid, lightbox, case-study template with only supplied facts, designed empty/placeholder states), /about, and /contact as WhatsApp-first with prefilled message, map and details.

**Stage 5: forms and conversion**
> Build the Find My Solution 5-step dialog/sheet, Book Site Inspection and Get Quote forms with inline validation, phone mask, photo upload previews, honeypot, toasts, success states and WhatsApp fallback. Post to /api/leads with a mock handler.

**Stage 6: modern features and polish**
> Add command palette (Ctrl/⌘K) search, English/Hindi dictionary structure with toggle, theme toggle, breadcrumbs with structured data, SEO metadata and JSON-LD (LocalBusiness + geo, Service, FAQPage, BreadcrumbList), PWA manifest, analytics event stubs, custom 404, skeletons and blur-up images, back-to-top. Run an accessibility and performance pass against the acceptance checklist.

---

## Porting note

The live site in this repo is Vite + React Router. v0 outputs Next.js. Port by copying the generated components and design tokens; the API contract (`POST /api/leads`, `POST /api/contact`) and the data in Part C stay the same.
