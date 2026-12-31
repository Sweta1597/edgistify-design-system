# Changelog

Notable changes to `@edgistify/design-system`. This file is the contract with
the apps that consume it: anything that changes how a shipped component looks
or behaves belongs here, so an upgrade is a decision rather than a surprise.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [semver](https://semver.org/).

## [Unreleased]

### Added

- **EdgeProof mark** (app layer): `EdgeProofMark` (`app/react/EdgeProofMark`), an E folded round the corner of a box, in the current text colour.
- **Characters** (app layer): `Stockhand` (`app/react/Stockhand`), the AI assistant's face and logo (the head alone, with a white edge for dark grounds) in four moods, whose pencil can leave the bun to draw with (`StockhandPencil`, with a `short` one to hold, and `pencilRest`), and `Sheru` / `SheruState` (`app/react/Sheru`), the mascot for loading, checking, empty, not-found, problem and all-safe moments. Motion in `app/characters.css`; it stops under reduced motion.
- **List page** (`app/css/list.css`, also in `app.css`; single entry `app/list.css`): the quiet white list layout that sits in the dark shell. Title and actions, outlined figures that can act as filters, tabs with counts, dashed filter chips, `.ed-table--list` (sentence-case head, taller rows), `.ed-tag`, `.ed-meter`, `.ed-badge--soft` a floating `.ed-selbar`, and `.ed-split` (a record open beside the list, two thirds to one third). Buttons are unchanged: the primary stays dark neutral. Additive; nothing changes until a page uses `.ed-list`.
- core: `Modal` `size="wide"` (`.ed-modal--wide`), a centred dialog about two thirds of the window, and `steady` (`.ed-modal--steady`), which keeps one height for a dialog with several steps.
- core: `--ed-shell-highlight`, `--ed-shell-highlight-surface` and `--ed-shell-highlight-hover`, the amber for the one highlighted action on the app frame (the Quick Check button in the top bar).

### Fixed

- core: `.ed-th--num` headings line up with their numbers. The base `thead th` rule was stronger and kept them on the left.

## [0.13.1] — 2026-12-04

### Added
- **App shell** (`app/css/shell.css`, also in `app.css`; single entry `app/shell.css`). `.ed-shell` is one dark
  ground shared by the nav and the page; `.ed-shell__page` is the page as one rounded block, with
  `.ed-shell__bar` (header row, no fill of its own) and `.ed-shell__body` (the scroller). Inside a shell the
  `.ed-nav-panel` loses its own card and the soft/tile nav draws light-on-dark: hover is a visible step,
  the current tile is a lighter tile with a teal bar on its leading edge. Phones drop the frame.
  `.ed-shell--stack` turns it on its side for the phone app: header and tab bar are the frame
  (`.ed-shell__chrome`, `.ed-shell__btn`, `.ed-shell__tab`) and the screen is the rounded block.
- Core tokens `--ed-shell-surface`, `-surface-hover`, `-selected-surface`, `-text`, `-text-muted`,
  `-selected-text`, `-focus`, `-accent`, `-border`, `-page`, `-page-border` (light and dark), with contrast checks.

- **Table card** (`.ed-table-card`, `__foot`, `--viewport`) in `core/table.css`: a table and its pagination as one
  rounded block. It grows with its rows up to its container (or one screen with `--viewport`), then the rows
  scroll inside under a sticky head, columns scroll sideways in view, and the footer stays on the bottom edge.
- `.ed-shell__main` and `.ed-shell__top`: the top bar is shared app chrome on the frame, above the page block, with
  frame-styled `.ed-shell__field` (search) and `.ed-shell__control` (pickers, buttons).
- `.ed-shell__body` is a flex column; `.ed-shell__fill` makes a page take the height left under a title row.

### Changed
- `--ed-surface-hover` is neutral-100 (was neutral-50) and `--ed-surface-active` neutral-200 (was neutral-100)
  in light mode: a neutral-50 hover on a white row was close to invisible. Table rows, menu rows and
  anything else on these tokens now show a clear hover.
- `.ed-btn` settles 1px on press (`:active`), on top of each variant's pressed colour. Link buttons stay flat.

## [0.13.0] — 2026-12-03

### Changed — the repo is split into three layers
- **`core/`** (tokens, colour, type, space, motion, shared icons, brand, shared components),
  **`web/`** (website only: marketing kit, kraft art, AI chat icon) and **`app/`** (apps only:
  the nav, including the tile rail, panel and flyout). The website takes core + web; the apps
  take core + app. See the README for the consumer mapping.
- New entry points by layer: `core.css`, `web.css`, `app.css` bundle a whole layer;
  `core/<name>.css`, `core/react/<Name>`, `core/icons`, `core/tokens`, `core/brand/*`,
  `web/marketing.css`, `web/kraft.css`, `web/react`, `web/react/<Name>`,
  `web/illustrations/kraft`, `app/nav.css` for single pieces.
- Files moved: `dist/*.css` → `core/css`, `web/css` or `app/css`; `react/*` → `core/react`;
  `react/marketing/*` → `web/react`; `icons/`, `brand/`, `tokens/` (+ `dist/tokens.js`) → `core/`;
  `illustrations/kraft` → `web/illustrations/kraft`; briefs from `docs/` into each layer's `docs/`.

### Added
- `npm run lint:layers` (`build/layer-lint.mjs`, part of `npm test`): fails if core imports
  web or app, if web and app import each other, or if a layered export points outside its layer.

### Deprecated
- The flat 0.12 paths (`button.css`, `nav.css`, `marketing.css`, `react/...`, `react/marketing/...`,
  `icons`, `tokens`, `illustrations/...`, `brand/...`) still resolve to the same files. They will be
  removed in 0.14; move to the layered paths when you upgrade.


### Added
- **Tile rail** (`.ed-nav--tiles`, with `ed-nav ed-nav--soft ed-nav--collapsed`): the labelled rail as a 72px
  column of tiles, icon over a small sentence-case word; hover and the current page are a white tile, the
  current one lifted by a soft shadow; groups are a short centred rule. **`.ed-nav-panel`** floats the nav as
  an inset rounded card, and **`.ed-nav-flyout`** (`__title`, `__item`) is the light sub-menu card that opens
  beside a collapsed item: each row a thin 16px outline icon (`__icon`, accent on the current page) or, without one, a dot.
- Six kraft card icons for the industries, each a product on a paper base: `food-beverages`,
  `beauty-personal-care`, `health-pharma`, `home-living`, `fashion-lifestyle`, `electronics-telecom`.
  A small `cyl()` helper draws their jars, bottles and caps.
- **Kraft scenes** (`illustrations/kraft/scenes`, `KraftScene` in `react/marketing/KraftArt`): each service's
  card picture set in a small place, in two sizes. `light` (the object larger on a ground tile, with a road or
  yard, trees and cartons) is for the landing page's services card; `full` (a small diorama: depot, skyline,
  houses, yard) is for bigger places. Drawn in `illustrations/kraft/src/scenes.mjs` by
  `build/kraft-scenes.mjs`, which also writes `svg/scenes/light|full/<name>.svg`.

