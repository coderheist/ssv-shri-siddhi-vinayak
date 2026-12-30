# Backend & Database Schema
## Shri Siddhi Vinayak — MongoDB Data Model

**Companion to:** PRD.md, TRD.md
**Database:** MongoDB Atlas
**ORM/ODM (recommended):** Mongoose (Node.js)

---

## 1. Collections Overview

| Collection | Phase | Purpose |
|---|---|---|
| `leads` | Phase 1 | Every form submission across the site (Find My Solution, Site Inspection, Get Quote, Contact) |
| `products` | Phase 1 (optional DB-backed) | Fosroc / Dr. Fixit product catalog |
| `projects` | Phase 1 (optional DB-backed) | Project case studies |
| `testimonials` | Phase 1 | Real customer reviews |
| `inspections` | Phase 4 | Site inspection reports (mobile-first inspection tool) |
| `quotations` | Phase 5 | Generated quotations |
| `users` (staff) | Phase 3 | CRM staff accounts (paired with Firebase Auth UID) |

Phase 1 build only strictly requires `leads`; `products`, `projects`, and `testimonials` may initially live as static frontend JSON and be migrated into MongoDB when the business wants to edit content without a code deploy.

---

## 2. `leads` Collection

This is the core Phase 1 collection and the foundation for the future CRM pipeline.

