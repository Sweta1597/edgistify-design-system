// Kraft cut-paper scenes: each service's card picture set in a small place, in two sizes.
//   light — the service's object larger, on a ground tile with a road or yard, a few trees and cartons.
//           For the landing page's services card (Sweta, 30 Nov 2026).
//   full  — a small diorama around it (depot, skyline, houses, yard). For bigger places, such as page heroes.
// Same rules as drawings.mjs (web/docs/illustration-brief.md): three steps of one hue per solid, no outlines,
// teal on one part, no orange. Draw back to front: what is further away (smaller x + y) first.
// Build: node packages/design-system/build/kraft-scenes.mjs

import { pen, v } from './drawings.mjs';

/** The extra pieces a scene needs, on top of a pen. */
function kit(d) {
  /** A paper cut-out tree: a kraft stem and a round crown, its left half lit, its right half in shade. */
  const tree = (x, y, h = 2.6, r = 0.9) => {
    const H = h * 0.75, R0 = r * 1.45;
    let s = d.box(x - 0.15, y - 0.15, 0, 0.3, 0.3, H * 0.5, 'k');
    const c = d.P(x, y, H * 0.5 + R0 * 0.9), R = +(R0 * 6 * 1.05).toFixed(2);
    s += `<path d="M${c[0]},${c[1] - R} A${R},${R} 0 0 0 ${c[0]},${c[1] + R} Z" fill="${v('k', 't')}"/>`;
    return s + `<path d="M${c[0]},${c[1] - R} A${R},${R} 0 0 1 ${c[0]},${c[1] + R} Z" fill="${v('k', 'l')}"/>`;
  };
  /** The tile everything stands on: ink, so it sits quietly on a dark card. */
  const ground = (x, y, w, dd) => d.box(x, y, -0.6, w, dd, 0.6, 'i');
  /** A road along x, its centre line dashed. */
  const road = (x0, x1, y0, y1) => {
    let s = d.ft(x0, x1, y0, y1, 0, v('i', 'l'));
    for (let x = x0 + 0.6; x < x1 - 1; x += 2.2) s += d.L([x, (y0 + y1) / 2, 0], [x + 1.1, (y0 + y1) / 2, 0], v('w', 'r'), 1);
    return s;
  };
  /** A road along y. */
  const roadY = (x0, x1, y0, y1) => {
    let s = d.ft(x0, x1, y0, y1, 0, v('i', 'l'));
    for (let y = y0 + 0.6; y < y1 - 1; y += 2.2) s += d.L([(x0 + x1) / 2, y, 0], [(x0 + x1) / 2, y + 1.1, 0], v('w', 'r'), 1);
    return s;
  };
  /** The card's truck, facing +x, its cab teal (`cab` 'w' when teal is used elsewhere). */
  const truck = (x, y, cab = 't', box = 'w') => {
    let s = d.box(x - 5, y - 1.8, 0.6, 6.4, 3.6, 3.4, box);
    if (cab === 't') s += d.fy(x - 4.4, x + 0.8, y + 1.8, 2.9, 3.4, v('t', 'l'));
    s += d.box(x + 1.4, y - 1.8, 0.6, 2.8, 3.6, 2.4, cab);
    s += d.fx(x + 4.2, y - 1.3, y + 1.3, 1.8, 2.7, v('i', 'l'));
    return s + d.E(x - 3.4, y + 1.8, 0.6, 0.85, v('i', 'r')) + d.E(x + 2.8, y + 1.8, 0.6, 0.85, v('i', 'r'));
  };
  /** A small van facing +x, no teal. */
  const van = (x, y) => d.box(x, y, 0.5, 3.6, 2.2, 2.2, 'w') + d.box(x + 3.6, y, 0.5, 1.6, 2.2, 1.5, 'p')
    + d.fx(x + 5.2, y + 0.3, y + 1.9, 1.2, 1.8, v('i', 'l')) + d.E(x + 1, y + 2.2, 0.5, 0.6, v('i', 'r')) + d.E(x + 4.2, y + 2.2, 0.5, 0.6, v('i', 'r'));
  /** A city tower, its floors ruled on both faces. */
  const tower = (x, y, w, dd, h, m = 'w') => {
    let s = d.box(x, y, 0, w, dd, h, m);
    const col = m === 'p' ? v('w', 'r') : v('i', 't');
    for (let z = 1; z < h - 0.6; z += 1.2) s += d.L([x + w, y + 0.4, z], [x + w, y + dd - 0.4, z], col, 0.8) + d.L([x + 0.4, y + dd, z], [x + w - 0.4, y + dd, z], col, 0.8);
    return s;
  };
  /** A small house, its door on the +y face, a kraft roof (or `roof` material). */
  const house = (x, y, h = 2.2, roof = 'k', w = 2.6) => d.box(x, y, 0, w, w, h, 'p') + d.fy(x + w / 2 - 0.4, x + w / 2 + 0.4, y + w, 0, 1.2, v('i', 'l')) + d.box(x - 0.2, y - 0.2, h, w + 0.4, w + 0.4, 0.6, roof);
  /** A roller door on the +y face of a building. */
  const door = (x0, x1, y, h) => {
    let s = d.fy(x0, x1, y, 0, h, v('i', 'l'));
    for (let i = 1; i < 6; i++) s += d.L([x0, y, (i * h) / 6], [x1, y, (i * h) / 6], v('i', 't'), 0.9);
    return s;
  };
  /** A pallet of `n` layers of cartons. */
  const pallet = (x, y, n, w = 2.6) => {
    let s = d.box(x, y, 0, w, w, 0.3, 'k');
    for (let j = 0; j < n; j++) s += d.carton(x + 0.1, y + 0.1, 0.3 + j * 1.2, w - 0.2, w - 0.2, 1.2);
    return s;
  };
  /** A forklift facing +x, forks raised a little. */
  const forklift = (x, y) => d.box(x, y, 0.4, 2.4, 1.8, 1.4, 'w') + d.box(x, y + 0.2, 1.8, 1.2, 1.4, 1.2, 'i') + d.box(x + 2.4, y + 0.1, 0.3, 0.3, 1.6, 3.4, 'i')
    + d.box(x + 2.7, y + 0.3, 0.6, 1.6, 0.3, 0.15, 'i') + d.box(x + 2.7, y + 1.2, 0.6, 1.6, 0.3, 0.15, 'i')
    + d.E(x + 0.5, y + 1.8, 0.4, 0.5, v('i', 'r')) + d.E(x + 1.9, y + 1.8, 0.4, 0.5, v('i', 'r'));
  /** A factory with a saw-tooth roof along x. */
  const factory = (x, y, w, dd, h, teeth = 3) => {
    let s = d.box(x, y, 0, w, dd, h, 'w');
    const t = w / teeth;
    for (let i = 0; i < teeth; i++) {
      const a = x + i * t;
      s += d.q([d.P(a, y + dd, h), d.P(a + t, y + dd, h), d.P(a + t, y + dd, h + 1.6)], v('k', 'l'));
      s += d.q([d.P(a + t, y, h), d.P(a + t, y + dd, h), d.P(a + t, y + dd, h + 1.6), d.P(a + t, y, h + 1.6)], v('k', 'r'));
      s += d.q([d.P(a, y, h), d.P(a, y + dd, h), d.P(a + t, y + dd, h + 1.6), d.P(a + t, y, h + 1.6)], v('k', 't'));
    }
    return s;
  };
  /** A rack bay: uprights and three shelves along x, cartons on them; `top` lifts its top shelf on hover. */
  const rack = (x, y, w, dd, top = false) => {
    const up = (a, b) => d.box(a, b, 0, 0.35, 0.35, 6, 'i');
    let s = up(x, y) + up(x + w - 0.35, y);
    s += d.box(x, y, 0.4, w, dd, 0.35, 'w') + d.carton(x + 0.6, y + 0.4, 0.75, 1.9, dd - 0.8, 1.5) + d.carton(x + 3, y + 0.4, 0.75, 1.9, dd - 0.8, 1.5);
    const shelf = d.box(x, y, 3.2, w, dd, 0.35, 'w') + d.carton(x + 3.6, y + 0.4, 3.55, 1.9, dd - 0.8, 1.5)
      + (top ? d.box(x + 5.8, y + 0.4, 3.55, 0.8, dd - 0.8, 1.1, 't') : d.carton(x + 1, y + 0.4, 3.55, 1.9, dd - 0.8, 1.5));
    s += top ? `<g class="ed-kf-lid">${shelf}</g>` : shelf;
    return s + up(x, y + dd - 0.35) + up(x + w - 0.35, y + dd - 0.35);
  };
  /** The conveyor from the In-plant icon, `n` cartons riding it, a teal scanner arch at x = `sx`. */
  const conveyor = (x, y, w, sx) => {
    const leg = (a, b) => d.box(a, b, 0, 0.4, 0.4, 1.6, 'i');
    let s = leg(x + 0.4, y) + leg(x + w - 1, y);
    s += d.box(sx, y - 0.6, 2.1, 0.45, 0.45, 3, 't');
    s += d.box(x, y, 1.6, w, 2.8, 0.5, 'i');
    for (let i = x + 1; i < x + w; i += 1.2) s += d.L([i, y, 2.1], [i, y + 2.8, 2.1], v('i', 'r'), 0.9);
    s += `<g class="ed-kf-tr">${d.carton(x + 1.4, y + 0.4, 2.1, 2, 2, 1.6)}${d.carton(x + w * 0.5, y + 0.4, 2.1, 2, 2, 1.6)}</g>`;
    return s + leg(x + 0.4, y + 2.4) + leg(x + w - 1, y + 2.4) + d.box(sx, y + 2.95, 2.1, 0.45, 0.45, 3, 't') + d.box(sx, y - 0.6, 5.1, 0.45, 4, 0.45, 't');
  };
  /** The Consultancy board: a paper board on legs, teal bars that grow on hover. */
  const board = (x, y) => {
    let s = d.box(x + 0.6, y + 0.1, 0, 0.35, 0.35, 1.4, 'i') + d.box(x + 6.3, y + 0.1, 0, 0.35, 0.35, 1.4, 'i');
    s += d.box(x, y, 1.4, 7.2, 0.4, 5, 'p');
    s += `<g class="ed-kf-lid">${d.fy(x + 0.8, x + 2.1, y + 0.4, 1.9, 3.1, v('t', 'l'))}${d.fy(x + 2.95, x + 4.25, y + 0.4, 1.9, 4.3, v('t', 'l'))}${d.fy(x + 5.1, x + 6.4, y + 0.4, 1.9, 5.6, v('t', 'r'))}</g>`;
    return s + d.L([x + 0.6, y + 0.4, 6], [x + 6.6, y + 0.4, 6], v('w', 'r'), 1);
  };
  /** A table with a top along x, and stools. */
  const table = (x, y, w, dd) => d.box(x + 0.2, y + 0.2, 0, 0.3, 0.3, 1.6, 'i') + d.box(x + w - 0.5, y + 0.2, 0, 0.3, 0.3, 1.6, 'i')
    + d.box(x + 0.2, y + dd - 0.5, 0, 0.3, 0.3, 1.6, 'i') + d.box(x + w - 0.5, y + dd - 0.5, 0, 0.3, 0.3, 1.6, 'i') + d.box(x, y, 1.6, w, dd, 0.35, 'k');
  const stool = (x, y) => d.box(x + 0.35, y + 0.35, 0, 0.3, 0.3, 1, 'i') + d.box(x, y, 1, 1, 1, 0.3, 'w');
  /** The Software stack: two stone layers and an ink screen with teal panels, that lifts on hover. */
  const screens = (x, y, w = 8) => {
    const k = w / 8, X = (a) => x + 4 * k + a * k, Y = (b) => y + 4 * k + b * k;
    let s = d.box(x, y, 0, w, w, 0.7, 'w') + d.box(x, y, 1.1, w, w, 0.7, 'w');
    s += `<g class="ed-kf-lid">${d.box(x, y, 2.2, w, w, 0.7, 'i')}`;
    s += d.ft(X(-3.3), X(-0.4), Y(-3.3), Y(-0.4), 2.9, v('t', 't')) + d.ft(X(0.4), X(3.3), Y(-3.3), Y(-1.8), 2.9, v('t', 'l')) + d.ft(X(0.4), X(3.3), Y(-1.2), Y(-0.4), 2.9, v('i', 't'));
    return s + d.ft(X(-3.3), X(3.3), Y(0.4), Y(1.4), 2.9, v('i', 't')) + d.ft(X(-3.3), X(1.4), Y(2), Y(3.3), 2.9, v('i', 't')) + '</g>';
  };
  /** The Returns loop: a teal arrow that circles back over a point, at height z. */
  const loop = (cx, cy, z, r = 3.6) => {
    const pts = [];
    for (let a = 200; a >= -30; a -= 10) { const t = (a * Math.PI) / 180; pts.push(d.P(cx + r * Math.cos(t), cy + r * Math.sin(t), z)); }
    const e = pts[pts.length - 1], e2 = pts[pts.length - 2];
    let dx = e[0] - e2[0], dy = e[1] - e2[1]; const m = Math.hypot(dx, dy); dx /= m; dy /= m;
    const f = (n) => +n.toFixed(2), nx = -dy, ny = dx;
    const head = `${f(e[0] + dx * 6)},${f(e[1] + dy * 6)} ${f(e[0] + nx * 5)},${f(e[1] + ny * 5)} ${f(e[0] - nx * 5)},${f(e[1] - ny * 5)}`;
    return `<g class="ed-kf-lid"><polyline points="${d.pts(pts)}" fill="none" stroke="${v('t', 'l')}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${head}" fill="${v('t', 'l')}"/></g>`;
  };
  /** A teal route on the ground, its dashes flowing. */
  const route = (a, b, w = 1.8) => d.L([a[0], a[1], 0], [b[0], b[1], 0], v('t', 'l'), w, 'ed-kf-flow');
  /** A calendar standing on the ground, facing +y, one teal day. */
  const calendar = (x, y) => {
    let s = d.box(x, y, 0, 4, 0.4, 3.6, 'p') + d.fy(x, x + 4, y + 0.4, 2.8, 3.6, v('w', 'r'));
    for (let i = 1; i < 4; i++) s += d.L([x + i, y + 0.4, 0.3], [x + i, y + 0.4, 2.6], v('w', 'r'), 0.8);
    for (let j = 1; j < 3; j++) s += d.L([x + 0.2, y + 0.4, j * 0.9], [x + 3.8, y + 0.4, j * 0.9], v('w', 'r'), 0.8);
    return s + d.fy(x + 2.1, x + 2.9, y + 0.4, 1, 1.7, v('t', 'l'));
  };
  return { tree, ground, road, roadY, truck, van, tower, house, door, pallet, forklift, factory, rack, conveyor, board, table, stool, screens, loop, route, calendar };
}

