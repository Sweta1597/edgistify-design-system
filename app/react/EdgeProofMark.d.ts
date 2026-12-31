import * as React from "react";
export interface EdgeProofMarkProps extends Omit<React.SVGProps<SVGSVGElement>, "title"> {
  /** Square, in px. */
  size?: number | string;
  /** Accessible name. Omit beside the visible name. */
  title?: string;
}
/** EdgeProof's mark, in the current text colour. */
export declare function EdgeProofMark(props: EdgeProofMarkProps): React.ReactElement;
export default EdgeProofMark;
