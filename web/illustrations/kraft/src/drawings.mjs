// Kraft cut-paper isometric drawings: the card icons (tier 3) and the page spots.
// Source of truth for illustrations/kraft/svg/** and illustrations/kraft/index.js — edit here, then run
//   node packages/design-system/build/kraft.mjs
// Rules: web/docs/illustration-brief.md. Every solid is three steps of one hue (top light, left mid, right dark),
// no outlines, teal on one part, orange only in spots and once per page. 30° isometric grid, half-unit steps.

const C = Math.cos(Math.PI / 6);

/** Fills, as design-system primitives with their values as fallback so a lone .svg file still draws. */
const M = {
  k: ['var(--ed-tan-200, #e5ccaa)', 'var(--ed-tan-400, #c8a97e)', 'var(--ed-tan-500, #a88a61)'],
  w: ['var(--ed-stone-100, #ece4d6)', 'var(--ed-stone-300, #ddd7cc)', 'var(--ed-stone-400, #b4ada1)'],
  p: ['var(--ed-stone-25, #faf6ee)', 'var(--ed-stone-100, #ece4d6)', 'var(--ed-stone-300, #ddd7cc)'],
  t: ['var(--ed-teal-300, #5ad1c3)', 'var(--ed-teal-500, #00a699)', 'var(--ed-teal-700, #076961)'],
  i: ['var(--ed-ink-600, #2e3232)', 'var(--ed-ink-700, #1f2a2e)', 'var(--ed-ink-900, #151a1d)'],
};
const ORANGE = 'var(--ed-orange-400, #f08a1c)';
export const v = (m, f) => M[m]['tlr'.indexOf(f)];

/** One drawing context: projects points, keeps the bounds for the viewBox. */
export function pen(u) {
  const B = [Infinity, Infinity, -Infinity, -Infinity];
  const P = (x, y, z) => {
    const X = (x - y) * C * u, Y = ((x + y) * 0.5 - z) * u;
    B[0] = Math.min(B[0], X); B[1] = Math.min(B[1], Y); B[2] = Math.max(B[2], X); B[3] = Math.max(B[3], Y);
    return [+X.toFixed(2), +Y.toFixed(2)];
  };
  const pts = (a) => a.map((p) => p.join(',')).join(' ');
  const q = (a, fill) => `<polygon points="${pts(a)}" fill="${fill}" stroke="${fill}" stroke-width="0.5" stroke-linejoin="round"/>`;
  const box = (x, y, z, w, d, h, m) =>
    q([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], v(m, 'l')) +
    q([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], v(m, 'r')) +
    q([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], v(m, 't'));
  const fy = (x0, x1, y, z0, z1, fill) => q([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)], fill);
  const fx = (x, y0, y1, z0, z1, fill) => q([P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1)], fill);
  const ft = (x0, x1, y0, y1, z, fill) => q([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], fill);
  const L = (a, b, col, w = 1.2, cls) => {
    const p = P(...a), r = P(...b);
    return `<line x1="${p[0]}" y1="${p[1]}" x2="${r[0]}" y2="${r[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${cls ? ` class="${cls}"` : ''}/>`;
  };
  const E = (x, y, z, r, fill) => {
    const p = P(x, y, z); P(x + r, y, z); P(x, y + r, z);
    return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${+(r * u * 0.95).toFixed(2)}" ry="${+(r * u * 0.85).toFixed(2)}" fill="${fill}"/>`;
  };
  const tape = (x, y, z, w, d, h) =>
    L([x + w / 2, y, z + h], [x + w / 2, y + d, z + h], v('k', 'r'), 1.1) +
    L([x + w / 2, y + d, z + h], [x + w / 2, y + d, z + h * 0.55], v('k', 'r'), 1.1);
  const carton = (x, y, z, w, d, h) => box(x, y, z, w, d, h, 'k') + tape(x, y, z, w, d, h);
  const pin = (x, y, z) => {
    const p = P(x, y, z); P(x, y, z + 1.2);
    return `<g class="ed-kf-bob"><line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${+(p[1] + 14).toFixed(2)}" stroke="${v('i', 'l')}" stroke-width="1.4"/><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${ORANGE}"/><circle cx="${p[0]}" cy="${p[1]}" r="2" fill="${v('p', 't')}"/></g>`;
  };
  /** An upright cylinder (jar, bottle, cap) standing on z: side in the left shade, its right half darker, top light. */
  const cyl = (x, y, z, r, h, m) => {
    const b = P(x, y, z), t = P(x, y, z + h); P(x + r, y + r, z); P(x - r, y - r, z + h);
    const rx = +(r * u * 1.14).toFixed(2), ry = +(r * u * 0.51).toFixed(2);
    const n = (a) => +a.toFixed(2);
    return `<path d="M${n(b[0] - rx)},${b[1]} A${rx},${ry} 0 0 0 ${n(b[0] + rx)},${b[1]} L${n(t[0] + rx)},${t[1]} L${n(t[0] - rx)},${t[1]} Z" fill="${v(m, 'l')}"/>` +
      `<path d="M${b[0]},${n(b[1] + ry)} A${rx},${ry} 0 0 0 ${n(b[0] + rx)},${b[1]} L${n(t[0] + rx)},${t[1]} L${t[0]},${n(t[1] + ry)} Z" fill="${v(m, 'r')}"/>` +
      `<ellipse cx="${t[0]}" cy="${t[1]}" rx="${rx}" ry="${ry}" fill="${v(m, 't')}"/>`;
  };
  const viewBox = (pad) =>
    [B[0] - pad, B[1] - pad, B[2] - B[0] + 2 * pad, B[3] - B[1] + 2 * pad].map((n) => +n.toFixed(2)).join(' ');
  return { P, q, box, fy, fx, ft, L, E, tape, carton, pin, cyl, viewBox, pts };
}

