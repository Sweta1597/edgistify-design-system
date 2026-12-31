import React from 'react';
import { createPortal } from 'react-dom';

const cx = (...a) => a.filter(Boolean).join(' ');

/* One lock shared by every open dialog, so nested dialogs don't unlock the
   page when the inner one closes. */
let lockCount = 0;
function lockScroll() {
  if (lockCount++ === 0) {
    const bar = window.innerWidth - document.documentElement.clientWidth;
    document.body.dataset.edScrollLock = document.body.style.cssText;
    document.body.style.overflow = 'hidden';
    if (bar > 0) document.body.style.paddingRight = `${bar}px`;  // no layout jump
  }
}
function unlockScroll() {
  if (--lockCount <= 0) {
    lockCount = 0;
    document.body.style.cssText = document.body.dataset.edScrollLock || '';
    delete document.body.dataset.edScrollLock;
  }
}

/* Dialogs inside the page block. When the app marks a layer in its page block
   ([data-ed-dialogs], see modal.css), dialogs open there without showModal():
   only the page goes inert, and the nav and side panel beside it stay in use.
   What showModal() gave us is done here: stacking, inertness, Escape, focus
   return. */
const stack = [];   // open page dialogs, oldest first
function syncStack(host) {
  const top = stack[stack.length - 1];
  [...host.parentElement.children].forEach((c) => { if (c !== host) c.inert = stack.length > 0; });
  [...host.children].forEach((s) => { s.inert = !!top && !s.contains(top); });
  stack.forEach((d, i) => { d.parentElement.style.zIndex = `calc(var(--ed-z-overlay) + ${i})`; });
}

function usePageDialog(inner, open, host) {
  const opener = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = inner.current;
    if (!host || !open || !el) return undefined;
    opener.current = document.activeElement;
    stack.push(el);
    syncStack(host);
    el.show();
    const release = () => {
      const at = stack.indexOf(el);
      if (at < 0) return;
      stack.splice(at, 1);
      syncStack(host);
      // Back to what opened it, unless the user has moved on (to the nav, say).
      const now = document.activeElement;
      if ((!now || now === document.body || el.contains(now)) && opener.current?.isConnected) opener.current.focus({ preventScroll: true });
    };
    // Escape belongs to the dialog while focus is on the page; from the nav or
    // the side panel it is theirs.
    const onKey = (e) => {
      if (e.key !== 'Escape' || stack[stack.length - 1] !== el) return;
      if (e.target !== document.body && !host.parentElement.contains(e.target)) return;
      if (document.querySelector(':popover-open')) return;
      e.stopImmediatePropagation();
      if (e.defaultPrevented) return;   // the dialog's content dealt with it
      if (el.dispatchEvent(new Event('cancel', { cancelable: true }))) el.close();
    };
    el.addEventListener('close', release);
    document.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('close', release);
      document.removeEventListener('keydown', onKey);
      if (el.open) el.removeAttribute('open');   // hidden without a second close event
      release();
    };
  }, [inner, open, host]);
}

/**
 * Modal, drawer and bottom sheet — a native <dialog> opened with showModal().
 *
 * The platform gives the focus trap, Escape, inertness of everything behind,
 * the top layer and focus return. We add the scroll lock and the design.
 * In an app with a page block it opens inside that block instead (see above).
 *
 *   <Modal open={open} onClose={close} title="Split order" size="lg">
 *     <ModalBody>…</ModalBody>
 *     <ModalFooter>
 *       <Button variant="secondary" onClick={close}>Cancel</Button>
 *       <Button onClick={save}>Split</Button>
 *     </ModalFooter>
 *   </Modal>
 */
export const Modal = React.forwardRef(function Modal(
  {
    open,
    onClose,
    title,
    subtitle,
    size = 'md',
    variant,                 // 'drawer' | 'sheet'
    alert = false,           // destructive confirmation
    ruled = false,
    steady = false,          // one height for every step of a multi-step dialog
    closeOnBackdrop = true,
    showClose = true,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const inner = React.useRef(null);
  React.useImperativeHandle(ref, () => inner.current);
  const titleId = React.useId();
  const [host] = React.useState(() => (typeof document === 'undefined' ? null : document.querySelector('[data-ed-dialogs]')));
  usePageDialog(inner, open, host);
  const pressed = React.useRef(false);   // the press began on the scrim, not in a field

  React.useEffect(() => {
    const el = inner.current;
    if (!el || host) return;
    if (open && !el.open) { el.showModal(); }
    else if (!open && el.open) { el.close(); }
  }, [open, host]);

  // The lock follows `open`, not showModal(). Pairing it with showModal()
  // meant React's double-invoked effects could unlock a dialog that was
  // still on screen — the second pass sees el.open already true and skips
  // the lock, while the first pass's cleanup has already released it.
  // Tying it to the prop makes it idempotent, and unmounting while open
  // releases it too.
  React.useEffect(() => {
    if (!open || host) return undefined;   // the scrim keeps the wheel off the page
    lockScroll();
    return unlockScroll;
  }, [open, host]);

  // Escape and the close button both fire the dialog's own close event, so
  // there is one path out rather than three.
  const handleClose = () => { onClose?.(); };

  // A destructive confirmation must not be dismissible by a stray Escape
  // either — the same reason it ignores backdrop clicks.
  const handleCancel = (e) => { if (alert) e.preventDefault(); };

  const onClick = (e) => {
    if (!closeOnBackdrop || alert || host) return;
    // showModal() makes the backdrop part of the dialog's own box, so a click
    // on it targets the dialog itself. Anything inside stops here.
    if (e.target === inner.current) inner.current.close();
  };

  const dialog = (
    <dialog
      ref={inner}
      className={cx('ed-modal',
        size !== 'md' && `ed-modal--${size}`,
        variant && `ed-modal--${variant}`,
        alert && 'ed-modal--alert',
        steady && 'ed-modal--steady',
        className)}
      role={alert ? 'alertdialog' : undefined}
      aria-labelledby={title ? titleId : undefined}
      onClose={handleClose}
      onCancel={handleCancel}
      onClick={onClick}
      {...rest}
    >
      {(title || showClose) && (
        <div className={cx('ed-modal__header', ruled && 'ed-modal__header--ruled')}>
          <div className="ed-modal__heading">
            {title && <h2 className="ed-modal__title" id={titleId}>{title}</h2>}
            {subtitle && <p className="ed-modal__subtitle">{subtitle}</p>}
          </div>
          {showClose && (
            <button type="button" className="ed-btn ed-btn--ghost ed-btn--icon ed-btn--sm"
                    aria-label="Close" onClick={() => inner.current?.close()}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      )}
      {children}
    </dialog>
  );
  if (!host) return dialog;
  return createPortal(
    <div className="ed-modal-scrim"
         onPointerDown={(e) => { pressed.current = e.target === e.currentTarget; }}
         onClick={(e) => { if (closeOnBackdrop && !alert && pressed.current && e.target === e.currentTarget) inner.current?.close(); }}>
      {dialog}
    </div>,
    host
  );
});

export const ModalBody = ({ className = '', ...rest }) => (
  <div className={cx('ed-modal__body', className)} {...rest} />
);

export const ModalFooter = ({ spread = false, className = '', ...rest }) => (
  <div className={cx('ed-modal__footer', spread && 'ed-modal__footer--spread', className)} {...rest} />
);

Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
