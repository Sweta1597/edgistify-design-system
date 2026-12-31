import React, { useId } from "react";
import { SCENES } from "../art/sheru.js";

/** Sheru, the mascot, for the moments between the work: waiting, nothing
 *  here, something wrong, all safe. Decorative unless given a title.
 *  Needs app/css/characters.css for the motion; still without it. */
export function Sheru({ scene = "guard", width = 220, title, className = "", ...rest }) {
  const id = "sr" + useId().replace(/[^\w-]/g, "");
  return (
    <svg viewBox="0 0 480 290" width={width}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}
      className={`ed-sheru ${className}`} {...rest}
      dangerouslySetInnerHTML={{ __html: (SCENES[scene] || SCENES.guard).replaceAll("UID", id) }} />
  );
}

/** Sheru with a short message and what to do next, centred. */
export function SheruState({ scene, width, title, children, action, role, className = "" }) {
  return (
    <div className={`ed-sheru-state ${className}`} role={role}>
      <Sheru scene={scene} width={width} />
      {title && <strong className="ed-sheru-state__title">{title}</strong>}
      {children && <p className="ed-sheru-state__text">{children}</p>}
      {action && <div className="ed-sheru-state__action">{action}</div>}
    </div>
  );
}
export default Sheru;
