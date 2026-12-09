"use client";

import { useEffect, useState } from "react";
import styles from "./BehindTheExtraordinary.module.css";

/**
 * Previous / next buttons for a horizontal scroll-snap strip, found by id.
 * They step by one frame and disable themselves at either end.
 */
export default function BehindStripControls({ targetId }: { targetId: string }) {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  const step = (dir: 1 | -1) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const cells = Array.from(el.children) as HTMLElement[];
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const here = el.scrollLeft + pad;
    // next cell whose left edge lies beyond the current snap point (or the previous one)
    const target =
      dir === 1
        ? cells.find((c) => c.offsetLeft > here + 4)
        : [...cells].reverse().find((c) => c.offsetLeft < here - 4);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: target ? target.offsetLeft - pad : dir === 1 ? el.scrollWidth : 0,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={styles.control}
        aria-controls={targetId}
        aria-label="Previous frame"
        disabled={atStart}
        onClick={() => step(-1)}
      >
        <svg viewBox="0 0 24 10" fill="none" aria-hidden="true">
          <path d="M23 5H1M5 1 1 5l4 4" stroke="currentColor" strokeWidth="1" />
        </svg>
      </button>
      <button
        type="button"
        className={styles.control}
        aria-controls={targetId}
        aria-label="Next frame"
        disabled={atEnd}
        onClick={() => step(1)}
      >
        <svg viewBox="0 0 24 10" fill="none" aria-hidden="true">
          <path d="M1 5h22M19 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
        </svg>
      </button>
    </div>
  );
}