/** Card icons, tier 3 (64–72 px). `motion` says what moves on hover. */
export const ICONS = {
  'warehousing-fulfilment': { label: 'Warehousing & Fulfilment', motion: 'roof lifts', draw: (d) => {
    let s = d.box(-4, -3, 0, 8, 6, 3.2, 'w');
    s += d.fy(-1.6, 1.6, 3, 0, 2.2, v('i', 'l'));
    for (let i = 1; i < 5; i++) s += d.L([-1.6, 3, i * 0.44], [1.6, 3, i * 0.44], v('i', 't'), 1);
    s += `<g class="ed-kf-lid">${d.box(-4.3, -3.3, 3.2, 8.6, 6.6, 0.7, 't')}</g>`;
    return s + `<g class="ed-kf-tr">${d.carton(4.8, 0.6, 0, 2, 2, 1.7)}</g>`; } },
  shipping: { label: 'Shipping', motion: 'lid lifts', draw: (d) => {
    let s = d.box(-3, -3, 0, 6, 6, 4.2, 'k');
    s += d.fy(0.6, 2.6, 3, 1, 2.6, v('p', 't'));
    for (let i = 0; i < 5; i++) { const x = 0.95 + i * 0.34; s += d.L([x, 3, 1.3], [x, 3, 2.1], v('i', 'l'), 0.9); }
    s += d.L([-1.2, 3, 4.2], [-1.2, 3, 2.4], v('k', 'r'), 1.1);
    return s + `<g class="ed-kf-lid">${d.box(-3.2, -3.2, 4.2, 6.4, 6.4, 0.8, 'k')}${d.L([-1.2, -3.2, 5], [-1.2, 3.2, 5], v('k', 'r'), 1.1)}</g>`; } },
  transportation: { label: 'Transportation', motion: 'truck rolls forward', draw: (d) => {
    let s = d.box(-5, -1.8, 0.6, 6.4, 3.6, 3.4, 'w');
    s += d.fy(-4.4, 0.8, 1.8, 2.9, 3.4, v('t', 'l'));
    s += d.box(1.4, -1.8, 0.6, 2.8, 3.6, 2.4, 't');
    s += d.fx(4.2, -1.3, 1.3, 1.8, 2.7, v('i', 'l'));
    s += d.E(-3.4, 1.8, 0.6, 0.85, v('i', 'r')) + d.E(2.8, 1.8, 0.6, 0.85, v('i', 'r'));
    return `<g class="ed-kf-tr">${s}</g>`; } },
  'infrastructure-setup': { label: 'Infrastructure Setup', motion: 'top shelf rises', draw: (d) => {
    const up = (x, y) => d.box(x, y, 0, 0.35, 0.35, 6, 'i');
    let s = up(-3.6, -1.3) + up(3.3, -1.3);
    s += d.box(-3.6, -1.3, 0.4, 7.25, 2.6, 0.35, 'w') + d.carton(-2.8, -0.9, 0.75, 1.9, 1.9, 1.5) + d.carton(-0.4, -0.9, 0.75, 1.9, 1.9, 1.5);
    s += `<g class="ed-kf-lid">${d.box(-3.6, -1.3, 3.2, 7.25, 2.6, 0.35, 'w')}${d.carton(0.4, -0.9, 3.55, 1.9, 1.9, 1.5)}${d.box(2.5, -0.9, 3.55, 0.8, 1.9, 1.1, 't')}</g>`;
    return s + up(-3.6, 0.95) + up(3.3, 0.95); } },
  'appointment-delivery': { label: 'Appointment-Based Delivery', motion: 'parcel lands', draw: (d) => {
    let s = d.box(-4, -4, 0, 8, 8, 0.8, 'p');
    s += d.ft(-4, 4, -4, -2.4, 0.8, v('t', 't'));
    for (let i = 1; i < 4; i++) s += d.L([-4 + i * 2, -2.4, 0.8], [-4 + i * 2, 4, 0.8], v('w', 'r'), 0.8);
    for (let j = 1; j < 3; j++) s += d.L([-4, -2.4 + j * 2.13, 0.8], [4, -2.4 + j * 2.13, 0.8], v('w', 'r'), 0.8);
    s += d.ft(-2, 0, -0.27, 1.86, 0.8, v('t', 'l'));
    return s + `<g class="ed-kf-lid">${d.carton(1, 1.2, 0.8, 2.4, 2.4, 2.2)}</g>`; } },
  'inplant-operations': { label: 'In-plant Operations', motion: 'cartons move', draw: (d) => {
    const leg = (x, y) => d.box(x, y, 0, 0.4, 0.4, 1.6, 'i');
    let s = leg(-5.6, -1.4) + leg(5, -1.4);
    s += d.box(3.2, -2, 2.1, 0.45, 0.45, 3, 't');
    s += d.box(-6, -1.4, 1.6, 12, 2.8, 0.5, 'i');
    for (let i = -5; i < 6; i += 1.2) s += d.L([i, -1.4, 2.1], [i, 1.4, 2.1], v('i', 'r'), 0.9);
    s += `<g class="ed-kf-tr">${d.carton(-4.6, -1, 2.1, 2, 2, 1.6)}${d.carton(0, -1, 2.1, 2, 2, 1.6)}</g>`;
    return s + leg(-5.6, 1) + leg(5, 1) + d.box(3.2, 1.55, 2.1, 0.45, 0.45, 3, 't') + d.box(3.2, -2, 5.1, 0.45, 4, 0.45, 't'); } },
  consultancy: { label: 'Consultancy', motion: 'bars grow', draw: (d) => {
    let s = d.box(-3, 0.1, 0, 0.35, 0.35, 1.4, 'i') + d.box(2.7, 0.1, 0, 0.35, 0.35, 1.4, 'i');
    s += d.box(-3.6, 0, 1.4, 7.2, 0.4, 5, 'p');
    s += `<g class="ed-kf-lid">${d.fy(-2.8, -1.5, 0.4, 1.9, 3.1, v('t', 'l'))}${d.fy(-0.65, 0.65, 0.4, 1.9, 4.3, v('t', 'l'))}${d.fy(1.5, 2.8, 0.4, 1.9, 5.6, v('t', 'r'))}</g>`;
    return s + d.L([-3, 0.4, 6], [3, 0.4, 6], v('w', 'r'), 1) + d.carton(-1.2, 2.2, 0, 2, 2, 1.3); } },
  software: { label: 'Software', motion: 'screen lifts', draw: (d) => {
    let s = d.box(-4, -4, 0, 8, 8, 0.7, 'w') + d.box(-4, -4, 1.1, 8, 8, 0.7, 'w');
    s += `<g class="ed-kf-lid">${d.box(-4, -4, 2.2, 8, 8, 0.7, 'i')}`;
    s += d.ft(-3.3, -0.4, -3.3, -0.4, 2.9, v('t', 't')) + d.ft(0.4, 3.3, -3.3, -1.8, 2.9, v('t', 'l')) + d.ft(0.4, 3.3, -1.2, -0.4, 2.9, v('i', 't'));
    return s + d.ft(-3.3, 3.3, 0.4, 1.4, 2.9, v('i', 't')) + d.ft(-3.3, 1.4, 2, 3.3, 2.9, v('i', 't')) + '</g>'; } },
  returns: { label: 'Returns', motion: 'arrow loops back', draw: (d) => {
    let s = d.carton(-2.6, -2.6, 0, 5.2, 5.2, 3.8);
    const pts = [];
    for (let a = 200; a >= -30; a -= 10) { const r = (a * Math.PI) / 180; pts.push(d.P(3.6 * Math.cos(r), 3.6 * Math.sin(r), 6)); }
    const e = pts[pts.length - 1], e2 = pts[pts.length - 2];
    let dx = e[0] - e2[0], dy = e[1] - e2[1]; const m = Math.hypot(dx, dy); dx /= m; dy /= m;
    const f = (n) => +n.toFixed(2), nx = -dy, ny = dx;
    const head = `${f(e[0] + dx * 6)},${f(e[1] + dy * 6)} ${f(e[0] + nx * 5)},${f(e[1] + ny * 5)} ${f(e[0] - nx * 5)},${f(e[1] - ny * 5)}`;
    return s + `<g class="ed-kf-lid"><polyline points="${d.pts(pts)}" fill="none" stroke="${v('t', 'l')}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${head}" fill="${v('t', 'l')}"/></g>`; } },
  'design-supply-chain': { label: 'Design My Supply Chain', motion: 'routes flow', draw: (d) => {
    let s = d.box(-5, -5, 0, 10, 10, 0.4, 'p');
    s += d.L([-2.4, -1.6, 0.4], [2.6, -1.6, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow') + d.L([-2.4, -1.6, 0.4], [-0.1, 3, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow') + d.L([2.6, -1.6, 0.4], [-0.1, 3, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow');
    s += d.box(-4, -3.6, 0.4, 3, 2.4, 1.5, 'w') + d.box(-4.2, -3.8, 1.9, 3.4, 2.8, 0.45, 't');
    s += d.carton(2, -2.4, 0.4, 1.6, 1.6, 1.3);
    return s + d.box(-1, 2.1, 0.4, 1.9, 1.9, 1.3, 'w') + d.box(-1.2, 1.9, 1.7, 2.3, 2.3, 0.4, 'k'); } },
  // Industries (picked 30 Nov 2026: the product on a paper base, like a catalogue card).
  'food-beverages': { label: 'Food & Beverages', motion: 'jar lid lifts', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += d.cyl(1.6, -1.4, 0.4, 0.8, 3.2, 'w') + d.cyl(1.6, -1.4, 3.6, 0.4, 1.2, 'w') + d.cyl(1.6, -1.4, 4.8, 0.45, 0.35, 'i');
    s += d.cyl(-0.9, 0, 0.4, 1.25, 2.6, 'p') + d.cyl(-0.9, 0, 1.3, 1.26, 0.8, 'k');
    return s + `<g class="ed-kf-lid">${d.cyl(-0.9, 0, 3, 1.35, 0.55, 't')}</g>`; } },
  'beauty-personal-care': { label: 'Beauty & Personal Care', motion: 'lipstick rises', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += d.cyl(1.3, -1.2, 0.4, 0.7, 2.6, 'i') + `<g class="ed-kf-lid">${d.cyl(1.3, -1.2, 3, 0.5, 1.6, 't')}</g>`;
    return s + d.cyl(-1.2, 0.6, 0.4, 1.5, 1.1, 'p') + d.cyl(-1.2, 0.6, 1.5, 1.55, 0.55, 'k'); } },
  'health-pharma': { label: 'Health, Wellness & Pharma', motion: 'cap lifts', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += d.cyl(-0.6, -0.6, 0.4, 1.3, 3, 'p') + `<g class="ed-kf-lid">${d.cyl(-0.6, -0.6, 3.4, 1.4, 0.9, 't')}</g>`;
    s += d.box(0.6, 0.8, 0.4, 2.4, 2, 0.35, 'w');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += d.E(1.05 + i * 0.75, 1.3 + j * 0.95, 0.75, 0.26, v('w', 'r'));
    return s; } },
  'home-living': { label: 'Home & Living', motion: 'cushions plump', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += d.box(-2.4, -1.6, 0.4, 4.8, 1, 3, 'w') + d.box(-2.4, -0.6, 0.4, 1, 2.4, 2, 'w') + d.box(-1.4, -0.6, 0.4, 3.8, 2.4, 1.2, 'w');
    return s + `<g class="ed-kf-lid">${d.box(-1.2, -0.5, 1.6, 1.7, 2.2, 0.5, 't')}${d.box(0.6, -0.5, 1.6, 1.7, 2.2, 0.5, 't')}</g>`; } },
  'fashion-lifestyle': { label: 'Fashion & Lifestyle', motion: 'bag lifts', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += d.carton(0.6, -2.4, 0.4, 2, 2.8, 1);
    const a = d.P(-1.6, 0.3, 3.4), b = d.P(0.4, 0.3, 3.4), c = d.P(-0.6, 0.3, 6.2);
    return s + `<g class="ed-kf-lid">${d.box(-2.2, -0.4, 0.4, 3.2, 1.4, 3, 't')}<path d="M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}" fill="none" stroke="${v('i', 'l')}" stroke-width="2.2" stroke-linecap="round"/></g>`; } },
  'electronics-telecom': { label: 'Electronics & Telecom', motion: 'phone lifts', draw: (d) => {
    let s = d.box(-3.2, -3.2, 0, 6.4, 6.4, 0.4, 'p');
    s += `<g class="ed-kf-lid">${d.box(-1.5, -0.3, 0.4, 3, 0.5, 4.2, 'i')}${d.fy(-1.2, 1.2, 0.2, 1.05, 4.25, v('t', 'l'))}</g>`;
    return s + d.box(1.4, 1.3, 0.4, 1.4, 1.4, 0.6, 'p') + d.E(2.1, 2, 1, 0.25, v('w', 'r')); } },
};

