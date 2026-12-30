import React, { useId } from "react";
import { MOODS } from "../art/stockhand.js";

/** Stockhand, the AI assistant's face. The pencil writes in light, so the
 *  mood reads even at 24px: it glows when ready, draws a wave while thinking,
 *  a tick when done, and turns amber for a problem.
 *  Needs app/css/characters.css for the motion; still without it. */
export function Stockhand({ mood = "ready", size = 40, title, still = false, className = "", ...rest }) {
  const id = "sh" + useId().replace(/[^\w-]/g, "");
  const art = (MOODS[mood] || MOODS.ready).replaceAll("UID", id);
  // Small sizes crop in on the face and the pencil tip.
  const frame = size <= 48
    ? "translate(80 80) scale(1.02) translate(-78 -66)"
    : "translate(80 160) scale(.88) translate(-82 -160)";
  return (
    <svg viewBox="0 0 160 160" width={size} height={size}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}
      className={`ed-stockhand ${still ? "ed-stockhand--still" : ""} ${className}`} {...rest}
      dangerouslySetInnerHTML={{ __html:
        `<clipPath id="${id}z"><rect width="160" height="160" rx="50"/></clipPath><g clip-path="url(#${id}z)"><rect width="160" height="160" class="ed-stockhand__ground"/><g transform="${frame}">${art}</g></g>` }} />
  );
}
export default Stockhand;
