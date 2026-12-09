"use client";

import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import styles from "./WeddingWalk.module.css";

/**
 * Stage 3 — The Wedding Walk.
 * One pinned stage carries seven chapters. Scroll position drives each film frame
 * by frame: scroll down and she walks on, stop and she pauses, scroll up and she
 * walks back. At the end of each chapter the scene dissolves into the next.
 * Each chapter's film downloads only as the visitor approaches it.
 *
 * Reduced motion: no pinning, no film — seven still panels with their text.
 */

type Chapter = {
  key: string;
  number: string;
  name: string;
  title: [string, string];
  story: string;
  alt: string;
};

const CHAPTERS: Chapter[] = [
  {
    key: "engagement",
    number: "one",
    name: "Engagement",
    title: ["The First", "Promise."],
    story:
      "Two families, one garden and the very first yes. Every celebration we design begins with the moment it all began.",
    alt: "A bride in a blush lehenga walks beneath a rose and wisteria pergola towards a floral engagement stage where guests are waiting.",
  },
  {
    key: "haldi",
    number: "two",
    name: "Haldi",
    title: ["Golden", "Blessings."],
    story:
      "Turmeric, marigolds and laughter in the courtyard: the morning the whole family gathers to bless her.",
    alt: "A bride in a mustard-yellow lehenga walks along a path of marigold petals in a sandstone courtyard hung with marigold garlands, towards her family dressed in yellow.",
  },
  {
    key: "mehendi",
    number: "three",
    name: "Mehendi",
    title: ["Stories in", "Henna."],
    story:
      "An afternoon of colour and song, where every swirl of henna holds a story only she will know.",
    alt: "A bride in an emerald lehenga walks across a garden lawn under jewel-coloured silk drapes, past guests having henna applied, towards a flower-decked swing.",
  },
  {
    key: "sangeet",
    number: "four",
    name: "Sangeet",
    title: ["A Night of", "Music."],
    story:
      "Chandeliers, music and everyone she loves, dancing until the stars come out.",
    alt: "A bride in a wine-and-gold sequined lehenga walks through a palace hall lit by crystal chandeliers towards a stage where guests are dancing.",
  },
  {
    key: "mandap",
    number: "five",
    name: "Mandap",
    title: ["Seven Sacred", "Vows."],
    story:
      "By the light of the sacred fire, seven steps and seven promises make two lives one.",
    alt: "A bride in a red and gold bridal lehenga walks down a diya-lit aisle between seated guests towards a floral mandap with a sacred fire, beside a lake at dusk.",
  },
  {
    key: "reception",
    number: "six",
    name: "Reception",
    title: ["An Evening to", "Remember."],
    story:
      "Candlelight, chandeliers in the trees and every guest raising a glass to forever.",
    alt: "A bride in an ivory lehenga-gown walks down a candlelit aisle of white flowers under chandeliers hung from old trees, towards a white floral reception stage.",
  },
  {
    key: "newbeginning",
    number: "seven",
    name: "A New Beginning",
    title: ["Forever Starts", "Here."],
    story:
      "The celebration ends; the story is only beginning. Let us design yours.",
    alt: "At sunrise a newly married couple walk hand in hand along a lakeside path scattered with rose petals towards a palace pavilion in the mist.",
  },
];

const N = CHAPTERS.length;
/* within a chapter: share of its scroll used by the film; the rest holds and dissolves */
const FILM_END = 0.84;
const FADE_START = 0.88;
/* text steps within a chapter: label, title, story */
const STEPS = [0.03, 0.14, 0.36];
const TEXT_OUT = 0.84;
/* skip curtain: close, hold on the wordmark, open (matches the CSS) */
const CURTAIN_MS = 750;
const CURTAIN_HOLD = 250;

const src = (key: string, portrait: boolean, kind: "" | "-poster") =>
  `/media/walk/${key}-${portrait ? "m" : "d"}${kind}${kind ? ".jpg" : ".mp4"}`;

