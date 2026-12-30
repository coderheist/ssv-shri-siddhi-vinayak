# Image prompts, in the order they appear on the site

How to use: generate (or photograph) each image, save it under the filename shown in `/public/images/`, then point the matching entry in `src/data/images.js` at it. Nothing else changes.

**Rule for anything that claims to be *your* work** (projects, crew, before/after): use real photographs from your own jobs. Generated images are fine only for mood and process imagery, and should not be captioned as your projects.

## Style guide (paste at the start of every prompt)

> Photorealistic documentary photograph, shot on a full-frame camera, 35mm lens, natural light, Indian construction site (Uttar Pradesh, Mathura region), workers in yellow or orange hi-vis vests and white hard hats, realistic skin and fabric, sharp focus on the subject, slight film grain, warm golden-hour or clean daylight, no text, no logos, no watermarks, no captions, no cartoon or illustration look.

**Negative prompt (if supported):** text, letters, watermark, logo, brand name, extra fingers, distorted hands, warped tools, duplicated workers, oversaturated colours, illustration, 3D render.

---

## 1. Hero slideshow (4 images, full-bleed, 16:9, 2400×1350, keep the left 45% calm and uncluttered for headline text)

| # | File | Prompt |
|---|---|---|
| 1a | `hero-roof-sunset.webp` | *Style guide.* A worker in a yellow hi-vis vest rolling black waterproofing membrane across a wet reflective concrete rooftop at sunset, city skyline with cranes in the soft background, low camera angle, sun flare low on the left, open empty space on the left side of the frame. 16:9. |
| 1b | `hero-wall-coating.webp` | *Style guide.* Close side view of a worker in a white hard hat rolling dark waterproof coating onto a vertical concrete wall of a high-rise under construction, scaffolding and blue sky behind, freshly coated glossy section beside raw grey concrete, empty space on the left. 16:9. |
| 1c | `hero-rooftop-crew.webp` | *Style guide.* Wide shot of three workers spreading waterproofing coat on a flat terrace roof at golden hour, wet sheen reflecting orange sky, low parapet wall, residential blocks in the distance, empty space on the left. 16:9. |
| 1d | `hero-site-inspection.webp` | *Style guide.* Two engineers in hard hats and hi-vis vests pointing at a concrete structure while holding rolled drawings on a rooftop, tower crane and rebar columns behind them, sunset sky. Empty space on the left. 16:9. |

## 2. Hero photo stack (2 images, floating cards)

| # | File | Prompt |
|---|---|---|
| 2a | `card-terrace-brush.webp` (4:5, 1200×1500) | *Style guide.* Worker brushing grey-black waterproofing coat onto a terrace floor with a long-handled brush, glass railing and city buildings behind, buckets and rolls of membrane on a cloth in the foreground, clear blue sky, vertical composition. |
| 2b | `card-roof-crew.webp` (4:3, 1600×1200) | *Style guide.* Four workers in orange vests standing on a freshly coated black membrane roof, wet reflections, overcast soft light, low rooftop buildings behind. |

## 3. "Where is it hurting?" panels (6 images, 4:3 landscape, 1600×1200; one per problem, in this order)

| # | File | Prompt |
|---|---|---|
| 3a Retaining wall and roof | `problem-roof.webp` | *Style guide.* A grey retaining wall with damp dark seepage stains and efflorescence at the base beside a concrete roof edge, monsoon light, a worker's gloved hand pointing at the wet patch, shallow depth of field. |
| 3b Basement dampness | `problem-basement.webp` | *Style guide.* Interior of a concrete basement, damp patches and white salt deposits climbing the wall, puddle on the floor reflecting a work light, inspector with a torch and moisture meter. |
| 3c Bathroom and wet areas | `problem-bathroom.webp` | *Style guide.* Bathroom wall and floor junction with peeling paint and dark damp stains under a ceiling, worker in gloves checking with a moisture meter, tiles partly removed to show bare concrete. |
| 3d Cracks and spalling | `problem-cracks.webp` | *Style guide.* Close-up of a concrete column with a diagonal crack, spalled concrete exposing rusted rebar, worker's gloved hand with a wire brush, hard side light showing texture. |
| 3e Pool and tank leaks | `problem-tank.webp` | *Style guide.* Empty swimming pool being prepared for waterproofing, workers in hard hats applying grey coating to the pool wall, concrete tank walls and steps, bright daylight. |
| 3f Not sure | `problem-inspection.webp` | *Style guide.* Engineer with a tablet and clipboard inspecting a building facade and roof edge from a terrace, friendly professional expression, blurred cityscape. |

