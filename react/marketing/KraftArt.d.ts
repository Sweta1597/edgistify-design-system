import * as React from 'react';
import type { KraftIconName, KraftSpotName, KraftDrawing } from '../../illustrations/kraft/index';
import type { KraftSceneName, KraftSceneSize } from '../../illustrations/kraft/scenes';
export type { KraftIconName, KraftSpotName, KraftDrawing, KraftSceneName, KraftSceneSize };

export declare const KRAFT_ICONS: Record<KraftIconName, KraftDrawing>;
export declare const KRAFT_SPOTS: Record<KraftSpotName, KraftDrawing>;
export declare const KRAFT_SCENES: Record<KraftSceneSize, Record<KraftSceneName, KraftDrawing>>;

type ArtProps = React.SVGAttributes<SVGSVGElement> & {
  /** What a screen reader hears; leave out when the text beside it says the same. */
  label?: string;
};

/** A kraft cut-paper card icon (tier 3), 72px unless `size` is given. Moves on hover of itself or of a `.ed-kf-host` parent. */
export declare function KraftIcon(props: ArtProps & { name: KraftIconName; size?: number }): JSX.Element | null;
/** A kraft cut-paper page spot; fills its container's width and loops gently. */
export declare function KraftSpot(props: ArtProps & { name: KraftSpotName }): JSX.Element | null;
/** A service's card picture set in a small place; fills its container's width. `light` (default) for the
 *  landing page's services card, `full` for bigger places. Moves like the icon on hover of a `.ed-kf-host` parent. */
export declare function KraftScene(props: ArtProps & { name: KraftSceneName | string; size?: KraftSceneSize }): JSX.Element | null;
/** Whether a scene is drawn for this name and size. */
export declare function hasKraftScene(name: string, size?: KraftSceneSize): boolean;
export default KraftIcon;
