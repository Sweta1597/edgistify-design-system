# Motion brief

Chosen on 27 Nov 2026. Motion is split into three tiers by job, and it always moves one thing at a time.

| Tier | For | Tool | Tokens |
|---|---|---|---|
| 1. Micro | Hover, press, focus underline, menus, accordions | CSS transitions | `--ed-dur-fast` 120 ms, `--ed-dur-base` 200 ms |
| 2. UI and scroll | Entrances, scroll reveals, counters, tab changes, card icons on hover | `motion/react` (website: `LazyMotion` + `m.*`), or CSS | `--ed-dur-slow` 400 ms, `--ed-ease-out` |
| 3. Rich | The AI chat icon, hero scenes, explainers | Rive (`.riv` with a state machine); Lottie only for files a vendor hands us | — |

Tokens are in `motion.css`: durations, `--ed-ease-out` (arriving, the default), `--ed-ease-in-out` (moving across), `--ed-ease-in` (leaving), `--ed-lift` (4 px), `--ed-dur-loop` (3 s for ambient loops).

## Rules

- Animate `transform` and `opacity` only.
- Reduced motion shows the end state. The tokens drop to 0 ms and `kraft.css` stops every loop.
- Anything that loops or turns by itself pauses on hover and off screen (`.ed-kf-paused` on a parent).
- Phones get the same motion, but scroll-linked effects become simple entrances; nothing hijacks scrolling.
- The apps use tiers 1 and 2 only. Warehouse mode uses no decorative motion.
- Budgets: a Rive file under 150 KB; Lighthouse performance stays at 95 or more.

## The AI chat icon

`AiChatIcon` (`react/marketing/AiChatIcon`, styles in `kraft.css`) is a speech bubble whose outline is a route.

| State | What moves | Timing |
|---|---|---|
| `idle` | The middle dot breathes in teal | 2.6 s loop, ease in-out |
| `thinking` | A teal segment, 16% of the outline, runs the bubble; dots dim to 35% | 1.6 s per lap, linear |
| `replying` | The dots hop 4 px in turn | 1 s loop, 150 ms apart |
| reduced motion | Nothing moves; thinking shows the dimmed dots | — |

Outline is `currentColor`; the trace is teal 500 on light surfaces and teal 300 on ink (`onDark`, or `data-theme="dark"`). Sizes 16–96 px; at 20 px and below the lines thin out to stay crisp.

When it moves to Rive, keep the same drawing and one state machine with a number input `state` (0 idle, 1 thinking, 2 replying), so the chat code only sets a number.
