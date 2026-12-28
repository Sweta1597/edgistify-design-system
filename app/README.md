# app

App-only. Consumed by the product apps (the **EdgeWMS** project: seller dashboard, picker app, support docs, support admin), together with `core`. The website never imports this.

- `css/nav.css` the sidebar nav: soft and light variants, the labelled rail, the tile rail (`.ed-nav--tiles`), the floating panel (`.ed-nav-panel`) and the flyout (`.ed-nav-flyout`)
- `css/shell.css` the app frame: one dark ground (`.ed-shell`) that the nav and the page share, the page as one rounded block (`.ed-shell__page`, `__bar`, `__body`), and a stacked form for the phone app (`.ed-shell--stack`, `__chrome`, `__btn`, `__tab`)
- `css/list.css` the list page: title and actions (`.ed-list`), outlined figures (`.ed-stats`), tabs with counts (`.ed-segs`), filter chips (`.ed-filter`), the list table (`.ed-table--list`) , the floating selection bar (`.ed-selbar`) and a record open beside the list (`.ed-split`)
- `react/` app-only React components go here as they are built
- `docs/` nav implementation brief

Import it with `@edgistify/design-system/app.css` after `core.css`.

**Rule:** `app/` may import from `core/`, never from `web/`.
