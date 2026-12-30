import * as React from "react";

/** guard: all safe. run: loading. sniff: checking. found: a problem.
 *  lost: page or result not found. sleep: nothing here yet. happy: done. */
export type SheruScene = "guard" | "run" | "sniff" | "found" | "lost" | "sleep" | "happy";
export interface SheruProps extends Omit<React.SVGProps<SVGSVGElement>, "title"> {
  scene?: SheruScene;
  width?: number;
  title?: string;
}
export declare function Sheru(props: SheruProps): React.ReactElement;

export interface SheruStateProps {
  scene?: SheruScene;
  width?: number;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Usually one button. */
  action?: React.ReactNode;
  role?: string;
  className?: string;
}
export declare function SheruState(props: SheruStateProps): React.ReactElement;
export default Sheru;
