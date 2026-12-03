# Illustration brief

Chosen on 27 Nov 2026. The website uses three illustration styles, each in its own place, plus three icon tiers.

| Where | Style |
|---|---|
| Home hero, Services cards | **Hairline**: isometric ink lines (`apps/website/public/hairline`) |
| About, Careers, Partner, blog, forms, 404, thank-you, empty states | **Kraft cut-paper**: this package, `illustrations/kraft` |
| Network, technology, insights | **Dot-map diagrams**: `react/marketing/DotMap` |

| Icon tier | Size | Drawing | Where |
|---|---|---|---|
| 1. UI | 20–24 px | `icons/` two-tone, front-on (`core/docs/icon-brief.md`) | Buttons, header, footer, forms, admin |
| 2. Menu | 28–32 px | `IsoIcon`, isometric line | Mega-menu, feature lists, small menus |
| 3. Card | 64–72 px | `KraftIcon`, kraft cut-paper | Service and feature cards |

## Kraft cut-paper rules

1. **Grid.** The 30° isometric grid Hairline uses. Shapes snap to half-unit steps; one unit is 6 px in the source.
2. **Three shades of one hue per solid.** Light comes from the top left: top face lightest, the left (+y) face the mid step, the right (+x) face the darkest.

   | Material | For | Top / left / right |
   |---|---|---|
   | Kraft | Cartons, roofs of small houses | tan 200 / 400 / 500 |
   | Stone | Buildings, ground | stone 100 / 300 / 400 |
   | Paper | Surfaces, labels, trucks' boxes | stone 25 / 100 / 300 |
   | Teal | The one part that matters | teal 300 / 500 / 700 |
   | Ink | Doors, wheels, screens, frames | ink 600 / 700 / 900 |

3. **Teal on one part per drawing:** the roof, the cab, the scanner, the route. Never decoration.
4. **Orange (orange 400) only in page spots, once per page.** Card icons never use it.
5. **No outlines, gradients, shadows, transparency or faces.** Lines only for tape, routes, ruling and grids.
6. **No figures or real names inside a drawing.** Numbers live in the facts table.
7. **Fills are primitives with their value as fallback** (`var(--ed-tan-200, #e5ccaa)`), so a lone `.svg` draws the same in a deck or an email. They don't change in dark mode: the drawing is paper either way.

## Scenes

Each service's card picture also comes set in a small place, so it reads as a scene rather than a lone object
(Sweta, 30 Nov 2026). Same materials and rules; the new pieces are a dark ink ground tile, roads, and trees
cut from kraft paper (a round crown, its left half lit).

| Size | What's in it | Where |
|---|---|---|
| `light` | The service's object larger, on a ground tile with a road or yard, two or three trees, some cartons | Landing page services card |
| `full` | A small diorama around it: depot, skyline, houses, yard, vans | Bigger places, such as page heroes |

Drawn in `illustrations/kraft/src/scenes.mjs` (back to front: smaller x + y first), built by
`node packages/design-system/build/kraft-scenes.mjs`. Keep light scenes under 15 KB and full under 24 KB.

```jsx
<KraftScene name="transportation" />             {/* light */}
<KraftScene name="transportation" size="full" />
```

## Motion

Card icons move one thing on hover of the card (`.ed-kf-host`) or keyboard focus inside it: a lid or roof lifts (`.ed-kf-lid`), or a truck or cartons move forward (`.ed-kf-tr`), by `--ed-lift` over `--ed-dur-slow`. Spots loop gently (`.ed-kf-bob`, `-flow`, `-wave`, `-draw`, `-slide`). Reduced motion: nothing moves. See `motion-brief.md`.

## Making a new one

1. Add an entry to `ICONS` or `SPOTS` in `illustrations/kraft/src/drawings.mjs`, drawn with `box`, `carton`, `fy`/`fx`/`ft` (faces), `L` (lines), `E` (wheels) and `pin`.
2. Run `node packages/design-system/build/kraft.mjs`. It writes `svg/icons|spots/<name>.svg`, `index.js`, `index.d.ts` and `manifest.json`.
3. Check it next to its neighbours at 72 px (icons) or 320 px (spots), light and dark.
4. Keep icons under 8 KB and spots under 15 KB (the manifest records each file's size).

Use in React:

```jsx
import { KraftIcon, KraftSpot } from '@edgistify/design-system/react/marketing/KraftArt';
// with kraft.css and motion.css imported
<a className="card ed-kf-host" href="/services/shipping/"><KraftIcon name="shipping" /> Shipping</a>
<KraftSpot name="not-found" />
```

For decks, social posts and email, use the files in `illustrations/kraft/svg/` as they are.