## 4. "Consult. Supply. Apply." (3 panels, 4:3, 1600×1200)

| # | File | Prompt |
|---|---|---|
| 4a Consult | `process-consult.webp` | *Style guide.* Two engineers in hard hats and hi-vis discussing drawings on a construction slab, one pointing at the structure, crane behind, golden hour. |
| 4b Supply | `process-supply.webp` | *Style guide.* Neat flat-lay on a concrete surface of sealed construction chemical pails, bags and tins in red-and-white industrial packaging with **blank unbranded labels**, a tape measure, gloves and a hard hat, top-down view, soft daylight. (Real Fosroc pack shots are already used on the site; use this only for a mood image.) |
| 4c Apply | `process-apply.webp` | *Style guide.* Worker applying a dark waterproof coating to a concrete wall with a roller, harness and safety gear visible, freshly coated glossy section, scaffolding. |

## 5. "How we get from problem to finished system" (1 image, portrait 4:5, 1200×1500)

`technical-portrait.webp`: *Style guide.* Vertical composition of a worker in a yellow vest rolling black waterproofing on a large flat roof at sunset, long shadows, sun low on the horizon, rolled membrane and tools in the foreground.

## 6. "Waterproofing, step by step" gallery (5 images, portrait 3:4, 1200×1600, in this order)

| # | File | Prompt |
|---|---|---|
| 6a Inspect | `step-inspect.webp` | *Style guide.* Engineers inspecting a concrete slab edge with a moisture meter, hard hats, drawings on a clipboard, overcast daylight. |
| 6b Prepare | `step-prepare.webp` | *Style guide.* Worker cleaning and grinding a concrete roof surface with a grinder, dust in the air, safety mask and goggles, roof parapet behind. |
| 6c Apply | `step-apply.webp` | *Style guide.* Worker brushing a primer onto a terrace floor with a long-handled brush, buckets nearby, blue sky. |
| 6d Coat | `step-coat.webp` | *Style guide.* Worker rolling a second coat on a roof with a roller, wet glossy black surface reflecting the sky. |
| 6e Finish | `step-finish.webp` | *Style guide.* A finished waterproofed roof, clean uniform dark membrane, drains and parapet neat, a worker walking away with tools, golden light. |

## 7. Real photographs only (do not generate)

| Slot | File | What to shoot |
|---|---|---|
| 8 projects (ITC Welcome Mathura, Char Dham, Hotel Shri Radha Resort, Myra Hotel, Vrindavan Orchid, Garg Brother Complex, Techman City, Gurukripa Anandham) | `project-<slug>.webp`, 16:10, 1600×1000 | 1 wide shot of the building or area worked on, 1 photo of the work in progress; if available a before and an after from the same angle |
| Before / after slider (when added) | `before-<slug>.webp`, `after-<slug>.webp` | Same camera position, same framing, same lighting time of day |
| About page crew | `about-crew.webp`, 16:9, 2000×1125 | Your actual team in uniform on a site |
| Fosroc authorization | `fosroc-certificate.webp` | Flat scan or photo of the authorization certificate |
| Logo | `logo.svg` | Vector wordmark or mark |

## 8. Product pack shots (23, square 1:1, 1000×1000, white background)

Best source is Fosroc India's official product image kit (ask your Fosroc area manager). If you photograph them yourself: product centred, straight-on, soft even light, pure white background, label fully readable, no hands, no clutter. Filenames stay as in `public/images/products/<product>.jpg`.

## Sequence recap

1 Hero ×4 → 2 Photo stack ×2 → 3 Problem panels ×6 → 4 Process ×3 → 5 Technical portrait ×1 → 6 Gallery ×5 → 7 Real photos (projects, crew, certificate, logo) → 8 Product pack shots.
