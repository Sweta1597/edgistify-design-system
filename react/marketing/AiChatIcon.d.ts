import * as React from 'react';

export type AiChatState = 'idle' | 'thinking' | 'replying';

/** The AI chat icon (route bubble). Outline in currentColor; motion by `state`; still under reduced motion. */
export declare function AiChatIcon(props: React.SVGAttributes<SVGSVGElement> & {
  state?: AiChatState;
  /** Width and height in px. Default 24. At 20 and below the lines thin out to stay crisp. */
  size?: number;
  /** On an ink surface in a light page: uses the lighter teal for the trace. */
  onDark?: boolean;
  /** What a screen reader hears; leave out when the button's text says it. */
  label?: string;
}): JSX.Element;
export default AiChatIcon;
