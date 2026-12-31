import React from 'react';

const cx = (...a) => a.filter(Boolean).join(' ');

/* ==================================================================
   Popover — a CONTROLLED floating panel.

   Menu/Select/MultiSelect own their own state and their own markup.
   This one owns neither: the app keeps the `open` variable it already
   had, and puts whatever it already rendered inside. It exists so an
   existing hand-positioned `absolute … z-50` panel can move into the
   browser's top layer without its behaviour being rewritten.

   What the platform gives us once the panel is a real popover:
     · top layer        — no z-index to pick, and none to lose against
     · light dismiss    — delete the outside-click listener / scrim div
     · Escape           — delete the keydown listener
     · :popover-open    — the open state is styleable

   Pair it with useDropdown(), which supplies the trigger's handler:

     const nav = useDropdown();
     <button {...nav.triggerProps} aria-expanded={nav.open}>Warehouse</button>
     <Popover {...nav.popoverProps} className="min-w-[220px]">
       …items…
     </Popover>

   The trigger's handler has to come from here rather than from the app.
   Light dismiss fires on pointerdown and a click fires after it, so a
   second click on the trigger would otherwise close the panel and then
   immediately reopen it. useDropdown swallows that second edge.

   A read-only panel can open on hover instead: useDropdown({ hover: true }).
   Same props, same markup. A pointer resting on the trigger opens it, and it
   stays while the pointer is on the trigger or the panel. Touch and keyboard
   still open it by tap and Enter. Never use it for a panel holding actions.
   ================================================================== */

// Long enough that sweeping down a table opens nothing; the close delay lets
// the pointer cross the gap into the panel (WCAG 1.4.13).
const HOVER_OPEN = 150;
const HOVER_CLOSE = 160;

export function useDropdown({ open: openProp, setOpen: setOpenProp, onOpenChange, hover = false } = {}) {
  const triggerRef = React.useRef(null);
  const panelRef = React.useRef(null);
  const closedAt = React.useRef(0);
  const [ownOpen, setOwnOpen] = React.useState(false);

  // Controlled mode: a screen that already has `const [x, setX] = useState()`
  // keeps it and passes it in, so adopting the popover costs it no state
  // surgery. Uncontrolled mode is the default and owns its own flag.
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : ownOpen;

  const latest = React.useRef(open);
  latest.current = open;

  const commit = React.useCallback((want) => {
    if (controlled) setOpenProp?.(want);
    else setOwnOpen(want);
  }, [controlled, setOpenProp]);

  const setOpen = React.useCallback((next) => {
    const want = typeof next === 'function' ? next(latest.current) : next;
    // The light dismiss that just ran WAS this interaction. Ignore the click
    // riding in behind it, or the panel never appears to close. 150ms covers
    // the pointerdown -> click gap without swallowing a deliberate reopen a
    // moment later.
    if (want && performance.now() - closedAt.current < 150) return;
    commit(want);
  }, [commit]);

  const toggle = React.useCallback(() => setOpen((v) => !v), [setOpen]);

  const onTriggerKeyDown = React.useCallback((e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); }
  }, [setOpen]);

  const handleOpenChange = React.useCallback((isOpen) => {
    if (!isOpen) closedAt.current = performance.now();
    commit(isOpen);
    onOpenChange?.(isOpen);
  }, [commit, onOpenChange]);

  const timer = React.useRef(0);
  // Only what the pointer opened closes when it leaves; a tap or Enter stays.
  const byHover = React.useRef(false);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const later = (want, ms) => (e) => {
    if (e.pointerType === 'touch') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      // Something the user opened on purpose is up — don't cover it.
      if (want && document.querySelector('.ed-pop[popover="auto"]:popover-open')) return;
      if (want ? latest.current : !byHover.current) return;
      byHover.current = want;
      commit(want);
    }, ms);
  };
  const enter = later(true, HOVER_OPEN), leave = later(false, HOVER_CLOSE);
  // A mouse is already hovering when it clicks, so its click only ever opens.
  const lastPointer = React.useRef('');
  const hoverTrigger = {
    onPointerEnter: enter, onPointerLeave: leave,
    onPointerDown: (e) => { lastPointer.current = e.pointerType; },
    onClick: (e) => {
      clearTimeout(timer.current);
      const mouse = e.detail > 0 && lastPointer.current === 'mouse';
      byHover.current = mouse;
      commit(mouse || !latest.current);
    },
  };

  return {
    open,
    setOpen,
    close: React.useCallback(() => commit(false), [commit]),
    triggerProps: {
      ref: triggerRef, onClick: toggle, onKeyDown: onTriggerKeyDown,
      'aria-expanded': open, 'aria-haspopup': true,
      ...(hover && hoverTrigger),
    },
    popoverProps: {
      open, anchorRef: triggerRef, ref: panelRef, onOpenChange: handleOpenChange,
      ...(hover && { hover: true, onPointerEnter: enter, onPointerLeave: leave }),
    },
  };
}

