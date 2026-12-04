'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/* hover intent, as on Shopify's menu: a pointer crossing the bar on its way
   down the page doesn't open anything, and one leaving gets a beat to come back */
const HOVER_OPEN_MS = 150;
const HOVER_CLOSE_MS = 200;   // covers the panel sliding down under a pointer on its way to it
import { Container, Wordmark } from './index.jsx';
import { Logo } from '../Logo.jsx';

const cx = (...a) => a.filter(Boolean).join(' ');

const menuLink = (it, ii) => (
  <a className="ed-mk-menu__item" href={it.href} key={ii}>
    {it.icon && <span className="ed-mk-menu__icon" aria-hidden="true">{it.icon}</span>}
    <span className="ed-mk-menu__text">
      <b>{it.title}{it.tag && <span className="ed-badge ed-badge--brand ed-badge--sm">{it.tag}</span>}</b>
      {it.desc && <span>{it.desc}</span>}
    </span>
  </a>
);

const Caret = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);


/* The lead: a waving hand, a sentence and an arrowhead that grows its tail
   on hover. Lives in the footer strip of the panel. */
const Lead = ({ lead }) => (
  <a className="ed-mk-menu__lead" href={lead.href}>
    <svg className="ed-mk-menu__lead-hand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
    <span>{lead.label}</span>
    <svg className="ed-mk-menu__lead-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="ed-mk-menu__lead-tail" d="M5 12h14" pathLength="1" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  </a>
);

const CardBody = ({ card }) => (
  <span className="ed-mk-menu__card-body">
    <b>{card.title}</b>
    {card.body && <span>{card.body}</span>}
    {card.cta && (
      <span className="ed-mk-menu__card-cta">{card.cta}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
      </span>
    )}
  </span>
);

/* The aside's card. With `video` it is a film: a muted loop in the art slot
   while its menu is open (so a closed menu downloads nothing but the
   poster), and a click opens the film large in a dialog, from the start.
   However the dialog closes (Esc, the backdrop, ✕), the film stops. The
   dialog lives on <body>, not in the menu panel: the menu closes when the
   pointer leaves it or clicks outside it, and a dialog inside it would go
   invisible and keep playing. */
function MenuCard({ card, active }) {
  const dialog = useRef(null);
  const full = useRef(null);
  const [still, setStill] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setMounted(true);
  }, []);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return undefined;
    const stop = () => full.current?.pause();
    d.addEventListener('cancel', stop);
    d.addEventListener('close', stop);
    return () => { d.removeEventListener('cancel', stop); d.removeEventListener('close', stop); };
  }, [mounted]);

  if (!card.video) {
    return (
      <a className="ed-mk-menu__card" href={card.href}>
        {card.image
          ? <img src={card.image} alt="" loading="lazy" />
          : <span className="ed-mk-menu__card-art" aria-hidden="true" />}
        <CardBody card={card} />
      </a>
    );
  }

  const play = () => {
    dialog.current.showModal();
    full.current.currentTime = 0;
    full.current.play().catch(() => {});
  };
  const close = () => { full.current.pause(); dialog.current.close(); };

  return (
    <>
      <button type="button" className="ed-mk-menu__card" onClick={play}>
        {active && !still
          ? <video src={card.video} poster={card.poster} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} />
          : card.poster ? <img src={card.poster} alt="" loading="lazy" /> : <span className="ed-mk-menu__card-art" aria-hidden="true" />}
        <CardBody card={card} />
      </button>
      {mounted && createPortal(
      <dialog ref={dialog} className="ed-mk-film" aria-label={card.title}
        onClick={(e) => { if (e.target === dialog.current) close(); }}>
        <video ref={full} src={card.video} poster={card.poster} controls muted playsInline preload="none" />
        <button type="button" className="ed-mk-film__x" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </dialog>, document.body)}
    </>
  );
}

/* A menu laid out in rows (`layout: 'rows'`): a row of more than four links goes in columns of two,
   three columns across, and scrolls sideways one column at a time with back and next beside its heading,
   which show only when there are more columns than fit. */
