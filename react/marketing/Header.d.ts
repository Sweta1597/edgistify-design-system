import * as React from 'react';

export interface NavMenuItem { title: string; href: string; icon?: React.ReactNode; desc?: string; tag?: string }
export interface NavGroup { label?: string; items: NavMenuItem[]; note?: React.ReactNode; all?: { label: string; href: string } }
/** The right quarter of the panel: a card and a short list. */
export interface NavAside {
  label?: string;
  /** A short list at the top: title in teal, one grey line under it. */
  links?: { label?: string; items: { title: string; desc?: string; href: string }[] };
  /** A boxed card: image, title, line, and a "Watch now ›" style call to action. With `video`, the card
   *  plays it: a muted loop in the image's place while the menu is open (`poster` otherwise), and a click
   *  opens it large in a dialog; `href` is then not used. */
  card?: { title: string; body?: string; href: string; image?: string; cta?: string; video?: string; poster?: string };
  list?: { label?: string; items: { title: string; href: string }[] };
  /** A site's own node, drawn last in the aside (the website's Network monuments). */
  node?: React.ReactNode;
}
/** The strip under the panel: "View all …" plus up to three secondary links. */
export interface NavFooter { cta?: { label: string; href: string }; links?: { title: string; desc?: string; href: string }[] }
export type NavItem =
  | { label: string; href: string; groups?: undefined }
  | { label: string; groups: NavGroup[]; aside?: NavAside; footer?: NavFooter; href?: undefined;
      /** The footer strip's link to the page the menu summarises: a waving hand, the sentence, an arrow. */
      lead?: { label: string; href: string };
      /** Drawn in place of the columns and the aside on a wide screen; the columns still make the phone drawer. */
      panel?: React.ReactNode;
      /** 'rows': the groups one under another, each a row across the menu; a row of more than four links goes in
       *  columns of two, three across, scrolling sideways with back and next when there are more. */
      layout?: 'columns' | 'rows' };

/** Wordmark (or, compact, the monogram), disclosure mega-menus, one CTA, and a full-screen drawer below 1024px. Client component. */
export declare function SiteHeader(props: {
  /** A selector for an element on the page; once it scrolls up under the header, the header goes compact (monogram, menus slide left, compactAction shows). */
  compactAfter?: string;
  /** Shown left of the CTA while compact, e.g. a button back to the hero's search. */
  compactAction?: React.ReactNode;
  nav: NavItem[];
  /** The one call to action — a <Button variant="primary">. */
  cta?: React.ReactNode;
  /** A quieter second action (WhatsApp, Client login). Hidden on small screens, shown in the drawer. */
  secondary?: React.ReactNode;
  brandHref?: string;
  /** light (default) | ink. Ink is the dark header: bar and panels are ink, the wordmark stays teal. */
  tone?: 'light' | 'ink';
}): JSX.Element;
