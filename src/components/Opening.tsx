"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Opening.module.css";

/**
 * "Beyond the Veil": ~3s silk → wordmark → reveal of the hero.
 * - Decided before first paint by the inline script in layout.tsx, which adds
 *   html.intro only on a first visit this session and when motion is allowed.
 *   Without that class this overlay is display:none, so the hero never waits.
 * - Never blocks: if the video has not started within 1.2s it simply fades out.
 * - Skip button is available from the first frame; Escape also skips.
 */
const TOTAL_MS = 3000;

export default function Opening() {
  const [phase, setPhase] = useState<"play" | "leave" | "done">("play");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;

    const finish = () => {
      setPhase("leave");
      root.classList.add("intro-out");
      window.setTimeout(() => {
        setPhase("done");
        root.classList.remove("intro", "intro-out");
      }, 1100);
    };

    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      finish();
    };

    const v = videoRef.current;
    v?.play().catch(end);
    const watchdog = window.setTimeout(() => {
      if (!v || v.currentTime === 0) end();
    }, 1200);
    const timer = window.setTimeout(end, TOTAL_MS - 1100 + 600);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && end();
    window.addEventListener("keydown", onKey);
    (window as Window & { __skipIntro?: () => void }).__skipIntro = end;

    return () => {
      window.clearTimeout(watchdog);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`${styles.veil} ${phase === "leave" ? styles.leave : ""}`}>
      <video
        ref={videoRef}
        className={styles.silk}
        src="/media/opening-silk.mp4"
        poster="/media/opening-silk-poster.jpg"
        aria-hidden="true"
        muted
        playsInline
        preload="none"
      />
      <p className={styles.mark} aria-hidden="true">
        Catapult
      </p>
      <button
        className={styles.skip}
        aria-label="Skip the opening animation"
        onClick={() => (window as Window & { __skipIntro?: () => void }).__skipIntro?.()}
      >
        Skip
      </button>
    </div>
  );
}
