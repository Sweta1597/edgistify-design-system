# core

Shared by the website and the apps. Everything here is safe for both sides.

- `css/` foundations (primitives, semantic, type, space, motion, dark-auto) and shared component styles
- `react/` shared components: Button, Card, Table (+ useColumns), Input, Modal, Menu, Popover, Badge, Tooltip, Icon, Logo
- `tokens/` colour and type tokens as JSON, plus the resolved token layer (`tokens.js`) for non-CSS platforms
- `icons/` the two-colour icon library
- `brand/` the mark and wordmark
- `docs/` icon brief, motion brief

Import it all with `@edgistify/design-system/core.css`, or single files as `@edgistify/design-system/core/<name>.css`.

**Rule:** nothing in `core/` imports from `web/` or `app/`. `npm test` (`build/layer-lint.mjs`) enforces it.
