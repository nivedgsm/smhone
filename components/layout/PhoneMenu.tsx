'use client';

import {useRef, type ReactNode} from 'react';

export function PhoneMenu({label, children}: {label: string; children: ReactNode}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pushed = useRef(false);

  function close() {
    dialog.current?.close();
    trigger.current?.focus();
    if (pushed.current) {
      pushed.current = false;
      if (history.state?.smhPhoneMenu) history.back();
    }
  }

  function open() {
    const menu = dialog.current;
    if (!menu) return;
    menu.showModal();
    history.pushState({...history.state, smhPhoneMenu: true}, '');
    pushed.current = true;
    window.addEventListener('popstate', () => {
      pushed.current = false;
      if (menu.open) close();
    }, {once: true});
  }

  return <div className="mobile-menu">
    <button ref={trigger} className="phone-menu-toggle" type="button" aria-haspopup="dialog" onClick={open} aria-label={label}>☰</button>
    <dialog ref={dialog} className="phone-menu-dialog" aria-label={label} onCancel={event => {event.preventDefault(); close();}}>
      <button className="phone-menu-toggle phone-menu-close" type="button" onClick={close} aria-label={label}>×</button>
      <div className="mobile-panel">{children}</div>
    </dialog>
  </div>;
}
