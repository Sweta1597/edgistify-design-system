import * as React from "react";

export type StockhandMood = "ready" | "thinking" | "done" | "problem";
export interface StockhandProps extends Omit<React.SVGProps<SVGSVGElement>, "title"> {
  mood?: StockhandMood;
  /** Square, in px. */
  size?: number;
  /** Accessible name. Omit beside the visible name. */
  title?: string;
  /** White edge around the head, for dark grounds. */
  onDark?: boolean;
  /** No motion, for repeated faces in a list or a chat history. */
  still?: boolean;
}
export declare function Stockhand(props: StockhandProps): React.ReactElement;
export default Stockhand;
