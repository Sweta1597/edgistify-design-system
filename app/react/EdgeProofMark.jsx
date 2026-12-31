import React from "react";

/** EdgeProof's mark: an E folded round the corner of a box. One colour, taken
 *  from the text around it. EdgeProof is evidence, not approval, so never pair
 *  it with a tick or a "passed" label. */
export function EdgeProofMark({ size = 24, title, className = "", ...rest }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} className={className} {...rest}>
      <path d="M6.5 11.3 14.8 16.1V45L6.5 40.2Z" />
      <path d="M17.4 16.1 41 2.48v7.6L17.4 23.7Z" />
      <path d="M17.4 26.75 34 17.17v7.6L17.4 34.35Z" />
      <path d="M17.4 37.4 41 23.78v7.6L17.4 45Z" />
    </svg>
  );
}
export default EdgeProofMark;
