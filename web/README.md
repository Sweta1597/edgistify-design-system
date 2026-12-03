# web

Website-only. Consumed by the public website (the **New Website** project), together with `core`. The apps never import this.

- `css/marketing.css` the `.ed-mk` marketing scope and its components
- `css/kraft.css` kraft art and AI chat icon styles (needs `core/motion.css`)
- `react/` the marketing kit: SiteHeader, Section, Tile, hero and showcase pieces (BentoMotion, LoopHalo, Spotlight, …), `KraftArt`, `AiChatIcon`
- `illustrations/kraft/` the kraft cut-paper drawings and scenes (built by `npm run kraft:build`)
- `docs/` illustration brief

Import it with `@edgistify/design-system/web.css` after `core.css`, and components from `@edgistify/design-system/web/react/<Name>`.

**Rule:** `web/` may import from `core/`, never from `app/`.