export const Popover = React.forwardRef(function Popover(
  {
    open,
    anchorRef,
    onOpenChange,
    align = 'start',        // 'start' | 'end' — which edge lines up with the anchor
    matchWidth = false,     // panel is exactly as wide as its trigger
    roving = true,          // Arrow keys walk the panel's focusable items
    autoFocus = false,      // land on the first item rather than the panel
    gap = 4,
    hover = false,          // set by useDropdown({ hover: true })
    className = '',
    children,
    ...rest
  },
  ref
) {
  const panel = React.useRef(null);
  React.useImperativeHandle(ref, () => panel.current);

  const place = React.useCallback(() => {
    const t = anchorRef?.current, p = panel.current;
    if (!t || !p) return;
    const r = t.getBoundingClientRect();
    if (matchWidth) { p.style.width = `${r.width}px`; p.style.minWidth = `${r.width}px`; }
    else p.style.setProperty('--ed-pop-anchor-w', `${r.width}px`);
    // Measure from a known origin — a stale offset would compound each pass.
    p.style.left = '0px'; p.style.top = '0px'; p.style.maxHeight = '';
    const pr = p.getBoundingClientRect();
    // Below if it fits there, else on the roomier side — and never taller
    // than that side's room (a long list scrolls inside instead of running
    // off the screen).
    const below = window.innerHeight - r.bottom - gap - 8, above = r.top - gap - 8;
    const up = below < pr.height && above > below;
    const room = Math.max(160, up ? above : below);
    if (pr.height > room) p.style.maxHeight = `${room}px`;
    const h = Math.min(pr.height, room);
    const top = up ? r.top - h - gap : r.bottom + gap;
    const wanted = align === 'end' ? r.right - pr.width : r.left;
    const left = Math.max(8, Math.min(wanted, window.innerWidth - pr.width - 8));
    p.style.left = `${left + window.scrollX}px`;
    p.style.top = `${top + window.scrollY}px`;
  }, [anchorRef, align, matchWidth, gap]);

  React.useEffect(() => {
    const p = panel.current;
    if (!p) return;
    const isOpen = p.matches(':popover-open');
    if (open && !isOpen) {
      // "manual" panels don't replace each other the way "auto" ones do.
      if (hover) document.querySelectorAll('.ed-pop[popover="manual"]:popover-open').forEach((o) => o.hidePopover());
      p.showPopover?.();
      // Focus has to cross into the panel or the arrow keys below never see
      // a keydown — and a screen reader would stay outside too. Do it now,
      // not in the rAF: a key pressed in the frame between would be lost.
      // A hover panel leaves focus alone, unless its trigger is what holds it:
      // someone typing in a search box must not lose their place to a pointer.
      if (hover && document.activeElement !== anchorRef?.current) { /* stay */ }
      else if (autoFocus) p.querySelector('button:not([disabled]), [href], input:not([disabled])')?.focus({ preventScroll: true });
      else if (!p.contains(document.activeElement)) p.focus({ preventScroll: true });
      requestAnimationFrame(place);   // placement needs a measurable box
    } else if (!open && isOpen) { p.hidePopover?.(); }
  }, [open, place, autoFocus, hover, anchorRef]);

  // A hover panel is popover="manual" (light dismiss would close it on the
  // trigger's own click), so Escape and leaving it are handled here.
  React.useEffect(() => {
    if (!open || !hover) return;
    const outside = (e) => {
      if (!panel.current?.contains(e.target) && !anchorRef?.current?.contains(e.target)) panel.current?.hidePopover?.();
    };
    const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); panel.current?.hidePopover?.(); } };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', esc, true);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', esc, true);
    };
  }, [open, hover, anchorRef]);

  // The browser closes on outside click and Escape without telling React.
  React.useEffect(() => {
    const p = panel.current;
    if (!p) return;
    const onToggle = (e) => {
      const isOpen = e.newState === 'open';
      onOpenChange?.(isOpen);
      // Only take focus back if we still hold it — a click elsewhere on the
      // page is the user choosing where to go next.
      if (!isOpen && p.contains(document.activeElement)) anchorRef?.current?.focus();
    };
    p.addEventListener('toggle', onToggle);
    return () => p.removeEventListener('toggle', onToggle);
  }, [onOpenChange, anchorRef]);

  React.useEffect(() => {
    if (!open) return;
    const on = () => place();
    window.addEventListener('resize', on);
    window.addEventListener('scroll', on, true);   // capture: inner scrollers too
    return () => { window.removeEventListener('resize', on); window.removeEventListener('scroll', on, true); };
  }, [open, place]);

  const onKeyDown = (e) => {
    if (!roving) return;
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const items = [...panel.current.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    e.preventDefault();
    const at = items.indexOf(document.activeElement);
    const to = e.key === 'Home' ? 0
      : e.key === 'End' ? items.length - 1
      : e.key === 'ArrowDown' ? (at + 1) % items.length
      : (at - 1 + items.length) % items.length;
    items[to]?.focus();
  };

  return (
    <div
      ref={panel}
      popover={hover ? 'manual' : 'auto'}
      tabIndex={-1}
      className={cx('ed-pop', className)}
      onKeyDown={onKeyDown}
      {...rest}
    >
      {children}
    </div>
  );
});
