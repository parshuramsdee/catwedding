"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Nav.module.css";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Our Story", href: "#story" },
  { label: "Our Weddings", href: "#weddings" },
  { label: "Destinations", href: "#destinations" },
  { label: "Our Expertise", href: "#expertise" },
  { label: "The Journal", href: "#journal" },
  { label: "Private Consultation", href: "#consultation" },
];

/**
 * Minimal three-part navigation: menu trigger · wordmark · consultation.
 * Transparent over the hero (#hero), ivory once the hero has scrolled away.
 * Full-screen menu: curtain reveal, focus trapped, Escape closes, focus returns.
 */
export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Switch to the solid bar once the hero is mostly out of view.
  useEffect(() => {
    // Pages without a hero use the solid bar from the first observer callback.
    const hero = document.getElementById("hero") ?? document.body;
    const io = new IntersectionObserver(
      ([entry]) => setSolid(entry.target === document.body || entry.intersectionRatio < 0.15),
      { threshold: [0, 0.15, 0.5, 1] },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // While open: lock page scroll, make the page inert, trap focus, Escape closes.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    main?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const focusables = menuRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
    };
  }, [open, close]);

  return (
    <>
      <header className={`${styles.bar} ${solid ? styles.solid : ""}`}>
        <button
          ref={triggerRef}
          className={styles.trigger}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          <span className={styles.burger} aria-hidden="true" />
          Menu
        </button>
        <a className={styles.wordmark} href="#top" aria-label="Catapult Weddings, home">
          Catapult
        </a>
        <a className={styles.cta} href="#consultation">
          <span className={styles.ctaLong}>Private Consultation</span>
          <span className={styles.ctaShort}>Enquire</span>
        </a>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        className={`${styles.menu} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <button ref={closeRef} className={styles.close} onClick={close}>
          <span className={styles.closeX} aria-hidden="true" />
          Close
        </button>
        <nav aria-label="Primary" className={styles.menuNav}>
          <ol>
            {LINKS.map((l, i) => (
              <li key={l.label} style={{ "--i": i } as React.CSSProperties}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <figure className={styles.menuFigure}>
          <div className={styles.menuPhoto} aria-hidden="true" />
          <figcaption>Awaiting a signature Catapult wedding photograph</figcaption>
        </figure>
      </div>
    </>
  );
}
