"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function HeaderMenu({
  children,
  openLabel,
  closeLabel,
  menuLabel,
}: {
  children: ReactNode;
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
}) {
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeOnDesktop() {
      if (desktop.matches) drawer.current?.close();
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <button
        type="button"
        className="burger"
        aria-label={openLabel}
        aria-haspopup="dialog"
        aria-controls="header-drawer"
        onClick={() => drawer.current?.showModal()}
      >
        <span />
        <span />
        <span />
      </button>
      <dialog
        id="header-drawer"
        className="header-drawer"
        aria-label={menuLabel}
        ref={drawer}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target instanceof Element && event.target.closest("a"))
          ) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="header-drawer-content">
          <button
            type="button"
            className="header-close"
            aria-label={closeLabel}
            onClick={() => drawer.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