/** Page spots (240–480 px) for the pages that aren't Hairline. Each loops gently. */
export const SPOTS = {
  about: { label: 'A hub with routes out to the towns it serves', draw: (d) => {
    let s = d.box(-8, -7, 0, 16, 14, 0.4, 'w');
    s += d.L([0, 0, 0.4], [-6, 5, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow') + d.L([0, 0, 0.4], [6, -4, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow') + d.L([0, 0, 0.4], [5, 5, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow');
    s += d.box(4.4, -5.4, 0.4, 2, 2, 1.4, 'p') + d.box(4.2, -5.6, 1.8, 2.4, 2.4, 0.4, 'k');
    s += d.box(-3, -3, 0.4, 6, 5, 3, 'p') + d.fy(-1.2, 1.2, 2, 0.4, 2.2, v('i', 'l')) + d.box(-3.3, -3.3, 3.4, 6.6, 5.6, 0.6, 't');
    s += d.box(4, 4, 0.4, 2, 2, 1.4, 'p') + d.box(3.8, 3.8, 1.8, 2.4, 2.4, 0.4, 'k');
    s += d.box(-7, 4.4, 0.4, 2, 2, 1.4, 'p') + d.box(-7.2, 4.2, 1.8, 2.4, 2.4, 0.4, 'k');
    return s + d.pin(0, -0.5, 7.2); } },
  careers: { label: 'Cartons as steps, a flag at the top', draw: (d) => {
    let s = d.box(-7, -4, 0, 14, 8, 0.4, 'w');
    for (let i = 0; i < 4; i++) s += d.carton(-5.5 + i * 2.8, -1.2, 0.4, 2.6, 2.6, 1.4 + i * 1.5);
    const top = 1.4 + 3 * 1.5 + 0.4, b = d.P(3.6, 0.1, top), t = d.P(3.6, 0.1, top + 4); d.P(4.6, 0.1, top + 4);
    s += `<line x1="${b[0]}" y1="${b[1]}" x2="${t[0]}" y2="${t[1]}" stroke="${v('i', 'l')}" stroke-width="1.6"/>`;
    return s + `<path class="ed-kf-wave" d="M${t[0]},${t[1]} l18,4 l-18,7 z" fill="${ORANGE}"/>`; } },
  partner: { label: 'Two hubs, one route between them', draw: (d) => {
    let s = d.box(-9, -5, 0, 7, 8, 0.4, 'w') + d.box(2, -3, 0, 7, 8, 0.4, 'w');
    s += d.L([-3.5, 1, 0.4], [3.5, 1, 0.4], v('t', 'l'), 2.2, 'ed-kf-flow');
    s += d.box(-8, -4, 0.4, 4.5, 4, 2.4, 'p') + d.box(-8.3, -4.3, 2.8, 5.1, 4.6, 0.5, 't');
    s += d.box(3.5, -2, 0.4, 4.5, 4, 2.4, 'p') + d.box(3.2, -2.3, 2.8, 5.1, 4.6, 0.5, 'k');
    s += `<g class="ed-kf-slide">${d.carton(-1, 0.2, 0.4, 1.6, 1.6, 1.3)}</g>`;
    const p = d.P(0, 1, 5);
    return s + `<circle class="ed-kf-bob" cx="${p[0]}" cy="${p[1]}" r="5" fill="${ORANGE}"/>`; } },
  blog: { label: 'Notes stacked, a pencil ready', draw: (d) => {
    let s = d.box(-6, -5, 0, 12, 10, 0.4, 'w');
    s += d.box(-4, -3, 0.4, 6, 7, 0.7, 't') + d.box(-3.8, -2.8, 1.1, 5.8, 6.8, 0.6, 'k') + d.box(-3.6, -3, 1.7, 5.6, 7, 0.6, 'p');
    for (let i = 0; i < 4; i++) s += d.L([-2.8, -1.8 + i * 1.4, 2.3], [1.2, -1.8 + i * 1.4, 2.3], v('w', 'r'), 1);
    s += `<g class="ed-kf-bob">${d.box(3, -3.5, 0.4, 0.7, 6, 0.7, 'k')}${d.box(3, 2.5, 0.4, 0.7, 1, 0.7, 'i')}</g>`;
    s += d.carton(-5.6, 2.4, 0.4, 1.4, 1.4, 1.1);
    const p = d.P(4.4, -4.6, 1);
    return s + `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${ORANGE}"/>`; } },
  'not-found': { label: 'A carton waits where the route runs out', draw: (d) => {
    let s = d.box(-7, -5, 0, 14, 10, 0.4, 'w');
    s += d.L([-6, 3, 0.4], [-1, 3, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow') + d.L([-1, 3, 0.4], [-1, -1, 0.4], v('t', 'l'), 1.6, 'ed-kf-flow');
    s += d.box(2.6, -0.2, 0.4, 0.4, 0.4, 5, 'i');
    s += `<g class="ed-kf-bob">${d.box(2.6, -2.4, 4.2, 0.3, 2.6, 0.9, 't')}${d.box(0.6, -0.2, 3, 2.4, 0.3, 0.9, 'k')}</g>`;
    return s + d.carton(-2.2, -3.4, 0.4, 2.4, 2.4, 2) + d.pin(5, 3, 4.5); } },
  'thank-you': { label: 'Sent and sealed', draw: (d) => {
    let s = d.box(-5, -5, 0, 10, 10, 0.4, 'w');
    s += d.carton(-2.8, -2.8, 0.4, 5.6, 5.6, 3.8);
    s += d.fy(0.4, 2.4, 2.8, 1.4, 2.8, v('p', 't'));
    const a = d.P(-1.6, 0, 6.8), b = d.P(-0.2, 0, 5.8), c = d.P(2.2, 0, 8.6);
    s += `<polyline class="ed-kf-draw" points="${d.pts([a, b, c])}" fill="none" stroke="${v('t', 'l')}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const o = d.P(-2.8, 1.6, 2.8);
    return s + `<circle cx="${o[0]}" cy="${o[1]}" r="5" fill="${ORANGE}"/>`; } },
  empty: { label: 'An empty pallet, a carton still to come', draw: (d) => {
    let s = d.box(-4, -4, 0, 8, 8, 0.35, 'k') + d.box(-4, -4, 0.35, 8, 1.2, 0.4, 'i') + d.box(-4, 2.8, 0.35, 8, 1.2, 0.4, 'i') + d.box(-4, -4, 0.75, 8, 8, 0.3, 'k');
    for (let i = 1; i < 5; i++) s += d.L([-4 + i * 1.6, -4, 1.05], [-4 + i * 1.6, 4, 1.05], v('k', 'r'), 0.9);
    const c = [[-2, -2, 1.05], [2, -2, 1.05], [2, 2, 1.05], [-2, 2, 1.05], [-2, -2, 4.2], [2, -2, 4.2], [2, 2, 4.2], [-2, 2, 4.2]];
    for (const [a, b] of [[1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [1, 5], [2, 6], [3, 7], [0, 4]]) s += d.L(c[a], c[b], v('t', 'l'), 1.4, 'ed-kf-flow');
    return s; } },
  'form-sent': { label: 'A carton on its way, the route lit', draw: (d) => {
    let s = d.box(-8, -4, 0, 16, 8, 0.4, 'w');
    s += d.L([-7, 1, 0.4], [7, 1, 0.4], v('t', 'l'), 1.8, 'ed-kf-flow');
    s += `<g class="ed-kf-slide">${d.box(-3, -0.6, 0.8, 4.6, 2.6, 2.6, 'p')}${d.fy(-2.6, 1.2, 2, 2.4, 2.9, v('t', 'l'))}${d.box(1.6, -0.6, 0.8, 2, 2.6, 1.8, 't')}${d.E(-1.8, 2, 0.8, 0.7, v('i', 'r'))}${d.E(2.4, 2, 0.8, 0.7, v('i', 'r'))}</g>`;
    return s + d.box(5, -3, 0.4, 2.4, 2.4, 1.6, 'p') + d.box(4.8, -3.2, 2, 2.8, 2.8, 0.45, 'k') + d.pin(6.2, -1.8, 4.4); } },
};

/** Draws one entry to SVG markup: { viewBox, body }. */
export function render(entry, pad) {
  const d = pen(6);
  const body = entry.draw(d);
  return { viewBox: d.viewBox(pad), body };
}