const Chevron = ({ back }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
  </svg>
);
function MenuRow({ label, wide, children }) {
  const track = useRef(null);
  const [ends, setEnds] = useState({ more: false, back: false, next: false });
  useEffect(() => {
    const t = track.current;
    if (!t || !wide) return undefined;
    const check = () => {
      const max = t.scrollWidth - t.clientWidth;
      setEnds({ more: max > 1, back: t.scrollLeft > 1, next: t.scrollLeft < max - 1 });
    };
    check();
    t.addEventListener('scroll', check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(t);
    return () => { t.removeEventListener('scroll', check); ro.disconnect(); };
  }, [wide]);
  const step = (dir) => {
    const t = track.current, first = t?.firstElementChild;
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap), behavior: still ? 'auto' : 'smooth' });
  };
  return (
    <>
      {(label || ends.more) && (
        <div className="ed-mk-menu__row-head">
          {label && <p className="ed-mk-menu__label">{label}</p>}
          {ends.more && (
            <span className="ed-mk-menu__arrows">
              <button type="button" className="ed-mk-menu__arrow" aria-label={`Back: ${label || 'earlier links'}`} disabled={!ends.back} onClick={() => step(-1)}><Chevron back /></button>
              <button type="button" className="ed-mk-menu__arrow" aria-label={`Next: ${label || 'more links'}`} disabled={!ends.next} onClick={() => step(1)}><Chevron /></button>
            </span>
          )}
        </div>
      )}
      <div ref={track} className={cx('ed-mk-menu__track', wide && 'ed-mk-menu__track--wide')}>{children}</div>
    </>
  );
}

/**
 * The marketing site header: wordmark, top-level nav with disclosure
 * mega-menus, the one CTA, and a full-screen drawer below 1024px.
 *
 * nav: [
 *   { label: 'Services',
 *     groups: [{ label?, items: [{ title, href, icon?, desc?, tag? }], note?, all?: { label, href } }],
 *              — or, in place of items, sections: [{ label, items }]: the group's
 *                label over sub-headed lists (Software: inventory, transport)
 *     aside?:  { label?, links?: { label?, items: [{ title, desc?, href }] },
 *                card?: { title, body?, href, image?, cta?, video?, poster? }, list?: { label?, items: [{ title, href }] } },
 *              — a card with `video` plays it: a muted loop in the art slot while
 *                the menu is open (the poster otherwise, and under reduced motion),
 *                and a click opens it large in a dialog, from the start; `href`
 *                is then not used.
 *     lead?:   { label, href }   — the footer strip's link: a waving hand, a sentence, an arrow
 *     layout?: 'columns' (default) | 'rows': the groups one under another, each a row across the menu; a
 *              row of more than four links in columns of two, three across, with back and next when more
 *     panel?:  a node drawn in place of the columns and the aside on a wide screen (a site's own panel,
 *              such as Resources); the columns still make the phone drawer
 *     footer?: { cta?: { label, href }, links?: [{ title, desc?, href }] } },
 *   { label: 'About', href: '/about' },
 * ]
 *
 * The panel is full width: three quarters sub-menu (one column per group,
 * icon + name per item), one quarter related content, and a footer strip.
 *
 * `compactAfter`: a selector for an element on the page (the hero's
 * search, say). Once it has scrolled up under the header, the header goes
 * compact: the wordmark gives way to the E. monogram, its slot narrows so
 * the menus slide left, and `compactAction` (e.g. a button back to that
 * search) slides in left of the CTA. All of it eases; back up, it undoes.
 *
 * Disclosure, not hover: a menu that opens on hover cannot be reached on a
 * touch laptop and closes when the pointer crosses the gap. Click opens,
 * Escape and outside-click close, and every item is a real link in the
 * HTML whether the menu is open or not — crawlers read all of it.
 */
/* `tone`: light (default) | ink. Ink re-maps the colour roles for the header
   bar, the panels and the drawer; the wordmark stays teal — the brand does
   not change colour with the surface.

   Menus open on hover with a mouse and on click with anything else; the
   click always works, so a touch laptop is never locked out. */
