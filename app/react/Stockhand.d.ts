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
  /** false: the pencil is out of the bun, and the bun drops a little. */
  pencil?: boolean;
  /** No motion, for repeated faces in a list or a chat history. */
  still?: boolean;
}
export declare function Stockhand(props: StockhandProps): React.ReactElement;
/** The pencil on its own; its point is the element's 0,0. `short` is a stub to hold and draw with. */
export declare const StockhandPencil: React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement> & { short?: boolean } & React.RefAttributes<SVGSVGElement>>;
/** Where the pencil rests in a drawn Stockhand, in page px. */
export declare function pencilRest(svg: Element): { x: number; y: number; angle: number; scale: number };
export default Stockhand;