```js
{
  _id: ObjectId,

  // Source & attribution
  source: {
    type: String,
    enum: ["find_my_solution", "site_inspection", "quote_request", "contact_form"],
    required: true
  },
  utm: {
    source: String,      // e.g. "google", "instagram"
    medium: String,      // e.g. "cpc", "organic", "referral"
    campaign: String
  },

  // Contact info
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },

  // Problem / project details (Find My Solution)
  problemType: {
    type: String,
    enum: ["water_leakage", "dampness", "terrace_leakage", "basement_leakage",
           "bathroom_leakage", "concrete_cracks", "concrete_damage",
           "floor_damage", "waterproofing", "other"]
  },
  problemLocation: {
    type: String,
    enum: ["terrace", "basement", "bathroom", "floor", "wall", "rcc_structure", "other"]
  },
  projectType: {
    type: String,
    enum: ["residential", "commercial", "industrial", "hotel", "other"]
  },
  location: String,              // free text address / area
  approximateArea: String,       // e.g. "800 sq ft" — free text, not strictly numeric
  description: String,

  // Quote-specific context
  productContext: String,        // product/solution slug or name, when source = quote_request

  // Site inspection specific
  preferredDate: Date,

  // Media
  photos: [
    {
      url: String,
      uploadedAt: Date
    }
  ],

  // ---- CRM fields (not used by Phase 1 UI, reserved for Phase 3) ----
  status: {
    type: String,
    enum: ["new", "contacted", "site_visit", "quotation", "negotiation",
           "order_confirmed", "application", "completed", "payment", "review"],
    default: "new"
  },
  assignedTo: { type: ObjectId, ref: "User", default: null },
  nextFollowUp: { type: Date, default: null },
  notes: [
    {
      text: String,
      addedBy: { type: ObjectId, ref: "User" },
      addedAt: Date
    }
  ],
  quotationId: { type: ObjectId, ref: "Quotation", default: null },

  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

**Indexes:**
- `{ phone: 1 }` — quick lookup / duplicate detection
- `{ status: 1, createdAt: -1 }` — CRM pipeline views (future)
- `{ source: 1, createdAt: -1 }` — reporting by channel

---

## 3. `products` Collection

```js
{
  _id: ObjectId,
  slug: { type: String, required: true, unique: true },   // e.g. "nitoproof-600"
  brand: { type: String, enum: ["Fosroc", "Dr. Fixit"], required: true },
  category: String,           // e.g. "Waterproofing", "Grouting", "Flooring", "Repair"
  name: { type: String, required: true },
  whatIsIt: String,           // short descriptive paragraph
  whereUsed: String,
  typicalApplications: [String],
  suitableSurfaces: [String],
  packaging: [String],        // e.g. ["20kg bag", "5L container"]
  technicalInfo: [
    { label: String, value: String }   // sourced from manufacturer datasheet only
  ],
  images: [String],           // URLs
  datasheetUrl: String,       // optional link to manufacturer PDF
  isActive: { type: Boolean, default: true },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:** `{ brand: 1, category: 1 }`, `{ slug: 1 }` (unique)

**Content rule:** No `price` field by design — pricing is always quote-on-request per PRD Section 6.5 / 19.

---

## 4. `projects` Collection

```js
{
  _id: ObjectId,
  slug: { type: String, required: true, unique: true },
  title: String,
  projectType: {
    type: String,
    enum: ["residential", "commercial", "industrial", "hospitality", "major"]
  },
  location: String,
  areaOrScale: String,
  isFeatured: { type: Boolean, default: false },   // for homepage showcase (max ~4)
  summary: String,             // short card description

  // Case study detail
  theProblem: String,
  siteCondition: String,
  approach: [
    { step: Number, title: String, description: String }
    // e.g. 1 Surface Preparation, 2 Crack/Joint Treatment, 3 System Preparation,
    //      4 Application, 5 Inspection
  ],
  productsUsed: [{ type: ObjectId, ref: "Product" }],
  photos: [String],
  beforeAfter: [
    { before: String, after: String, caption: String }
  ],
  result: String,              // factual only, no unverified performance claims

  isPublished: { type: Boolean, default: false },  // only true once content verified by owner
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:** `{ isPublished: 1, isFeatured: 1 }`, `{ projectType: 1 }`

---

## 5. `testimonials` Collection

```js
{
  _id: ObjectId,
  customerName: String,
  projectOrLocation: String,
  rating: { type: Number, min: 1, max: 5 },
  reviewText: String,
  sourceUrl: String,          // link to original Google review, if applicable
  published: { type: Boolean, default: false },  // only real, verified reviews
  createdAt: Date
}
```

**Content rule:** No record is inserted unless it corresponds to a real customer review. `published: false` acts as a staging gate.

---

## 6. `inspections` Collection (Phase 4 — reserved, not built Phase 1)

```js
{
  _id: ObjectId,
  leadId: { type: ObjectId, ref: "Lead" },
  customer: {
    name: String,
    phone: String
  },
  project: {
    location: String,
    projectType: String
  },
  problem: String,
  area: String,
  surfaceCondition: String,
  photos: [String],
  recommendedSolution: String,
  recommendedProducts: [{ type: ObjectId, ref: "Product" }],
  estimatedQuantity: String,
  estimatedApplicationCost: Number,
  remarks: String,
  inspectedBy: { type: ObjectId, ref: "User" },
  inspectedAt: Date,
  createdAt: Date
}
```

---

## 7. `quotations` Collection (Phase 5 — reserved, not built Phase 1)

```js
{
  _id: ObjectId,
  leadId: { type: ObjectId, ref: "Lead" },
  customer: { name: String, phone: String },
  projectRef: String,
  lineItems: [
    {
      productId: { type: ObjectId, ref: "Product" },
      description: String,
      quantity: Number,
      unit: String,
      rate: Number,
      amount: Number
    }
  ],
  applicationCost: Number,
  transportationCost: Number,
  subtotal: Number,
  gstPercent: Number,
  gstAmount: Number,
  total: Number,
  pdfUrl: String,
  status: {
    type: String,
    enum: ["draft", "sent", "accepted", "rejected", "expired"],
    default: "draft"
  },
  sentVia: [{ type: String, enum: ["whatsapp", "email"] }],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 8. `users` Collection (Phase 3 — CRM staff, reserved)

```js
{
  _id: ObjectId,
  firebaseUid: { type: String, required: true, unique: true },
  name: String,
  role: { type: String, enum: ["admin", "sales", "technical", "applicator"] },
  phone: String,
  isActive: { type: Boolean, default: true },
  createdAt: Date
}
```

---

## 9. Relationships Summary

```
Lead ──(optional)──> Quotation
Lead ──(optional)──> Inspection
Inspection ──> Product(s) recommended
Quotation ──> Product(s) line items
Project ──> Product(s) used
Lead.assignedTo ──> User
Inspection.inspectedBy ──> User
```

---

## 10. Data Governance Notes

- **No fabricated data** may be seeded into `products`, `projects`, or `testimonials` — these collections should start empty or with only owner-verified content, per PRD Section 47.
- Product `technicalInfo` must be transcribed from actual manufacturer datasheets, not generated.
- `leads.photos` must be validated (type/size) before persisting URLs — see TRD Section 5 and 8.
- All collections use `createdAt`/`updatedAt` (Mongoose `timestamps: true`) for auditability and future reporting.
