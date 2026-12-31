import React from "react";
import { MOODS, EDGE } from "../art/stockhand.js";

/** Stockhand, the AI assistant's face, which is also its logo: the head on
 *  its own, never on a tile. On a dark ground pass `onDark` for a white edge,
 *  or the black hair is lost.
 *  Needs app/css/characters.css for the motion; still without it. */
export function Stockhand({ mood = "ready", size = 40, title, onDark = false, pencil = true, still = false, className = "", ...rest }) {
  return (
    <svg viewBox="14 -15 152 152" width={size} height={size}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}
      className={`ed-stockhand ${still ? "ed-stockhand--still" : ""} ${pencil ? "" : "ed-stockhand--out"} ${className}`} {...rest}
      dangerouslySetInnerHTML={{ __html: (onDark ? EDGE : "") + (MOODS[mood] || MOODS.ready) }} />
  );
}

/** The pencil out of the bun, for drawing with. Its point is the element's own
 *  0,0, so moving the element to the pointer puts the point there. */
export const StockhandPencil = React.forwardRef(function StockhandPencil({ short = false, className = "", ...rest }, ref) {
  const end = short ? 41 : 87;   // `short` is the stub to hold: same width, half the length
  return (
    <svg ref={ref} width="1" height="1" aria-hidden className={`ed-stockhand-tool ${className}`} {...rest}>
      <path d={`M11 -4.25H${end + 1}v8.5H11L0 0z`} fill="#fff" stroke="#fff" strokeWidth={short ? 3 : 5} strokeLinejoin="round" />
      <path d={`M10-4.25H${end - 9}v8.5H10z`} fill="#f7c948" /><path d="M11-4.25L0 0l11 4.25z" fill="#e3b27a" />
      <path d="M5-1.9L0 0l5 1.9z" fill="#1f2524" /><rect x={end - 9} y="-4.25" width="9" height="8.5" rx="2" fill="#e58c86" />
    </svg>
  );
});

/** Where the pencil sits in a drawn Stockhand: its point in page px, the angle
 *  and the scale to give StockhandPencil so the two line up. */
export function pencilRest(svg) {
  const r = svg.getBoundingClientRect(), k = r.width / 152;
  return { x: r.left + (74.2 - 14) * k, y: r.top + (-7.7 + 15) * k, angle: 38, scale: k };
}
export default Stockhand;
