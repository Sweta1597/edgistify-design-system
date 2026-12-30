import React from "react";
import { MOODS, EDGE } from "../art/stockhand.js";

/** Stockhand, the AI assistant's face, which is also its logo: the head on
 *  its own, never on a tile. On a dark ground pass `onDark` for a white edge,
 *  or the black hair is lost.
 *  Needs app/css/characters.css for the motion; still without it. */
export function Stockhand({ mood = "ready", size = 40, title, onDark = false, still = false, className = "", ...rest }) {
  return (
    <svg viewBox="14 -15 152 152" width={size} height={size}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}
      className={`ed-stockhand ${still ? "ed-stockhand--still" : ""} ${className}`} {...rest}
      dangerouslySetInnerHTML={{ __html: (onDark ? EDGE : "") + (MOODS[mood] || MOODS.ready) }} />
  );
}
export default Stockhand;