### Fixed
- `AiChatIcon`: the thinking trace showed nothing (a non-scaling stroke ignores `pathLength`); only the
  outline keeps a non-scaling stroke now, the trace is longer and the replying dots hop higher.

### Added
- **Kraft cut-paper illustrations** (`illustrations/kraft`, `react/marketing/KraftArt`,
  `kraft.css`): ten card icons (one per service page, plus software, returns and
  Design my supply chain) and eight page spots (about, careers, partner, blog,
  not-found, thank-you, empty, form-sent). Drawn in code from
  `illustrations/kraft/src/drawings.mjs` by `build/kraft.mjs`, which also writes a
  stand-alone `.svg` of each for decks, social and email. Rules in
  `docs/illustration-brief.md`.
- **`AiChatIcon`** (`react/marketing/AiChatIcon`): the route-bubble icon for the AI
  chat, with `idle`, `thinking` and `replying` states.
- **Motion tokens** (`motion.css`): `--ed-dur-*`, `--ed-ease-*`, `--ed-lift`. Rules in
  `docs/motion-brief.md`.

## [0.10.0] — 2026-09-29

### Added
- **A marketing layer**: `marketing.css`, `react/marketing` and
  `react/marketing/Header`. The brand and marketing section of the system —
  the public website, landing pages, campaign pages — built for the marketing
  team on the same tokens, fonts and rules as the products.
  - **It is a scope, not a mode.** Wrap a page in `.ed-mk` and the type scale
    steps up to reading sizes (16px body, not 14), the controls grow to touch
    sizes (44px, not 32) and a small set of marketing-only tokens appears:
    fluid display type (`--ed-mk-text-display`, 36→56px), section rhythm,
    container widths, and the dark band. Every product component still works
    inside it, because it reads the same tokens the scope re-tunes. One
    `Button.jsx` serves a scanner at 56px and a landing page at 44px.
  - **The dark band** (`.ed-mk-section--band`) re-maps the colour roles in
    scope — the same trick as dark mode applied to one region — so a Button,
    Badge or Card dropped onto it comes out right without a "dark" prop.
    Teal-300 is the accent there, at 10.3:1 on ink.
  - **Components**: `Section`, `SectionHead`, `Grid`, `Split`, `Tile`, `More`,
    `Chip`, `Wordmark`, `UtilityBar`, `Hero`, `ConfigPanel`/`ConfigQuestion`/
    `Select`, `Flow` (the live-order sequence, CSS-stepped, no video),
    `SetupCard`, `LogoStrip`, `StatStrip`, `Press`, `ServiceStack`/
    `ServiceCard`/`Platform` (five services sitting on the EdgeOS band),
    `LoopDiagram`, `Definition`, `ResultCard`, `VideoPlaceholder`, `Network`,
    `Steps`, `PricingCard`/`PricingRule`, `Faq` (native `<details>`, no JS),
    `CtaBand`, `Doors`, `Footer`, and `SiteHeader` (disclosure mega-menus and
    a drawer; the only client component). `SiteHeader` takes `tone="ink"` for
    the dark header: bar and panels are ink, the wordmark stays teal. Hovering a
    top-level item dims its siblings rather than painting a pill behind it;
    hovering a menu item turns its name teal and its description white. Menus open on hover with a mouse and on click with anything else. The
    panel is full width: three quarters sub-menu (one column per group, an
    icon and a name per item), one quarter related content (`aside`: a card
    and a list), and a footer strip carrying the `lead` link (a waving hand, a
    sentence, an arrow that grows its tail on hover) and optionally `footer`
    links. The sub-menu sets the panel's height; the aside fits inside it,
    its card fixed and its list scrolling. The aside's label sits on the
    same line as the group labels. Its `links` show a small white title
    over a grey line; on hover the title turns teal and the line white.
  - **RULE 05 — no placeholder facts.** `<Pending>` renders a dashed slot
    where a number, logo or city is not yet verified. `StatStrip`,
    `ResultCard`, `Network` and `Press` all route unverified values through
    it, so an invented figure cannot reach a page by accident. The current
    site contradicts itself (75+ vs 100+ warehouses, 50+ vs 80+ customers);
    this is the mechanism that stops the next one doing the same.
  - **One brand button per viewport.** `variant="brand"` on the hero action
    only; `primary` (ink) everywhere else. RULE 04, restated for a page that
    scrolls.
  - **Announcement bar** (`react/marketing/Announcement`): the one-line strip
    above the header — newsletter, report, event, offer. Three formats in
    one component (whole-line link, text + link, text + button), three tones
    (ink, brand, tint), a close button on every bar remembered per `id`,
    and an `end` slot at the right edge for a small text button (Login).
  - **Prompt** (`react/marketing/Prompt`): the requirement composer — a
    large text field, a website-URL field bottom left, attach and voice
    buttons bottom right, one submit (or `submit={false}` for Enter only) —
    with `.ed-mk-glow` for the dark, lit backdrop and `WaveMesh`, a teal
    wireframe wave surface drawn as deterministic inline SVG, for the dark,
    lit backdrop behind it. The "describe it in your own words" first touch.
  - **Explorer** (`Explorer`, `ExplorerNav`, `ExplorerPanel`, `FeatureCard`):
    a side list and panels — one quarter areas, three quarters content as
    feature cards, either one chosen panel or all of them stacked in a
    stream with the list highlighting as you scroll. The Services page is
    built on it.
  - **ShowcaseCard**: image on top, title and a line below; as a link it
    lifts on hover, an arrow appears beside the title and a teal light on
    its edge follows the cursor (`spotlight` pointer handler). `ExplorerPanel` takes `eyebrow` and `cols={3}`.
  - `Footer` takes `tone="ink"` for pages that are dark to the bottom.
  - **Hero `variant="bento"`**: copy on the left, a `Bento` on the right.
    Headline, lede and call to action sit as one group at the vertical
    middle of the bento's height. Spacing steps 1n, 2n, 3n: headline to
    lede, lede to call to action, call to action to the logo marquee.
    The headline is capped at 3rem in this hero, and on narrow desktops the
    bento grows with the copy so they share a height.
    The bento meets the header and bleeds to the window's right edge
    (full width on phones); its blocks have square corners.
  - **Bento** (`Bento`, `BentoTile`, `BentoHub`, `BentoOrbit`): three
    blocks stacked vertically, 1 : 2 : 1, the middle one the hub with the
    mark. One set of rings centred on the hub runs behind all three, so
    they read as connected; arcs travel round the rings and a pulse
    ripples out. One block is open at a time, at twice the height, the
    rings sliding with the hub (Shopify's unified-commerce strip, turned
    vertical). The open block cycles every two seconds (`cycle`, via the
    client `BentoMotion`); the block under the mouse stays open. On the
    dark tone the blocks take the page's ink, so the rings, broken by the
    gaps, are what mark them out. No glow behind the hub or around the
    mark. The drawing fades out toward the bento's outer edges
    (`--ed-mk-bento-fade-x`, `--ed-mk-bento-fade-y`) so it melts into the page. `orbit` puts channel tiles on a ring that
    circles through the bottom block. `tone="dark"` (default) or `"light"`.
    Motion stops under reduced motion; the hover needs a mouse.
  - **ExpandOnScroll** (`react/marketing/Expand`, client): a panel that
    widens from inset sides to full width as it scrolls in, its content
    rising into place (Freshworks' platform panel). `tone="light"` puts
    the light roles back inside it for a dark page.
  - **ShowcaseTabs** (`react/marketing/ShowcaseTabs`, client): tabs over
    copy · product screen · one figure; the parts enter from the left,
    below and right on each switch. Arrow keys move between tabs. Each
    tab can carry an icon in the label's colour; the row centres when it
    fits and scrolls from the first tab when it does not. The panel's
    heading stays on one line on wide screens.
  - **Screen**: a product-screen frame; without `image`, a dashed slot.
  - **ScrollCards** (`react/marketing/ScrollCards`, client): a pinned
    stage under the header; the page's scroll moves the cards sideways,
    first to last, with the front card's copy on the left, then the page
    scrolls on. Passed cards fade out, the next waits dimmed. A swipe row
    on phones. `lead` adds space above in multiples of the stage's own
    top space (lead={1} doubles the gap from the section before).
  - **SystemCard**: a system drawn as a small product card — icon, name,
    line, and three capabilities as a tree.
  - **LoopHalo** (`react/marketing/LoopHalo`, client): Attio's halo — a
    half circle exactly as wide as the page under a small line and a large
    title; the section ends at its equator, so the rim meets both page
    edges and the black runs straight on into the next section. The rim
    is lit by a conic band of teals at three blurs; scrolling sweeps the
    glow from the left edge over the crown to the right, completing the
    halo. `nodes` sit on the rim and light as the glow reaches them;
    `inner` sits inside the dome. Hairlines and drifting streaks behind.
  - **RuledColumns**: columns under a small label, each with a hairline on
    top — title, a line or two, optional link.
  - **LoopCompare**: open loop against closed loop — muted dashed steps
    ending at a wall, then teal steps with a drawn return path.
  - **ShowcaseCard `media`**: any node in place of the image — an
    illustration or a live figure — on a dark ink ground.
  - **Footer `art`**: a visual under the brand description; a compact
    bento (`ed-mk-bento--footer`) fits the brand column, fading on every
    side. A Hero with no `aside` sets one column of copy, as tall as the
    first screen below the site chrome (`--ed-mk-chrome-h`), with the
    headline group at its vertical middle.
  - **Hero `align="center"`** centres the copy (one-line headline with an
    optional smaller `.ed-mk-display__sub` line) and `ledeAs` sets the
    lede's element (e.g. `h2`). The one-column hero spans the container
    with a one-line headline; the space above the headline equals the space
    between the actions and the logo strip, and the rest falls below.
    Its lede is a step quieter than a section lede (16→17px, not 17→20).
  - **Compact buttons** (`.ed-btn--compact`, `.ed-btn--line`): 40px tall,
    rounded rather than pill; `--line` is ink with a white edge.
  - **LogoMarquee `variant="strip"`**: Stripe's logo band — equal cells
    between hairlines, no edge fade, no label.
  - **Setup builder** (`Builder`, `Ticks`/`Tick`, `SetupBoard`): the
    configurator as a section. The questions sit in a left column a quarter
    of the row (never under 20rem, so three option boxes a row keep their
    labels whole); the board fills the rest. `Tick` is a real checkbox in a
    box with an icon. `SetupBoard` lists every service from the start —
    `on` lights one, `on: false` dims it — with the system under them all as
    a full-width last row, so changing an answer changes the board rather
    than swapping a card. On the band it sits just off the ink, not on grey,
    and the native select keeps a dark list.
  - **A question in two halves** (`.ed-mk-builder__halves`): the options on
    the left as row ticks (`<Tick row>`, no icon), and on the right what each
    ticked option opens up (`.ed-mk-picks` groups of `<Tick row size="sm">`).
    **`Mark`** is a platform's logo, or its initial on its brand colour until
    the logo file arrives. `SetupBoard` takes `chips` — what was picked, shown
    under the title. The builder's left column is now at least 22rem.
  - **Stacked builder** (`<Builder stack>`): the questions in a row on top
    (`BuilderField` each — a select, a `Dropdown`, a `TextField`), the board
    the full width below. **`Dropdown`** (`react/marketing/Dropdown`) is a
    select-looking button over the system's `Popover`, holding anything —
    here a nested list (`.ed-mk-nest`, children on a guide line under a ticked
    parent). **`SubTabs`** (`react/marketing/SubTabs`) are left-aligned tabs
    with counts whose panels stay in the page. `SetupBoard` takes `aside`
    (actions right of the title) and `children` (`BoardBlock`s in ruled parts)
    in place of its built-in blocks; **`BoardCards`** are service cards that
    light, dim or stay neutral, marked *Recommended*; **`BoardBrands`** puts
    brand names in equal cells. The board prints light, every tab's cards
    under its tab's name.
  - **`InstrumentBoard`** (`react/marketing/InstrumentBoard`): six live
    tiles on a framed board (corner screws, hatched tiles, a mono label and
    a status dot each) beside a readout of the chosen one — title, a serif
    line, the lede, a flat screen, "Instrument n / 6", a link and a pager.
    Hovering a tile chooses it while its figure answers the same pointer;
    a click, the arrow keys (across and down the grid, Home/End) and the
    pager choose too, and the readout fades out, swaps and fades back in.
    Light on purpose, on the system's neutrals and teal-600.
  - **`Prompt`** takes `lead` (anything at the left of the tool bar; with
    `url={false}`, in the URL field's place), `thin` (less padding, smaller
    tool buttons) and `rows`. A `Dropdown` in a narrow field drops the
    secondary count (`.ed-mk-dd__more`) and keeps the logos.
  - **Hero with a search**: a one-column hero whose copy ends in
    `.ed-mk-hero__search` (under the logo strip) spaces itself with one
    measure, `--ed-mk-hero-n` (clamp(56px, 11.4svh, 120px), about 98px on a
    laptop): above the headline, from the actions to the strip, from the
    strip to the search and after it. It clips sideways for the wave behind
    the box.
  - **`Prompt`** takes `tools` (in the bar before the buttons; a scope select
    is styled as `.ed-mk-prompt__scope`) and `submitStyle="icon"`: a round
    send button with a teal edge (`.ed-mk-prompt__send`), named by
    `submitLabel`.
  - **Hero with a search** now reads headline · lede · search ·
    `.ed-mk-textlinks` (text links in a centred row, a hairline between
    each; stacked on a phone) · logo strip, n above the headline, from the
    links to the strip and after it. `.ed-mk-searchadd--first` puts the
    search's fields above its box.
  - **`ReportDialog`** and **`ReportSection`** (`react/marketing/Report`):
    a white report in the system's `Modal`, whatever the page behind it —
    a header (title; a tag, an edit button and close), ruled sections in a
    body that scrolls, and a thin footer (`helpful` left, `actions` right).
    Classes for its content: facts and chips, challenge items, service
    cards, brand cells and an inline email gate. It prints alone and open.
    `Prompt` takes `allowEmpty` (send with an empty box when fields outside
    carry the answer) and `inputId`.
  - **`StepFlow`** and **`StepScreen`** (`react/marketing/StepFlow`,
    client): steps side by side, joined by a line of light. On a wide
    screen the section holds still while the page scrolls; the line runs
    left to right and each step comes live as it is reached — its screen's
    numbers count up (`data-to`), bars fill and checks tick (`data-at`),
    paths draw (`data-draw`), and its status turns from working to done.
    Stacked on a narrow screen; all there under reduced motion.
  - **`StepCard`** (`react/marketing/StepFlow`) and
    **`.ed-mk-stepflow--cards`**: each step as a tall dark card — title and
    a line at the top, and its panel filling the rest over a teal glow, a
    line of light along its foot. As the step plays the glow swells and the
    panel rises, and the panel runs from before to after at its `data-at`s
    (bars re-sort, a floor plan rearranges, a move completes, a graph
    climbs). Panel classes: `__cost`, `__rows`, `__floor`, `__ntitle`,
    `__tasks`, `__sales`, `__graph` (the floor plan and graph grow to fill),
    and `.ed-mk-swap` (the second child replaces the first). `data-draw`
    takes `--d0` (start drawing partway through the step); `StepScreen`
    takes `className` and `icon` (in place of the window dots); a step's
    own `title` is optional; `StepScreen` with no `title` or `status` has
    no bar. The cards share rows (subgrid), so their panels start level
    and are one height; stacked, a common minimum keeps them one size.
    StepFlow now holds still on every wide screen
    (961px and up) from the moment the whole section is on screen; where the
    screen is too short for it, its content is scaled down to fit
    (`.ed-mk-stepflow__fit`, `--fit`), so the line always runs 1 → N with
    all of it in view.
  - **`DotMap`** (`react/marketing/DotMap`, client): a country drawn as a
    field of dots (rings of [lon, lat] in, a hex grid out, in one path),
    places on it, and a row of filters under it — hovering, focusing or
    tapping one lights the places tagged with it and names them; the rest
    dim. `layout="side"` puts the map left and the filters right as a
    list of text with hairlines between, the two centred on one line;
    `listSide="left"` puts the list on the left (stacked on a narrow screen; in
    the map halo, sized to stay inside the arc). **`LoopHalo`** takes `head` (a heading of your own, at the other
    sections' size) and `.ed-mk-halo--map` (the dome grows under the arc to
    hold a DotMap; the page's black covers the planet's lower half, so
    only the arc shows).
  - **`.ed-mk-textlinks--buttons`**: the hero's ways to start as pills,
    an icon before each label (teal), hovering to a teal edge; stacked full
    width on a phone. Icon library: **`phone`** (seed, Material `call`).
  - **`FieldBar`** and **`FieldBarItem`**: a few questions in one rounded
    strip, a hairline between each and a slow teal light round its edge;
    each a small mono label over a bare control (a `Select`, or a
    `Dropdown` with `matchWidth={false}`). Stacks on a phone; light inside
    the report. `Dropdown` takes `onOpenChange` and `matchWidth`.
  - **`SiteHeader`** takes `compactAfter` (a selector) and `compactAction`:
    once that element has scrolled up under the header, the wordmark
    cross-fades to the E. monogram while its slot narrows (the menus slide
    left), and `compactAction` slides in left of the CTA; scrolling back
    up undoes it, all eased. The header's brand is now
    `.ed-mk-header__brand` (wordmark and mark in one slot).
  - **`Carousel`** (`react/marketing/Carousel`, client): cards (media on
    a hatched plate, a title, up to three lines, all one height) with the
    current one centred and its neighbours peeking; it moves on by itself
    every `interval` ms (default 1000) and wraps round without jumping
    back, with round arrow buttons over the media. Still while hovered,
    focused, off screen, or under reduced motion. `CarouselHost` (a
    context: `active`, `held`, `onRound`) lets a host hold a hidden one
    still (deferring its cards' media), hold the shown one, or take over
    after its last card.
  - **`InstrumentBoard`'s readout** keeps one height: every tile's readout
    is stacked in one place (so all are in the page) and shares one set of
    rows (subgrid), so the title, lede, strip and media each start at the
    same height whichever is shown; the chosen one fades in. The title
    links to the item's `href` (with a small arrow); the foot link is off
    unless `linkLabel` is given. The pager is a row of dots under the
    readout, not a column inside it. Items take `stats` (a strip of bold figures under the lede,
    `.ed-mk-instr__stats`) and `media` now suits a `Carousel`, which runs
    only while its readout is shown; once it has shown its last card the
    board moves to the next tile, touring every service, and all of it
    holds while the pointer is on the board or the readout. The tiles sit
    centred in their frame, against the readout's height. The eyebrow
    (`readout`, `live`) and the count are off by default; `linkLabel`
    takes text as well as a function.
  - **`Flyout`** (`react/marketing/Dropdown`): a hierarchical dropdown's
    next level — a panel beside a row of a Dropdown's panel, against its
    right edge (its left when there's no room), level with the row. Classes:
    `.ed-mk-nest__row` and `.ed-mk-nest__more` (a parent row and its
    chevron), `.ed-mk-dd__panel--menu` (a compact 280px panel, so the
    flyout fits beside it). Dropdown panels no longer show a focus outline
    on the panel itself.
  - **Report as a sheet**: `ReportDialog` takes `sheet` (a module the
    width of the window, from a small gap under its top to the bottom edge,
    top corners rounded, rising from below), `strip` (under the header),
    `aside` (splits the body: the aside in the left quarter, the report in
    the right three, each scrolling on its own; stacked on a narrow screen)
    and `footStart` (the footer's left; `helpful` still works). Classes for
    it: `.ed-mk-report__textbtn` (a text button), `.ed-mk-report__gate--start`,
    `.ed-mk-report__sent`, and a textarea in `.ed-mk-report__ask`. The
    answer as tables: `.ed-mk-report__table` (`--solution`), with
    `.ed-mk-report__dot`, `__src`, `__kind` (a small type icon) and
    `__tags` (key highlights as pills); section labels coloured by
    `.ed-mk-report__sec--challenges` (orange) and `--solution` (teal);
    rows stack as labelled cards on a phone. The sheet's frame clips
    rather than hides, so focus can't scroll it.
  - **Calmer motion** (from the site review: one or two moving things per
    view). `ScrollCards` takes `pinned={false}` — the swipeable row at
    every width, with arrow buttons on a wide screen (`.ed-mk-hscroll--free`,
    `.ed-mk-hscroll__nav`) — so the page needn't hold. `Carousel` moves
    every 3.5s by default (was 1s) and has a pause button
    (`.ed-mk-carousel__pause`; it also stops a host's tour). The FieldBar's
    edge light sweeps once as it appears, then stays still. LoopHalo's
    streaks are four, slower, and run only while the section is on screen.
  - **`Popover`** keeps to the screen: it opens below when it fits, else
    on the roomier side, and is never taller than that side's room (its
    contents scroll), so a long list no longer runs off the top or bottom.
  - **Report header and bar, tidied**: `ReportDialog` takes `titleAside`
    (beside the title, after a hairline — a small "Trusted by" line there
    rather than a strip of its own). The `bar` runs the sheet's full width
    with its note under it as a quiet tag. `Dropdown`'s children may be a
    function of `{ close }`, and `.ed-mk-dd__options` / `.ed-mk-dd__option`
    give it a single-choice list (a tick on the chosen row), so a select
    can wear the same panel as the multi-choice dropdowns.
  - **Report, carried on**: `ReportDialog` (`sheet`) takes `bar` — a row
    under the strip, before the split, for the questions asked again (a
    FieldBar, then `.ed-mk-report__barnote`). With `origin` the sheet
    fades in where it stands and the bar's FieldBar starts over the search
    the visitor just used, gliding into place and widening as it goes.
    The aside can be a chat: `.ed-mk-chat__head`, `.ed-mk-chat` (a thread
    of `.ed-mk-chat__msg`, `--you` on the right in deep teal, ours on the
    left beside `.ed-mk-chat__avatar`), `.ed-mk-chat__bubble`,
    `.ed-mk-chat__chips`/`__chip` and `.ed-mk-chat__typing`, over a faint
    dot grid, with `.ed-mk-report__ask` as its composer. The thread hides
    on a narrow screen (the bar asks there).
  - **One palette for the report sheet**: deep teal (teal-950) only for
    what the visitor controls — the bar and the footer's primary action
    (the secondary outlined to match); the visitor's chat messages in a
    light teal tint, ours white; orange only for the challenges. Each
    table carries its section's colour down its left edge with a tinted
    header row; labels take a count (`.ed-mk-report__count`) and sources
    show as tags (`.ed-mk-report__srctag`, `--said` for the visitor's own
    words). The "Trusted by" names are quieter.
  - **Report, linked and next-stepped**: tables marked
    `.ed-mk-report__table--linked` light a row (`is-lit`) and dim the rest
    (`is-dim`), so a challenge shows the services that meet it and back;
    `.ed-mk-report__hint` beside a label says so (hidden on touch).
    One-tap replies over the chat's composer (`.ed-mk-chat__suggest`). A
    deep-teal card for the next step (`.ed-mk-report__cta` on a band, with
    `__cta-copy`, `__cta-form`, `__cta-done`).
  - **The answer as pairs** (`.ed-mk-report__sec--pairs`,
    `.ed-mk-report__table--pairs`): one table, a row per challenge (title,
    then what's in the way) beside the services that solve it
    (`.ed-mk-report__fixes`, each named, then why), and the rest of the
    setup on a line (`.ed-mk-report__rest`). Next steps side by side
    (`.ed-mk-report__next`): the deep-teal website card and a "keep a
    copy" card (`.ed-mk-report__keep`, `__keep-copy`, `__keep-actions`,
    `__keep-form`) for Share and Download, so the sheet needs no footer.
  - **Report, asked in place**: `ReportDialog` takes `origin` (a ref to
    what opened it) and rises out of it. Classes for a first section that
    asks again: the FieldBar, a one-line ask with a send button
    (`.ed-mk-report__ask`, `.ed-mk-report__send`) and a thin "Trusted by"
    strip (`.ed-mk-report__trust`).
  - **`JourneyLoop`** (`react/marketing/Journey`, client) and `Hero`'s
    **`backdrop`**: the getting-started journey as a background that plays
    on its own — a hairline world (grey structure, teal light) seen through
    a camera that walks up to a dock door as it rolls up, goes down a rack
    aisle, out on the highway behind a truck and up over the network
    running as one loop, then fades and starts again (about 30 seconds).
    Colours come from the tokens; it draws only while on screen, and is a
    still of the dock door under reduced motion. The backdrop is the
    hero's width and the first screen's height at most, fading out toward
    its foot.
  - **Glow button** (`.ed-btn--glow` + `Spotlight`, client): teal label on
    white; on hover the button goes black with a light-teal label, and a
    light-teal edge light covers about half the border, centred on the
    cursor.
  - **LogoMarquee**: monochrome logos drifting left with faded edges;
    pauses on hover, still under reduced motion. A logo without `src`
    shows its name in plain type until the file arrives.
  - **`.ed-mk-serif`** and `--ed-mk-font-serif`: a serif italic phrase
    inside an Inter headline (Lora Variable, loaded by the app).
  - **`ed-btn--pill`** inside `.ed-mk`: a pill-shaped button, for marketing
    calls to action only. It replaces the
    utility bar as the first thing on the page; Partners, Careers and Client
    login move to the footer and the three doors.
  - Docs: a **Marketing** group on the site — overview and rules, brand
    (wordmark, colour, type, voice, claims), the component gallery, and the
    landing-page recipe.

### Fixed

  - **`ScrollCards`** on a short window: the stage no longer centres up
    over the section before it. It scales down to fit (`--fit`), keeping a
    gap above and below, and its lead never goes negative. On a phone it
    keeps a section measure above its heading.

## [0.8.0] — 2026-09-28

### Added
- **A second kind of table**: `.ed-table--managed` plus `react/useColumns`.
  The first kind is fixed — somebody chose the column order and it is the
  same for everyone. This one lets the reader pin columns into view and drag
  the rest into the order they think in. Everything else is the same table:
  density, zebra, severity, sticky head.
  - **Reordering is keyboard-first.** Tab to a grip and press the arrow keys.
    A drag handle with no arrow-key path is a keyboard trap under WCAG 2.1.1,
    and it is the failure almost every reorderable table ships with. Drag is
    the second way in, never the only one.
  - **Focus follows the column, not the slot** — otherwise the second arrow
    press moves whatever slid into the position you just left. Verified: two
    presses move one column two places.
  - **Pinned columns are always leftmost**, whatever the drag order says. A
    pinned column floating in the middle would stick to the left edge anyway
    and land on top of whatever is actually there.
  - The `left` offsets are measured from the rendered header and written
    inline, because which columns are pinned changes at runtime and CSS
    cannot know. Verified cumulative: the second pinned column sits at
    exactly the first one's width, and its body cells match.
  - Only the **last** pinned column carries the boundary rule; one after
    every pinned column turns the frozen block into a little table of its own.
  - Controls appear on hover and focus, but a **pinned** column keeps its pin
    visible — that one is state rather than an offer.

### Changed
- `Th` takes **`pin`** and **`grip`**, and `useColumns` gained `thProps(id)`,
  so a managed header is one spread: `<Th {...cols.thProps('order')}>`.
  They are prop *bags* rather than booleans-plus-callbacks, so the header
  stays ignorant of where the state lives — `useColumns` is one source, a
  store or a URL param is another, and `Th` does not need to know.
- `Table` takes **`managed`**. It wins over `pinFirst`: the two are different
  answers to the same question — one column chosen by whoever built the
  screen, versus columns chosen by the reader.
- `THead` forwards its ref, which `useColumns` needs to measure the rendered
  header for the pin offsets.
- The pin and grip glyphs are inlined in `Table.jsx`, like Badge's remove
  glyph, so the package still ships no icon dependency.
- **The pin is a tilted pushpin, and there is only one drawing of it.**
  Pinned is signalled by colour — the stroke turns teal — rather than by a
  filled variant, so there is no second glyph to keep in step with the first.
  It is drawn upright and rotated 45°: the rotated coordinates would be
  unreadable and impossible to adjust, and a transform is exact where
  hand-derived beziers are not.
  - Scaled to 0.88 about the centre as well. At 45° the upright 14×20 box
    spans the full 24 diagonally, so the 1.8 stroke — centred on the path,
    half of it outside — was clipped on all four edges. Measured before and
    after: 0–24 became 1.42–22.58.

### Fixed
- Five captured specimens (`content/*.html`) had `.note` blocks with two
  paragraphs. `.note` is a two-column grid, so the second one wrapped into
  the narrow key column and rendered about three words wide. The earlier
  pass fixed the JSX pages and missed these, because they are captured HTML.

## [0.7.0] — 2026-09-28

### Changed
- **The primary button is dark neutral, not teal.** `--ed-primary-surface`
  is neutral-950 (15.02:1 under white), inverting to neutral-25 in dark mode
  because a near-black button on a dark page is invisible.
  - A deliberate trade: teal stops marking every submit and goes back to
    marking identity, so the one `brand` button on a screen means something
    again. A brand colour on every submit button is a brand colour on nothing.
  - **`--ed-action` stays teal and keeps its other jobs** — input focus, the
    checkbox fill, the selected menu row. Those are brand moments, not commit
    moments, which is why this needed a new role rather than a redefinition.
- **Secondary is a filled grey, not a bordered white.** Beside a solid dark
  primary a bordered button reads as the weaker of two outlines; filled, the
  pair reads as two weights of the same thing.
- **Ghost is neutral too.** With a neutral primary, a teal ghost would have
  been the most brand-coloured thing on screen while being the least
  important — the hierarchy inverted.
- Contrast suite is **476 pairings**, up from 452.

### Fixed
- The Button page claimed secondary "carries a border, not a fill" and that
  primary was `#008277`. Both were true until this release and false after
  it — corrected alongside the change rather than after someone noticed.
- Six contrast pairs were still labelled "primary button" while measuring
  `--ed-action`, which no longer fills a button. Relabelled to what they
  actually guard.

## [0.6.0] — 2026-09-28

### Added
- **Soft nav variant** (`.ed-nav--soft`) and ten `--ed-nav-soft-*` roles.
  Grey rail, white selected pill, 20px icons, carets on groups rather than
  items, tight rows inside a group and a large gap between groups.
  - The pill carries `elevation-1`. White on neutral-100 is **1.26:1**, far
    too little to read as a state on contrast alone, so the shadow supplies
    the edge the value cannot. The one place in the system where a state
    leans on elevation, and deliberate: the alternative is a darker pill,
    which the variant exists not to have.
  - The selected sub-item takes the pill too, and keeps its dot: the pill
    says "this row", the dot says "and it is a page, not a section". Rows
    carry 3px of margin so two adjacent pills do not merge into one tall
    rectangle — with a shadow and no border they otherwise would.
  - One expanded parent at a time. Opening a parent collapses any other.
  - The caret beside a group name is **scenery, not a control**: the
    affordance for a popup that has not been built. It is `aria-hidden`,
    has no handler, and does not rotate — rotation would imply an
    open/closed state there is none of. It becomes a real button with
    `aria-haspopup` when the popup exists; until then a button that does
    nothing is worse than no button, because a keyboard user lands on it.

### Fixed
- `.note` is a two-column grid, so a second `<p>` inside one wrapped into
  the narrow key column. Seven notes across the site were rendering their
  second paragraph three words wide.

### Changed
- Contrast suite is **452 pairings**, up from 416.

## [0.5.0] — 2026-09-28

### Added
- **Icon library** (`icons/`, `react/Icon`, `icon.css`). Every icon the
  seller dashboard and the picker app use — 100 names — in one library with
  two fill states, two paths each: a **body** that takes the text colour and
  **one accent** on `--ed-icon-accent`. Rules are `docs/icon-brief.md`.
  - **Outline is monochrome; the accent belongs to the filled state.** Both
    states draw the same two paths, so the roof, the lid and the awning are
    all still there when outlined. The component paints the accent in the
    body colour unless `filled`, so teal means *this one is current* rather
    than decoration every row carries at once.
  - **Twelve drawn, 88 seeded.** The seeds are Material Symbols Rounded
    (Apache-2.0, `icons/THIRD_PARTY.md`) on the brief's own grid, body path
    only, so the set is complete on day one. `icons/manifest.json` records
    each icon's status, version and near pairs; `icons/CHANGELOG.md` records
    what moved. A seed becomes `drawn` the moment its file changes.
  - **No strokes.** What reads as an outline is a filled ring with the
    counter punched — the way the brief says, and unlike the stroked preview
    on the nav decision page, which the library now replaces.
  - `lint:icons`, in `npm test`: viewBox, two paths, fills, no
    strokes/groups/effects, 40-unit grid, 800-unit live area, accent share
    and placement — errors on drawn icons, warnings on seeds. `npm run build`
    regenerates `icons/index.js` and the manifest's computed fields; CI fails
    if either is stale.
  - `icon.css` carries the rule the 0.3.0 notes promised: on a primary,
    brand or danger button `--ed-icon-accent` collapses to the body colour,
    because nothing teal reads on teal.
  - Docs: `/components/icon` — a contact sheet at 14/16/20/24/32 on white and
    near-black, the near pairs at 14px, and the list of icons whose fill state
    equals their outline (41 today), which the apps need to know.

### Changed
- CI's stale check covers `icons/` as well as `dist/`.
- `react/Icon` accepts `children` as well as `icon`, so an app can wrap a
  glyph it has not migrated yet in the same sized box.

## [0.5.0] — 2026-09-28

### Added
- **Light nav variant** (`.ed-nav--light`) and nine `--ed-nav-light-*` roles.
  White ground, neutral-200 selected panel, neutral-950 text.
  - **The two variants move the panel in opposite directions**, and that is
    forced rather than stylistic. On dark it lifts (neutral-800 on
    neutral-950, 1.63:1). On light a lift barely registers — white on
    neutral-100 separates at only 1.26:1 — so it darkens instead
    (neutral-200 on white, 1.53:1).
  - Hover sits between the ground and the panel, so hovering a selected row
    deepens it rather than erasing it.
  - It carries a right border; a white rail is 1.12:1 against a neutral-50
    canvas and has no edge of its own.
  - In dark mode it steps back to dark chrome. A bright rail beside a dark
    page is glare, not contrast.

### Fixed
- **The focus ring was the same hue as the accent it surrounds, in both
  variants.** On dark, ring teal-300 against accent teal-400 separated at
  **1.28:1**; on light the two were the *same value*. A focused selected item
  lost its accent into its own outline. The ring is now neutral — **white**
  on dark, **ink** on light — 2.38:1 and 3.94:1 clear of their accents.
  Two brand colours from one ramp never separate well; the accent carries
  meaning, so the ring gave way.
- The light accent is **teal-600** rather than teal-700: lighter, and clear
  of the ink ring. At 3.07:1 on the panel it is the tightest pair in the nav,
  past the 3:1 a graphic part needs but without much room.

### Changed
- Contrast suite is **416 pairings**, up from 364. Two of the new ones
  measure *separation* rather than legibility — the only pairs that do —
  so the ring/accent collision cannot come back unnoticed.

## [0.4.0] — 2026-09-28

### Added
- **A platform-neutral token layer.** `dist/tokens.js`, `dist/tokens.d.ts`
  and `tokens/resolved.json`, generated from the authored CSS by
  `npm run gen:tokens`. 153 tokens in each of the four modes.
  - **`var()` is resolved.** React Native, Compose and SwiftUI have no
    custom properties; they need `#008277`, not `var(--ed-teal-600)`.
  - **Modes are pre-composed.** CSS gets dark+warehouse from the cascade —
    two attributes on `<html>`, four real states. A platform with no cascade
    needs the fourth handed to it already merged, in the same order
    `contrast-check.mjs` merges it.
  - `themeFor({ dark, warehouse })` returns the right table. Light is still
    the product; dark and warehouse are added, never inherited.
  - Verified by cross-checking **728 resolved values** against the contrast
    checker, which resolves the same tokens by its own independent code.
    Two resolvers agreeing is a much better check than either alone.
- `lint:tokens-fresh`, in `npm test`. Fails when the generated layer no
  longer matches the CSS. Without it the two would drift the first time
  somebody edited a colour, and a mobile app would ship last month's palette
  while the web shipped this month's. Verified against a planted change:
  exit 1 when stale, exit 0 when clean.

### Changed
- The CSS remains the **authored source**; the token data is an output. A
  generator that round-tripped the CSS would throw away every comment, and
  the comments are where this system keeps its reasoning.

## [0.3.0] — 2026-09-26

### Added
- **Nav** (`nav.css`), eight `--ed-nav-*` roles and `--ed-icon-accent`. Sidebar chrome: the one
  surface that does not follow the page, dark in every mode.
  - The ground is **neutral**, not brand. That is what lets the selected
    highlight read as teal at all — a teal panel on a teal ground is not a
    highlight — and it buys contrast: white sits at 15.02:1 rather than 11.86:1.
  - Selection is a **white filled icon on a neutral panel** (neutral-800,
    9.24:1 for the label), with the icon's **teal accent** carrying the brand
    at 3.89:1. The panel is neutral on purpose: a brand-coloured panel cannot
    host a brand-coloured accent — teal-500 measures 2.93:1 on teal-800 and
    3.04:1 on neutral-800, either side of the 3:1 line. Making the panel teal
    would have cost the accent its saturation.
  - The panel measures **1.55:1 against the ground**, far below the 3:1 a
    state indicator needs to stand alone — which is what "quiet" means, not a
    defect. The panel is the findability signal; the **filled icon and the
    heavier label** are the accessible ones.
  - That division matters because fill is not always available: in Material
    Symbols `apartment` and `bar_chart` are byte-identical across the FILL
    axis, so on icons like those the weight and the panel are all there is.
  - Sub-items have no icon to fill, so the dot is their filled state. It sits
    in the gutter the parent's icon occupies, so the column still lines up.
  - Rows are 48px: a 24px icon — `--ed-icon-lg`, which the space foundation
    already nominates for nav — plus 12px of block padding. Separation is
    space, not rules.
  - The nav defines its own focus ring, teal-300. The page's `--ed-focus` is
    teal-600, invisible on this chrome. A dark surface inside a light product
    does not inherit a focus colour that works.
  - `color-scheme: dark` on the nav, so a scrollbar inside it comes up dark
    even while the product is light.
  - No counts. A number beside every other item turns the nav into a
    dashboard and competes with the one thing it has to say.

- **Two-colour icons.** `--ed-icon-accent` is a role, not a hex, because no
  single teal survives every surface: teal-600 is 4.71:1 on white but 1.89:1
  on a teal panel; teal-300 is 8.11:1 on the nav but 1.85:1 on white. On a
  brand-coloured fill it collapses to the body colour. Drawing rules are in
  `docs/icon-brief.md`; the one that came out of building the preview rather
  than theory is that the accent must stay **outside** the body silhouette,
  since the body flips white/near-black with the theme and an accent sitting
  on it has to clear both.

### Fixed
- The shipped sidebar's unselected state, `text-white/70` on `bg-edg-primary`
  (teal-600), measures **3.12:1** — below the 4.5:1 a label needs, though it
  does clear the 3:1 for an icon. Six further uses at 60% opacity and below
  fail both thresholds. All of it on the product's primary navigation. No opacity could fix it
  there: white at full strength is only 4.71:1, so every reduction fails.
  State cannot be an alpha on that surface.
- Selection on that ground was worse: teal-500, which the Tailwind config
  calls `sidebarActive`, is **1.55:1** on teal-600, and every teal step down
  to teal-50 fails as a label.

### Changed
- Contrast suite is **364 pairings**, up from 324.

## [0.2.0] — 2026-09-22

### Added
- **Badge** (`badge.css`, `react/Badge`). Four statuses, a neutral and a brand
  tone. Replaces 140 status-colour class strings across 30 files, which between
  them reach for twelve hue families — slate, emerald, amber, rose, blue,
  violet, orange, purple, green, sky, indigo and brand — where the system
  defines four statuses and a neutral.
  - `strong` is how one status outranks another of the same kind (Delivered
    over Dispatched). The dashboard solved that with a darker emerald, and
    solved workflow stages (Picked, Packed, Assembly) with indigo and violet.
    Neither needs a hue: rank is a modifier, a stage is a different word.
  - `onRemove` turns it into a removable tag with a real `<button>` whose hit
    area expands to `--ed-target-min` — 44px in warehouse mode — without moving
    a visible pixel.
  - Carries no warehouse rules of its own. The padding follows
    `--ed-pad-chip-*` and the status tints become solid blocks because the
    colour foundation already redefines them for that mode.
  - One exception to that: in warehouse mode the plain tint is already a
    solid block, so `strong` would land on the identical colour and rank
    would silently disappear — which is the only thing it is for. It steps
    to the deep end of the ramp there instead. Caught by rendering the page
    in warehouse mode, not by the contrast suite, which had nothing to
    compare. All five deep steps are now measured.
- **Tooltip** (`tooltip.css`, `react/Tooltip`). Replaces the native `title`
  attribute, used in 17 places across the two apps and invisible in the picker
  app entirely, which is touch-only. WCAG 1.4.13 is built in: dismissible with
  Escape, hoverable, and it never times out. Lives in the top layer through
  `popover="manual"`, so there is no z-index to choose.
  - Attaches with `aria-describedby`, which supplements a name and cannot
    supply one — an icon-only button still needs its own `aria-label`.
  - Does not open on a non-mouse pointer. Touch has no hover, and a bubble the
    user cannot dismiss by moving away is worse than none.
- `--ed-tooltip-surface` / `--ed-tooltip-text`: a real colour role that inverts
  with the theme — dark over the light product, light over the dark one. Both
  directions measured; the contrast suite is now 304 pairings, up from 296.

### Changed
- `build/bundle-specimen-css.mjs` now bundles twelve stylesheets.

## [Unreleased]

### Added
- `lint:tokens` — fails on a reference to an `--ed-*` custom property the
  system never defines. A typo there is silent: CSS drops the whole
  declaration, so `gap: var(--ed-space-7)` where no such step exists becomes
  `gap: 0` and a layout quietly collapses. It found three on the docs site the
  day it was written. A declared fallback is treated as deliberate.
- `build/contrast-check.mjs` now exports `measure()`, `summary()` and
  `contrast()`, so the docs site can state measured numbers rather than carry
  a copy of them. Running it as a CLI is unchanged.
- `./build/contrast-check` added to the exports map.

### Changed
- `npm test` now runs four checks: contrast, grid, scale and tokens.

## [0.1.0] — 2026-09-17

First tagged version. Three foundations, six components, three build-time
checks, and a React layer for the pieces that need behaviour.

### Foundations
- **Colour** — six OKLCH ramps generated from `#00a699` at hue 185.07°, twelve
  steps each, spaced evenly in perceptual lightness. Two invariants hold across
  every ramp and are enforced by `npm test`: step 600 is ≥ 4.5:1 on white, step
  500 is ≥ 3.0:1. Neutrals carry 7% chroma at the brand hue so greys belong to
  the palette rather than sitting beside it.
- **Type** — Inter for UI, JetBrains Mono for identifiers. An eleven-step
  scale. IDs, SKUs and bin locations are set in the mono face deliberately: it
  disambiguates `0`/`O` and `1`/`l`, which matters when someone is reading a
  label off a carton.
- **Space** — a 4px grid, control heights, icon sizes, radii, elevation and
  z-layers.

### Components
`button`, `card`, `table`, the `input` family, `modal` (native `<dialog>`),
and the `menu` family (`Menu`, `Select`, `MultiSelect`, `CascadeSelect`,
`TreeSelect`, all native `popover`), plus `Popover` — a controlled panel for
screens that already own their open/closed state.

### Modes
Light is the product. Dark and warehouse are *added* modes, reached only by an
explicit attribute the app sets — never inherited from the operating system:

```
<html>                          light  (the product)
<html data-theme="dark">        dark
<html data-mode="warehouse">    warehouse
both attributes                 compose
```

### Checks
- `check:contrast` — 296 measured pairings across all four states, exits non-zero on failure
- `lint:grid` — spacing, radius and icon sizes against the grid
- `lint:scale` — type scale, bridge-aware for apps still on Tailwind defaults