const k = (draw) => (d) => draw(d, kit(d));

/** Light scenes: the landing page's services card. */
export const LIGHT = {
  'warehousing-fulfilment': k((d, s) => {
    let o = s.ground(-7, -6, 14, 12) + s.tree(5.4, -5, 2, 0.85);
    o += d.box(-5, -5, 0, 8, 6, 3.2, 'w') + s.door(-2.6, 0.6, 1, 2.2);
    o += `<g class="ed-kf-lid">${d.box(-5.3, -5.3, 3.2, 8.6, 6.6, 0.7, 't')}</g>`;
    o += s.pallet(4, -3, 2, 2.4);
    o += `<g class="ed-kf-tr">${d.carton(1.6, 2.4, 0, 1.8, 1.8, 1.5)}</g>`;
    return o + s.tree(5.6, 4.4, 1.8, 0.75);
  }),
  shipping: k((d, s) => {
    let o = s.ground(-7, -6, 14, 12);
    o += s.route([0, 0], [4.6, -3.6]);
    o += s.house(3.6, -5.6, 2) + s.tree(-5.8, -4.4, 1.6, 0.7);
    o += d.box(-3, -3, 0, 5, 5, 3.6, 'k') + d.fy(0.2, 1.8, 2, 0.9, 2.2, v('p', 't'));
    for (let i = 0; i < 4; i++) { const x = 0.45 + i * 0.36; o += d.L([x, 2, 1.15], [x, 2, 1.9], v('i', 'l'), 0.8); }
    o += `<g class="ed-kf-lid">${d.box(-3.2, -3.2, 3.6, 5.4, 5.4, 0.7, 'k')}${d.L([-1.7, -3.2, 4.3], [-1.7, 2.2, 4.3], v('k', 'r'), 1.1)}</g>`;
    return o + s.tree(6.4, 2.4, 1.8, 0.75) + d.carton(-5.6, 2.6, 0, 1.6, 1.6, 1.3) + d.carton(-3.6, 3.4, 0, 1.3, 1.3, 1);
  }),
  transportation: k((d, s) => {
    let o = s.ground(-8, -5, 16, 9.4) + s.road(-8, 8, -2.2, 2.4);
    o += s.tree(4.6, -3.8, 2.2, 0.9) + s.tree(6.9, -3.8, 1.8, 0.75);
    o += `<g class="ed-kf-tr">${s.truck(1, 0)}</g>`;
    return o + s.tree(-5.4, 3.4, 1.8, 0.75);
  }),
  'infrastructure-setup': k((d, s) => {
    let o = s.ground(-7, -5, 14, 10) + s.tree(-6, -4, 2, 0.8);
    o += s.rack(-4, -3, 7.25, 2.6, true);
    o += s.pallet(4.2, -2.6, 1, 2.2);
    o += d.box(-5, 1.6, 0, 6, 0.4, 0.4, 'i') + d.box(-5, 2.2, 0, 6, 0.4, 0.4, 'i') + d.box(-5, 1.9, 0.4, 6, 0.4, 0.4, 'i');
    return o + d.carton(2.6, 1.4, 0, 1.6, 1.6, 1.3) + s.tree(6.2, 0.6, 1.8, 0.75);
  }),
  'appointment-delivery': k((d, s) => {
    let o = s.ground(-7, -6, 14, 12) + s.tree(3.2, -5, 2, 0.8);
    o += s.house(-4.6, -4.6, 3, 'k', 4.4);
    o += s.calendar(1.4, -2.4);
    o += `<g class="ed-kf-lid">${d.carton(-2.2, 0.6, 0, 1.6, 1.6, 1.3)}</g>`;
    return o + s.route([-1.4, 2.6], [-1.4, 5.6]) + s.tree(-5.4, 3.6, 1.8, 0.75) + s.tree(5.4, 2.6, 1.6, 0.7);
  }),
  'inplant-operations': k((d, s) => {
    let o = s.ground(-8, -9, 16, 14);
    o += s.factory(-7, -8.6, 7, 3.2, 2.6, 3) + s.tree(2.4, -7.6, 2, 0.8);
    o += s.conveyor(-6, -1.4, 12, 3.2);
    return o + s.pallet(-6.4, 2.4, 1, 2.2) + s.tree(5.8, 3.4, 1.8, 0.75);
  }),
  consultancy: k((d, s) => {
    let o = s.ground(-7, -5, 14, 10) + s.tree(-6, -4, 2.2, 0.85);
    o += s.board(-3.6, -3.4);
    o += s.stool(-3.4, -0.2) + s.table(-2, -0.4, 4.6, 2.4) + d.carton(-0.6, 0, 1.95, 1.3, 1.3, 1);
    return o + s.stool(-1.2, 2.6) + s.stool(1, 2.6) + s.tree(5.6, 2.4, 1.8, 0.75);
  }),
  software: k((d, s) => {
    let o = s.ground(-7, -6, 14, 12) + s.tree(-6, -1, 2, 0.8);
    o += s.screens(-3.6, -3.6, 6.4);
    o += d.L([2.8, -2, 0.4], [4.6, -3.4, 0.4], v('w', 'r'), 1.4, 'ed-kf-flow') + d.L([0, 2.8, 0.4], [0, 4.4, 0.4], v('w', 'r'), 1.4, 'ed-kf-flow');
    o += s.house(4.6, -4.6, 1.8, 'w', 2.4) + d.carton(-0.9, 4.4, 0, 1.8, 1.8, 1.4);
    return o + s.tree(5.6, 4.2, 1.8, 0.75);
  }),
  returns: k((d, s) => {
    let o = s.ground(-7, -6, 14, 12);
    o += s.tree(4.6, -4.6, 2, 0.8);
    o += d.carton(-2.6, -2.6, 0, 5.2, 5.2, 3.8) + s.loop(0, 0, 6);
    o += s.house(-6.6, 1.4, 2, 'k', 2.6) + s.route([-3.6, 4.2], [3.6, 4.2]);
    return o + d.carton(4.2, -0.6, 0, 1.6, 1.6, 1.3) + s.tree(5.8, 4.4, 1.8, 0.75);
  }),
  'design-supply-chain': k((d, s) => {
    let o = s.ground(-7, -7, 14, 14);
    o += s.route([-2.4, -1.6], [3, -2]) + s.route([-2.4, -1.6], [-0.1, 3.4]) + s.route([3, -2], [-0.1, 3.4]) + s.route([3, -2], [5, 3]);
    o += s.tree(-6.2, 0.4, 1.8, 0.75) + d.box(-5, -4.6, 0, 3.6, 3, 1.8, 'w') + d.box(-5.2, -4.8, 1.8, 4, 3.4, 0.45, 't');
    o += d.carton(2.2, -2.8, 0, 1.6, 1.6, 1.3) + s.tree(5, -5.4, 1.8, 0.75);
    o += d.box(-1, 2.2, 0, 1.9, 1.9, 1.3, 'w') + d.box(-1.2, 2, 1.3, 2.3, 2.3, 0.4, 'k');
    return o + d.box(4.2, 2.6, 0, 1.6, 1.6, 1.1, 'w') + d.box(4, 2.4, 1.1, 2, 2, 0.35, 'k') + s.tree(-5.4, 4.6, 1.8, 0.75);
  }),
};