export function SiteHeader({ nav = [], cta, secondary, brandHref = '/', tone = 'light', compactAfter, compactAction }) {
  const [open, setOpen] = useState(null);      // index of the open menu
  const [drawer, setDrawer] = useState(false);
  const [section, setSection] = useState(null);   // the drawer's open section
  const [compact, setCompact] = useState(false);
  const rootRef = useRef(null);
  const closeTimer = useRef(null);
  const openTimer = useRef(null);
  /* switching: one menu open and another chosen. The new panel then waits for the old one to start
     back up before it comes down (data-switch on the nav), as on Shopify's; set in the same render
     as the new menu, so the delay is in place when its transition starts */
  const [switching, setSwitching] = useState(false);
  const openRef = useRef(null);
  openRef.current = open;
  const openMenu = (i) => {
    const cur = openRef.current;
    setSwitching(cur !== null && i !== null && cur !== i);
    setOpen(i);
  };

  const hoverOpen = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => openMenu(i), HOVER_OPEN_MS);
  };
  const hoverClose = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen((cur) => (cur === i ? null : cur)), HOVER_CLOSE_MS);
  };
  useEffect(() => () => { clearTimeout(closeTimer.current); clearTimeout(openTimer.current); }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);

  /* Compact once the `compactAfter` element's foot has passed under the header. */
  useEffect(() => {
    if (!compactAfter) return undefined;
    let raf = 0;
    const check = () => {
      raf = 0;
      const target = document.querySelector(compactAfter), head = rootRef.current;
      if (!target || !head) { setCompact(false); return; }
      setCompact(target.getBoundingClientRect().bottom < head.getBoundingClientRect().bottom);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [compactAfter]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    if (!drawer) return () => { document.documentElement.style.overflow = ''; };
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.documentElement.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [drawer]);
  /* a link in the drawer that stays on this page (a #hash) must still close it */
  const closeOnLink = (e) => { if (e.target.closest('a')) setDrawer(false); };
  /* Open one menu (closing the one before) and bring its row to the top of
     the list, so it never opens above the view. */
  const openSection = (i, row) => {
    const next = section === i ? null : i;
    setSection(next);
    if (next === null) return;
    requestAnimationFrame(() => {
      const list = row.closest('.ed-mk-drawer__nav');
      if (!list) return;
      const top = row.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop - 8;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.scrollTo({ top: Math.max(0, top), behavior: still ? 'auto' : 'smooth' });
    });
  };

  return (
    <header className={cx('ed-mk-header', tone === 'ink' && 'ed-mk-header--ink ed-mk-band', compact && 'is-compact')} ref={rootRef}>
      <Container className="ed-mk-header__in">
        <a className="ed-mk-header__brand" href={brandHref} aria-label="Edgistify home">
          <Logo variant="wordmark" className="ed-mk-header__word" />
          <Logo variant="mark" className="ed-mk-header__mark" />
        </a>
        <nav className="ed-mk-header__nav" aria-label="Main" data-switch={switching || undefined}>
          {nav.map((item, i) => item.groups ? (
            <div className="ed-mk-navitem" key={item.label}
                 onPointerEnter={hoverOpen(i)} onPointerLeave={hoverClose(i)}>
              <button type="button" className="ed-mk-navitem__trigger"
                      aria-expanded={open === i} aria-controls={`ed-mk-menu-${i}`}
                      onClick={() => { clearTimeout(openTimer.current); openMenu(open === i ? null : i); }}>
                {item.label}<Caret />
              </button>
              <div id={`ed-mk-menu-${i}`} data-open={open === i}
                   className={cx('ed-mk-menu', item.aside && 'ed-mk-menu--aside', item.panel && 'ed-mk-menu--panel', item.layout === 'rows' && 'ed-mk-menu--rows')}>
                {item.panel ? <Container className="ed-mk-menu__in ed-mk-menu__in--panel">{item.panel}</Container> : (
                <Container className="ed-mk-menu__in">
                  <div>
                  <div className="ed-mk-menu__main" style={{ '--cols': item.groups.length }}>
                    {item.layout === 'rows' ? item.groups.map((g, gi) => {
                      const links = [...(g.items || []), ...(g.sections || []).flatMap((sec) => sec.items)];
                      return (
                        <div className="ed-mk-menu__group ed-mk-menu__row" key={gi}>
                          <MenuRow label={g.label} wide={links.length > 4}>{links.map(menuLink)}</MenuRow>
                          {g.note && <p className="ed-mk-menu__note">{g.note}</p>}
                          {g.all && <a className="ed-mk-more ed-mk-menu__all" href={g.all.href}>{g.all.label}</a>}
                        </div>
                      );
                    }) : item.groups.map((g, gi) => (
                      <div className="ed-mk-menu__group" key={gi}>
                        {g.label && <p className="ed-mk-menu__label">{g.label}</p>}
                        {(g.sections || [{ items: g.items }]).map((sec, si) => (
                          <div className={g.sections ? 'ed-mk-menu__sec' : undefined} key={si} style={g.sections ? undefined : { display: 'contents' }}>
                            {sec.label && <p className="ed-mk-menu__sublabel">{sec.label}</p>}
                            {sec.items.map(menuLink)}
                          </div>
                        ))}
                        {g.note && <p className="ed-mk-menu__note">{g.note}</p>}
                        {g.all && <a className="ed-mk-more ed-mk-menu__all" href={g.all.href}>{g.all.label}</a>}
                      </div>
                    ))}
                  </div>
                  </div>
                  {item.aside && (
                    <aside className="ed-mk-menu__aside">
                      {item.aside.label && <p className="ed-mk-menu__label">{item.aside.label}</p>}
                      {item.aside.links && (
                        <div className="ed-mk-menu__links">
                          {item.aside.links.label && <p className="ed-mk-menu__label">{item.aside.links.label}</p>}
                          {item.aside.links.items.map((l, li) => (
                            <a className="ed-mk-menu__link" href={l.href} key={li}>
                              <b>{l.title}</b>
                              {l.desc && <span>{l.desc}</span>}
                            </a>
                          ))}
                        </div>
                      )}
                      {item.aside.card && <MenuCard card={item.aside.card} active={open === i} />}
                      {item.aside.list && (
                        <div className="ed-mk-menu__latest">
                          {item.aside.list.label && <p className="ed-mk-menu__label" style={{ marginBottom: 'var(--ed-space-3)' }}>{item.aside.list.label}</p>}
                          <ul className="ed-mk-menu__list">
                            {item.aside.list.items.map((l, li) => <li key={li}><a href={l.href} title={l.title}><span>{l.title}</span></a></li>)}
                          </ul>
                        </div>
                      )}
                      {item.aside.node}
                    </aside>
                  )}
                </Container>
                )}
                {(item.footer || item.lead) && (
                  <div className="ed-mk-menu__foot">
                    <Container className="ed-mk-menu__foot-in" style={{ '--links': (item.footer?.links || []).length }}>
                      {item.lead && <Lead lead={item.lead} />}
                      {item.footer?.cta && <a className="ed-mk-more" href={item.footer.cta.href}>{item.footer.cta.label}</a>}
                      {(item.footer?.links || []).map((l, li) => (
                        <a className="ed-mk-menu__footlink" href={l.href} key={li}><b>{l.title}</b>{l.desc && <span>{l.desc}</span>}</a>
                      ))}
                    </Container>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <a className="ed-mk-navitem__trigger" href={item.href} key={item.label}>{item.label}</a>
          ))}
        </nav>
        <span className="ed-mk-header__spacer" />
        <div className="ed-mk-header__actions">
          {compactAction && (
            <span className="ed-mk-header__compact" inert={!compact || undefined} aria-hidden={!compact || undefined}>{compactAction}</span>
          )}
          {secondary && <span className="ed-mk-header__secondary">{secondary}</span>}
          {cta}
          <button type="button" className="ed-btn ed-btn--ghost ed-btn--icon ed-mk-burger"
                  aria-label="Open menu" aria-expanded={drawer} aria-controls="ed-mk-drawer"
                  onClick={() => setDrawer(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </Container>

      <div className="ed-mk-drawer" id="ed-mk-drawer" data-open={drawer} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="ed-mk-drawer__bar">
          <Wordmark href={brandHref} />
          <button type="button" className="ed-btn ed-btn--ghost ed-btn--icon" aria-label="Close menu" onClick={() => setDrawer(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {/* One row per menu; a menu opens in place (one at a time) to its
            groups, each a small label over its items: icon, name and line,
            as the panel has them. The panel's side column is left out — it
            repeats what the other menus hold. The CTA stays at the foot. */}
        <nav className="ed-mk-drawer__nav" aria-label="Main" onClick={closeOnLink}>
          {nav.map((item, i) => item.groups ? (
            <div className={cx('ed-mk-drawer__sec', section === i && 'is-open')} key={item.label}>
              <button type="button" className="ed-mk-drawer__row" aria-expanded={section === i}
                      aria-controls={`ed-mk-drawer-${i}`} onClick={(e) => openSection(i, e.currentTarget)}>
                {item.label}<Caret />
              </button>
              <div className="ed-mk-drawer__body" id={`ed-mk-drawer-${i}`} hidden={section !== i}>
                {item.groups.map((g, gi) => (
                  <div className="ed-mk-drawer__grp" key={gi}>
                    {g.label && <p className="ed-mk-drawer__label">{g.label}</p>}
                    {(g.sections || [{ items: g.items }]).map((sec, si) => (
                      <div key={si} style={{ display: 'contents' }}>
                        {sec.label && <p className="ed-mk-drawer__sublabel">{sec.label}</p>}
                        <ul className={cx('ed-mk-drawer__list', !sec.items.some((it) => it.icon || it.desc) && 'ed-mk-drawer__list--plain')}>
                          {sec.items.map((it, ii) => (
                            <li key={ii}>
                              <a className="ed-mk-drawer__item" href={it.href}>
                                {it.icon && <span className="ed-mk-drawer__icon" aria-hidden="true">{it.icon}</span>}
                                <span className="ed-mk-drawer__text">
                                  <b>{it.title}{it.tag && <span className="ed-badge ed-badge--brand ed-badge--sm">{it.tag}</span>}</b>
                                  {it.desc && <span>{it.desc}</span>}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {g.all && <a className="ed-mk-more ed-mk-drawer__more" href={g.all.href}>{g.all.label}</a>}
                  </div>
                ))}
                {item.lead && <a className="ed-mk-more ed-mk-drawer__more" href={item.lead.href}>{item.lead.label}</a>}
                {item.footer?.cta && <a className="ed-mk-more ed-mk-drawer__more" href={item.footer.cta.href}>{item.footer.cta.label}</a>}
              </div>
            </div>
          ) : (
            <a className="ed-mk-drawer__row" href={item.href} key={item.label}>{item.label}</a>
          ))}
        </nav>
        <div className="ed-mk-drawer__cta" onClick={closeOnLink}>{cta}{secondary}</div>
      </div>
    </header>
  );
}
