/* Kraft cut-paper isometric drawings: a card icon (tier 3) or a page spot. Drawn in
   illustrations/kraft/src/drawings.mjs; styles and motion in kraft.css (with motion.css).
   Card icons move when the icon or a parent with .ed-kf-host is hovered; spots loop gently. */
import { KRAFT_ICONS, KRAFT_SPOTS } from '../../illustrations/kraft/index.js';
import { KRAFT_SCENES } from '../../illustrations/kraft/scenes.js';

function Art({ art, kind, label, size, className = '', style, ...rest }) {
  if (!art) return null;
  const named = typeof label === 'string' && label.length > 0;
  return (
    <svg viewBox={art.viewBox} className={['ed-kf', `ed-kf--${kind}`, className].filter(Boolean).join(' ')}
      style={size ? { ...style, '--ed-kf-size': `${size}px` } : style}
      role={named ? 'img' : undefined} aria-label={named ? label : undefined} aria-hidden={named ? undefined : 'true'}
      focusable="false" dangerouslySetInnerHTML={{ __html: art.body }} {...rest} />
  );
}

export function KraftIcon({ name, ...rest }) { return <Art art={KRAFT_ICONS[name]} kind="icon" {...rest} />; }
export function KraftSpot({ name, ...rest }) { return <Art art={KRAFT_SPOTS[name]} kind="spot" {...rest} />; }
/** A service's card picture set in a small place: `light` (the landing page's services card) or `full`. */
export function KraftScene({ name, size = 'light', ...rest }) { return <Art art={KRAFT_SCENES[size]?.[name]} kind="scene" {...rest} />; }
/** Whether a scene is drawn for this name, so a caller can fall back to the icon. */
export const hasKraftScene = (name, size = 'light') => Boolean(KRAFT_SCENES[size]?.[name]);
export { KRAFT_ICONS, KRAFT_SPOTS, KRAFT_SCENES };
export default KraftIcon;
