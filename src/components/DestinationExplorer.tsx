"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import ArrowUpRight from "./ArrowUpRight";
import Reveal from "./Reveal";
import { DESTINATIONS } from "@/content/destinations";
import styles from "./DestinationExplorer.module.css";

/**
 * Stage 4 — Destinations.
 * A full-bleed cinematic stage: an editorial selector (WAI-ARIA tabs, automatic
 * activation, arrow keys / Home / End) changes the destination, and the
 * architectural image crossfades beneath while the content panel settles in.
 *
 * Loading: only the first image is in the page at first. Another destination's
 * image is added when its tab is hovered, focused or chosen, and it fades in over
 * the current one only once it has loaded, so there is never a blank frame.
 * Reduced motion: the global override removes the crossfade and panel motion.
 *
 * Honesty: no destinations are confirmed yet. Entries are sample settings named by
 * setting type, illustrated with concept imagery, and labelled as such on the page.
 */
export default function DestinationExplorer() {
  const [active, setActive] = useState(0);
  // the image shown beneath the active one while the active one is still loading
  const [previous, setPrevious] = useState<number | null>(null);
  const [mounted, setMounted] = useState<ReadonlySet<number>>(() => new Set([0]));
  // index 0 counts as loaded so the server render (and no-JS) shows it immediately
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const warm = (i: number) => {
    if (!mounted.has(i)) setMounted((s) => new Set(s).add(i));
  };

  const select = (i: number) => {
    if (i === active) return;
    warm(i);
    setPrevious(loaded.has(active) ? active : previous);
    setActive(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = DESTINATIONS.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="destinations" className={styles.section} aria-labelledby="destinations-title">
      <Reveal className={styles.header}>
        <p className="eyebrow">Destinations</p>
        <h2 id="destinations-title" className={styles.title}>
          <span className={styles.lineWrap}>
            <span className={styles.line}>Love Knows</span>
          </span>{" "}
          <span className={styles.lineWrap}>
            <em className={styles.line}>No Borders.</em>
          </span>
        </h2>
        <p className={styles.lede}>
          From still lakes to carved courtyards, every setting asks for its own design. Choose a
          setting to see how we imagine it.
        </p>
      </Reveal>

      <div className={styles.media}>
        {DESTINATIONS.map((d, i) => {
          if (!mounted.has(i)) return null;
          const isLoaded = loaded.has(i);
          const state =
            i === active && isLoaded ? "active" : i === previous ? "previous" : "idle";
          return (
            <div
              key={d.slug}
              className={styles.slide}
              data-state={state}
              aria-hidden={i === active ? undefined : true}
            >
              <Image
                src={d.image.src}
                alt={d.image.alt}
                fill
                sizes="100vw"
                quality={75}
                className={styles.img}
                onLoad={() => {
                  if (!loaded.has(i)) setLoaded((s) => new Set(s).add(i));
                }}
              />
            </div>
          );
        })}
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={styles.explorer}>
        <div
          role="tablist"
          aria-label="Destination settings"
          className={styles.tabs}
          onKeyDown={onKeyDown}
        >
          {DESTINATIONS.map((d, i) => {
            const selected = i === active;
            return (
              <button
                key={d.slug}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`dest-tab-${d.slug}`}
                aria-selected={selected}
                aria-controls={`dest-panel-${d.slug}`}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => select(i)}
                onPointerEnter={() => warm(i)}
                onFocus={() => warm(i)}
              >
                <span className={styles.tabNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.tabName}>{d.name}</span>
              </button>
            );
          })}
        </div>

        {DESTINATIONS.map((d, i) => (
          <div
            key={d.slug}
            role="tabpanel"
            id={`dest-panel-${d.slug}`}
            aria-labelledby={`dest-tab-${d.slug}`}
            tabIndex={0}
            hidden={i !== active}
            className={styles.panel}
          >
            {d.placeholder && (
              <p className={styles.placeholder}>Sample setting · client to confirm destinations</p>
            )}
            <h3 className={styles.panelTitle}>{d.name}</h3>
            <p className={styles.intro}>{d.intro}</p>
            <div className={styles.venues}>
              <p className={styles.venuesLabel} id={`dest-venues-${d.slug}`}>
                Featured venue types
              </p>
              <ul aria-labelledby={`dest-venues-${d.slug}`}>
                {d.venueTypes.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
            <a className={`text-link ${styles.enquire}`} href={d.enquiryHref} data-destination={d.slug}>
              Enquire about this setting
              <span className="visually-hidden">: {d.name}</span>
              <ArrowUpRight />
            </a>
          </div>
        ))}
      </div>

      <p className={styles.credit}>Concept imagery</p>
    </section>
  );
}