export default function WeddingWalk() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  /* Skipping 24 screens of film by smooth scroll would flash through every chapter.
     Instead a curtain closes in the direction of travel, the page jumps behind it,
     and the curtain opens again on the section above or below. */
  const leave = useCallback((e: MouseEvent<HTMLAnchorElement>, dir: "up" | "down") => {
    const curtain = curtainRef.current;
    const target = document.getElementById(dir === "down" ? "after-walk" : "journey");
    if (!curtain || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (curtain.dataset.state === "in" || curtain.dataset.state === "out") return;

    curtain.dataset.dir = dir;
    void curtain.offsetWidth; // apply the waiting position before the transition starts
    curtain.dataset.state = "in";

    window.setTimeout(() => {
      // going down, clear the walk completely so none of it sits under the nav bar
      if (dir === "down") {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
      } else {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          curtain.dataset.state = "out";
          window.setTimeout(() => (curtain.dataset.state = "idle"), CURTAIN_MS);
        }),
      );
    }, CURTAIN_MS + CURTAIN_HOLD);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const portrait = matchMedia("(max-aspect-ratio: 1/1)").matches;
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>("[data-scene]"));
    const videos = scenes.map((s) => s.querySelector("video")!);
    const railItems = Array.from(stage.querySelectorAll<HTMLElement>("[data-rail]"));

    const loaded = new Array(N).fill(false);
    const ready = new Array(N).fill(false);
    const shown = new Array(N).fill(0);
    let near = false;
    let raf = 0;
    let active = -1;
    let lastY = window.scrollY;
    const steps = new Array(N).fill(-1);
    const opac = new Array(N).fill(-1);

    // Each film is downloaded whole and played from memory. Scrubbing needs every
    // frame to be seekable, and not every host honours Range requests (Cloudflare's
    // asset server, for one, answers with the full file), which leaves a streamed
    // video unseekable. A blob URL is always seekable, on every browser.
    const blobUrls: string[] = [];
    const aborter = new AbortController();
    const load = (i: number) => {
      if (i < 0 || i >= N || loaded[i]) return;
      loaded[i] = true;
      const v = videos[i];
      const url = src(CHAPTERS[i].key, portrait, "");
      v.poster = src(CHAPTERS[i].key, portrait, "-poster");
      fetch(url, { signal: aborter.signal })
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.blob();
        })
        .then((blob) => {
          const objectUrl = URL.createObjectURL(blob);
          blobUrls.push(objectUrl);
          v.src = objectUrl;
          v.load();
        })
        .catch((err: unknown) => {
          if (aborter.signal.aborted) return;
          // fall back to streaming the file directly
          void err;
          v.src = url;
          v.load();
        });
    };

    const cleanups = videos.map((v, i) => {
      const onMeta = () => {
        ready[i] = true;
        // iOS only allows seeking after the video has started once; muted play is allowed.
        v.play().then(() => v.pause()).catch(() => {});
        schedule();
      };
      v.addEventListener("loadedmetadata", onMeta);
      return () => v.removeEventListener("loadedmetadata", onMeta);
    });

    // start downloading the first chapter well before the section arrives
    const io = new IntersectionObserver(
      (entries) => {
        near = entries.some((e) => e.isIntersecting);
        if (near) schedule();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(root);

    const progress = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
    };

    const seek = (i: number, t: number) => {
      const v = videos[i];
      if (!ready[i] || !v.duration) return false;
      const target = t * (v.duration - 0.05);
      shown[i] += (target - shown[i]) * 0.22;
      if (Math.abs(target - shown[i]) < 0.004) shown[i] = target;
      if (!v.seeking && Math.abs(v.currentTime - shown[i]) > 0.01) v.currentTime = shown[i];
      return shown[i] !== target;
    };

    const tick = () => {
      raf = 0;
      const P = progress();
      stage.style.setProperty("--p", P.toFixed(4));
      stage.dataset.start = P < 0.004 ? "true" : "false";
      // which way the visitor is travelling decides which skip is offered
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 4) {
        stage.dataset.dir = y > lastY ? "down" : "up";
        lastY = y;
      }
      if (near) load(0);

      const pos = Math.min(P * N, N - 0.0001);
      const i = Math.floor(pos);
      const local = pos - i;

      // the current chapter, the next one, and one back for scrolling up
      load(i);
      load(i + 1);
      if (local > 0.5) load(i + 2);

      if (i !== active) {
        active = i;
        stage.dataset.chapter = String(i);
        railItems.forEach((li, k) =>
          k === i ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current"),
        );
      }

      // scene visibility: the active scene, with the next dissolving in at the end
      const fade = i < N - 1 ? Math.min(1, Math.max(0, (local - FADE_START) / (1 - FADE_START))) : 0;
      scenes.forEach((s, k) => {
        const o = k === i ? 1 : k === i + 1 ? fade : 0;
        if (o !== opac[k]) {
          opac[k] = o;
          s.style.opacity = String(o);
          s.style.visibility = o > 0 ? "visible" : "hidden";
        }
        // text step for each chapter
        let st = 0;
        if (k === i) {
          st = STEPS.filter((t) => local >= t).length;
          if (k < N - 1 && local >= TEXT_OUT) st = 0;
        }
        if (st !== steps[k]) {
          steps[k] = st;
          s.dataset.step = String(st);
        }
      });

      let moving = seek(i, Math.min(1, local / FILM_END));
      if (i + 1 < N) moving = seek(i + 1, 0) || moving;
      if (i > 0) moving = seek(i - 1, 1) || moving;
      if (moving) raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    tick();

    return () => {
      aborter.abort();
      blobUrls.forEach((u) => URL.revokeObjectURL(u));
      io.disconnect();
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="walk" ref={rootRef} className={styles.walk} aria-labelledby="walk-title">
      <h2 id="walk-title" className="visually-hidden">
        The Wedding Walk: seven chapters
      </h2>

      <div ref={stageRef} className={styles.stage} data-chapter="0" data-start="true" data-dir="down">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.key}
            className={styles.scene}
            data-scene
            data-step="0"
            aria-labelledby={`walk-${c.key}`}
            style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
          >
            <video
              className={styles.film}
              muted
              playsInline
              preload="none"
              poster={i === 0 ? src(c.key, false, "-poster") : undefined}
              aria-hidden="true"
              tabIndex={-1}
            />
            {/* reduced motion and no-JS: a still frame instead of the film */}
            <picture className={styles.still}>
              <source media="(max-aspect-ratio: 1/1)" srcSet={`/media/walk/${c.key}-m-still.jpg`} />
              <img
                src={`/media/walk/${c.key}-d-still.jpg`}
                alt={c.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className={styles.shade} aria-hidden="true" />

            <div className={styles.copy}>
              <p className={`eyebrow ${styles.label}`}>
                <span>
                  Chapter {c.number} <span aria-hidden="true">·</span> {c.name}
                </span>
              </p>
              <h3 id={`walk-${c.key}`} className={styles.title}>
                <span className={styles.titleInner}>
                  {c.title[0]} <em>{c.title[1]}</em>
                </span>
              </h3>
              <p className={styles.story}>{c.story}</p>
              {i === N - 1 && (
                <a className={styles.cta} href="#consultation">
                  Begin your story
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </a>
              )}
            </div>
          </article>
        ))}

        <p className={styles.cue} aria-hidden="true">
          Scroll to walk with her
          <span className={styles.cueLine} />
        </p>

        <div className={styles.rail}>
          <span className={styles.thread} aria-hidden="true">
            <span className={styles.threadFill} />
          </span>
          <ol className={styles.chapters} aria-label="Chapters of the Wedding Walk">
            {CHAPTERS.map((c, i) => (
              <li
                key={c.key}
                data-rail
                className={styles.chapter}
                aria-current={i === 0 ? "step" : undefined}
              >
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.name}>{c.name}</span>
              </li>
            ))}
          </ol>
        </div>

        <span className={styles.credit}>Concept imagery</span>
        <a
          className={`${styles.skip} ${styles.skipDown}`}
          href="#after-walk"
          onClick={(e) => leave(e, "down")}
        >
          Skip the journey
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 1v10M2 7l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </a>
        <a
          className={`${styles.skip} ${styles.skipUp}`}
          href="#journey"
          onClick={(e) => leave(e, "up")}
        >
          Skip back up
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 11V1M2 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </a>
      </div>

      <div ref={curtainRef} className={styles.curtain} data-state="idle" aria-hidden="true">
        <span className={styles.curtainMark}>Catapult</span>
        <span className={styles.curtainLine} />
      </div>
    </section>
  );
}