/** Full scenes: a small diorama around each service. */
export const FULL = {
  'warehousing-fulfilment': k((d, s) => {
    let o = s.ground(-11, -9, 22, 15);
    o += s.tree(6, -9.4, 2.2) + s.tree(8.4, -9.6, 1.8);
    o += d.box(-7, -8, 0, 11, 7, 4.2, 'w');
    for (let i = 0; i < 3; i++) o += s.door(-5.8 + i * 3.4, -3.4 + i * 3.4, -1, 2.8);
    o += `<g class="ed-kf-lid">${d.box(-7.3, -8.3, 4.2, 11.6, 7.6, 0.8, 't')}</g>`;
    o += d.box(-7, -1, 0, 11, 1.4, 0.5, 'w');
    o += s.pallet(5.6, -7, 2) + s.pallet(5.6, -3.8, 1) + s.pallet(8.4, -7, 1);
    o += `<g class="ed-kf-tr">${d.box(-5.6, 1, 0.6, 3.6, 6.4, 3.4, 'p')}${d.box(-5.6, 7.4, 0.6, 3.6, 2.6, 2.4, 'w')}${d.fy(-5.1, -2.5, 10, 1.8, 2.7, v('i', 'l'))}${d.E(-2, 2.6, 0.6, 0.85, v('i', 'r'))}${d.E(-2, 8.6, 0.6, 0.85, v('i', 'r'))}</g>`;
    o += d.carton(1, 1.6, 0, 1.6, 1.6, 1.3) + d.carton(1, 1.6, 1.3, 1.6, 1.6, 1.2) + d.carton(2.9, 2, 0, 1.6, 1.6, 1.3);
    return o + s.tree(9.6, 3.6, 2.2) + s.tree(7.6, 4.6, 1.6);
  }),
  shipping: k((d, s) => {
    let o = s.ground(-11, -8, 22, 14);
    o += s.house(1, -7.4, 2.4) + s.house(4.6, -7.4, 1.9) + s.house(8.2, -7.4, 2.6);
    o += s.tree(-1, -6.6, 2) + s.tree(-3, -7, 2.4);
    o += s.tower(-9.6, -7.6, 2.2, 2.2, 6, 'w') + s.tower(-7, -7.6, 2, 2, 4.2, 'p');
    o += s.route([-4, 0], [2.3, -4.6]) + s.route([-4, 0], [5.9, -4.6]) + s.route([-4, 0], [9.5, -4.6]);
    o += d.box(-6.6, -1.6, 0, 5, 5, 3.6, 'k') + d.fy(-3.4, -1.8, 3.4, 0.9, 2.2, v('p', 't'));
    for (let i = 0; i < 4; i++) { const x = -3.15 + i * 0.36; o += d.L([x, 3.4, 1.15], [x, 3.4, 1.9], v('i', 'l'), 0.8); }
    o += `<g class="ed-kf-lid">${d.box(-6.8, -1.8, 3.6, 5.4, 5.4, 0.7, 'k')}${d.L([-5.3, -1.8, 4.3], [-5.3, 3.6, 4.3], v('k', 'r'), 1.1)}</g>`;
    o += d.carton(0.6, 1.4, 0, 1.6, 1.6, 1.3) + d.carton(2.6, 2, 0, 1.3, 1.3, 1);
    o += s.van(5.6, 0.6);
    return o + s.tree(-9.4, 3.6, 2) + s.tree(-9.6, -3, 1.8);
  }),
  transportation: k((d, s) => {
    let o = s.ground(-12, -11, 24, 16);
    o += s.tower(1, -10.6, 2, 2, 5.4, 'w') + s.tower(3.4, -10.6, 2.4, 2.4, 7.4, 'p') + s.tower(6.2, -10.6, 1.8, 1.8, 4.2, 'w') + s.tower(8.4, -10.6, 2.2, 2.2, 6, 'p');
    o += s.tree(-3, -9.4, 2.4, 0.9) + s.tree(-1.2, -7.6, 2, 0.8) + s.tree(11, -7.4, 2.2, 0.8);
    o += d.box(-12, -9, 0, 5.6, 4.6, 3, 'p') + d.box(-12.3, -9.3, 3, 6.2, 5.2, 0.6, 'k') + s.door(-10.8, -8.4, -4.4, 2.1);
    o += d.carton(-6, -5.6, 0, 1.4, 1.4, 1.2) + d.carton(-6, -5.6, 1.2, 1.4, 1.4, 1.1) + d.carton(-6, -3.9, 0, 1.4, 1.4, 1.2);
    o += s.road(-12, 12, -2.4, 1.8);
    o += `<g class="ed-kf-tr">${s.truck(5, -0.3)}</g>`;
    return o + s.tree(-4, 3.4, 2.2, 0.9) + s.tree(-7.4, 3.6, 1.8, 0.75) + s.tree(10.4, 3.4, 1.8, 0.75);
  }),
  'infrastructure-setup': k((d, s) => {
    let o = s.ground(-11, -9, 22, 15);
    o += s.tower(-9.6, -8.6, 2.2, 2.2, 6, 'p') + s.tower(-7, -8.6, 2, 2, 4.2, 'w') + s.tree(-3.6, -7.6, 2.2, 0.9);
    o += d.box(2, -8.4, 0, 8, 4, 3, 'w') + d.box(1.7, -8.7, 3, 8.6, 4.6, 0.6, 'k') + s.door(4.4, 7.6, -4.4, 2.2);
    o += s.rack(-6, -3.4, 7.25, 2.6, true);
    o += s.forklift(3, -2.6) + s.pallet(7, -2.8, 1, 2.2);
    o += d.box(-8, 2, 0, 6, 0.4, 0.4, 'i') + d.box(-8, 2.6, 0, 6, 0.4, 0.4, 'i') + d.box(-8, 2.3, 0.4, 6, 0.4, 0.4, 'i');
    return o + d.carton(1.4, 2.2, 0, 1.6, 1.6, 1.3) + s.tree(9, 3, 2, 0.8) + s.tree(-10, 3.6, 1.8, 0.75);
  }),
  'appointment-delivery': k((d, s) => {
    let o = s.ground(-11, -10, 22, 16);
    o += s.tower(-9.6, -9.6, 2.2, 2.2, 6.4, 'w') + s.tower(-7, -9.6, 2, 2, 4.4, 'p');
    o += s.house(-3.6, -8.4, 2.4) + s.house(0.2, -8.4, 2) + s.house(4, -8.4, 2.6) + s.tree(7.8, -7.6, 2, 0.8) + s.tree(10, -8, 1.8, 0.75);
    o += s.road(-11, 11, -4.2, -0.2);
    o += s.van(-1.6, -3.4);
    o += s.house(-9.4, 0.6, 3, 'k', 4.4);
    o += `<g class="ed-kf-lid">${d.carton(-6.8, 5.4, 0, 1.4, 1.4, 1.2)}</g>`;
    o += s.calendar(1.2, 1.6) + s.tree(-1.6, 2.6, 2, 0.8);
    o += s.house(6.2, 1, 2.2) + s.tree(9.6, 2.6, 1.8, 0.75);
    return o + s.route([-7, 6.4], [4, 6.4]);
  }),
  'inplant-operations': k((d, s) => {
    let o = s.ground(-12, -14, 24, 20);
    o += s.factory(-11, -13.4, 12, 4.4, 3.4, 4) + d.box(3, -13, 0, 1, 1, 8, 'w') + s.tree(6, -11, 2.2, 0.9) + s.tower(8.4, -13, 2.2, 2.2, 5, 'p');
    o += s.pallet(-10, -6, 2) + s.pallet(-7, -6, 1);
    o += s.conveyor(-6, -1.2, 14, 4.4);
    o += s.forklift(-11, 2.6) + s.pallet(-6.4, 3.2, 1, 2.2);
    return o + d.carton(1, 3.6, 0, 1.6, 1.6, 1.3) + s.tree(9.6, 3.4, 2, 0.8) + s.tree(7.4, 4.6, 1.6, 0.7);
  }),
  consultancy: k((d, s) => {
    let o = s.ground(-11, -10, 22, 16);
    o += s.tower(-9.6, -9.6, 2.4, 2.4, 8, 'w') + s.tower(-6.6, -9.6, 2, 2, 5.6, 'p') + s.tower(-4, -9.6, 2.2, 2.2, 7, 'w') + s.tree(0, -8.6, 2.2, 0.9);
    o += s.house(4, -8, 2.2, 'w', 3) + d.box(7.6, -8, 0, 3, 3, 1.6, 'p') + d.box(7.4, -8.2, 1.6, 3.4, 3.4, 0.4, 'k');
    o += s.board(-3.6, -4);
    o += s.stool(-3.4, -0.8) + s.table(-2, -1, 4.6, 2.4) + d.carton(-0.6, -0.6, 1.95, 1.3, 1.3, 1) + d.box(1.3, -0.4, 1.95, 1, 1.4, 0.15, 'i');
    o += s.stool(-1.2, 2) + s.stool(1, 2) + s.stool(3.4, -0.4);
    o += s.tree(6, -2.4, 2, 0.8) + d.box(6, 1.6, 0, 2.6, 0.8, 1.2, 'w') + s.tree(8.8, 2.2, 1.8, 0.75);
    return o + s.tree(-9, 3.4, 2, 0.8) + d.carton(-6.4, 3.2, 0, 1.6, 1.6, 1.3);
  }),
  software: k((d, s) => {
    let o = s.ground(-11, -10, 22, 16);
    o += s.tower(-9.4, -9.6, 2.2, 2.2, 6, 'p') + s.tree(-6, -9, 2, 0.8);
    o += d.box(2, -9.4, 0, 6, 4.4, 2.8, 'w') + d.box(1.7, -9.7, 2.8, 6.6, 5, 0.6, 'k') + s.door(3.4, 6.4, -5, 2);
    o += d.L([0, -3, 0.2], [4.8, -4.6, 0.2], v('w', 'r'), 1.4, 'ed-kf-flow') + d.L([-3, 0, 0.2], [-8, 3, 0.2], v('w', 'r'), 1.4, 'ed-kf-flow') + d.L([3, 0.6, 0.2], [6, 3, 0.2], v('w', 'r'), 1.4, 'ed-kf-flow');
    o += s.screens(-3.6, -3.6, 7.2);
    o += s.house(-9.6, 2.4, 2, 'k') + s.van(4.6, 2.4);
    return o + s.tree(9.2, -2.4, 2, 0.8) + s.tree(-3.4, 4.4, 1.8, 0.75) + s.tree(9.8, 4.6, 1.6, 0.7);
  }),
  returns: k((d, s) => {
    let o = s.ground(-11, -10, 22, 16);
    o += s.tower(4, -10.4, 2, 2, 5, 'p') + s.tower(6.4, -10.4, 2.4, 2.4, 6.6, 'w') + s.tree(9.6, -8.6, 2, 0.8);
    o += d.box(-10, -9, 0, 7, 5, 3, 'w') + d.box(-10.3, -9.3, 3, 7.6, 5.6, 0.6, 'k') + s.door(-8.6, -5.6, -4, 2) + s.tree(-1.4, -8.4, 2.2, 0.9);
    o += s.roadY(3.4, 7.4, -7.6, 6);
    o += s.van(4.2, -3.6);
    o += d.carton(-3.2, -2.2, 0, 4.6, 4.6, 3.4) + s.loop(-0.9, 0.1, 5.6, 3.2);
    o += s.house(8.8, 0.4, 2.2) + s.house(8.8, 3.6, 1.8);
    return o + s.tree(-9.4, 2, 2, 0.8) + d.carton(-7, 3.2, 0, 1.6, 1.6, 1.3) + s.tree(-4, 4.4, 1.6, 0.7);
  }),
  'design-supply-chain': k((d, s) => {
    let o = s.ground(-11, -11, 22, 18);
    o += s.route([-6, -6], [1, -3]) + s.route([1, -3], [7, -7]) + s.route([1, -3], [-6, 3.4]) + s.route([1, -3], [3, 4]) + s.route([3, 4], [8, 2.4]);
    o += s.factory(-10, -10, 6, 3.4, 2.4, 3) + d.box(-3, -10, 0, 0.8, 0.8, 5.6, 'w') + s.tower(6, -10.4, 2, 2, 5.2, 'p') + s.tree(1, -9.6, 2, 0.8);
    o += d.box(5.6, -7.6, 0, 3, 2.4, 1.5, 'w') + d.box(5.4, -7.8, 1.5, 3.4, 2.8, 0.4, 'k');
    o += d.box(-1.6, -5, 0, 5, 4, 2.2, 'w') + d.box(-1.9, -5.3, 2.2, 5.6, 4.6, 0.5, 't');
    o += s.tree(-9, -2, 1.8, 0.75) + s.house(-7.4, 2.4, 1.8) + s.house(7.6, 1.4, 1.8);
    o += s.van(-1.8, 1.4) + d.box(1.8, 3.4, 0, 2.6, 2.6, 1.6, 'w') + d.box(1.6, 3.2, 1.6, 3, 3, 0.4, 'k');
    return o + s.tree(9.4, 5.2, 1.8, 0.75) + s.tree(-3.4, 5.6, 1.6, 0.7);
  }),
};

/** Labels for both sizes, read by the build and the picker. */
export const LABELS = {
  'warehousing-fulfilment': 'The warehouse, its yard and the trucks at its dock',
  shipping: 'A parcel and the route out to the houses it goes to',
  transportation: 'A truck on the road out of the depot, the city behind',
  'infrastructure-setup': 'Racks going up, a forklift and the beams still to fit',
  'appointment-delivery': 'A parcel at the door on the day that was booked',
  'inplant-operations': 'The line inside the plant, cartons through the scanner',
  consultancy: 'A plan on the board, the table around it',
  software: 'The screen that runs the warehouse, the van and the house',
  returns: 'A carton on its way back, from the house to the depot',
  'design-supply-chain': 'A network laid out: plant, hub, stores and routes',
};

export { pen };
