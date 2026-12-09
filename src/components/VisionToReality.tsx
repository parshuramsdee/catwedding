"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Reveal from "./Reveal";
import styles from "./VisionToReality.module.css";

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/**
 * Before/after comparison: a pencil-style concept drawing over the finished scene.
 * Conceptual prototype only. Both images are AI concept imagery (the drawing was derived
 * from the photograph), not a Catapult client project; the real section will pair an
 * actual design sketch with photography of the same delivered wedding.
 *
 * `pos` is the percentage of the frame, from the left, that shows the drawing.
 */
export default function VisionToReality() {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const touched = useRef(false);
  const raf = useRef(0);

  const fromClientX = useCallback((x: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    setPos(clamp(((x - r.left) / r.width) * 100));
  }, []);

  const stopIntro = () => {
    touched.current = true;
    cancelAnimationFrame(raf.current);
  };

  /* A single, slow sweep the first time the frame is seen, hinting that it moves.
     Skipped for reduced motion and as soon as the visitor touches the slider. */
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (touched.current) return;
        const start = performance.now();
        const dur = 2200;
        const step = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, (now - start) / dur);
          // out and back: 50 → 68 → 50, eased
          const wave = Math.sin(Math.PI * t);
          setPos(50 + 18 * wave * wave);
          if (t < 1) raf.current = requestAnimationFrame(step);
        };
        raf.current = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    stopIntro();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromClientX(e.clientX);
    // keep keyboard focus in sync with the control being operated
    handle.current?.focus({ preventScroll: true });
    e.preventDefault();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromClientX(e.clientX);
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, (p: number) => number> = {
      ArrowLeft: (p) => p - 2,
      ArrowDown: (p) => p - 2,
      ArrowRight: (p) => p + 2,
      ArrowUp: (p) => p + 2,
      PageDown: (p) => p - 10,
      PageUp: (p) => p + 10,
      Home: () => 0,
      End: () => 100,
    };
    const fn = steps[e.key];
    if (!fn) return;
    e.preventDefault();
    stopIntro();
    setPos((p) => clamp(Math.round(fn(p))));
  };

  const rounded = Math.round(pos);

  return (
    <section id="vision" className={styles.section} aria-labelledby="vision-title">
      <Reveal className={styles.header}>
        <p className="eyebrow">From vision to reality</p>
        <h2 id="vision-title" className={styles.title}>
          <span>What We Imagine.</span> <em>What We Create.</em>
        </h2>
      </Reveal>

      <Reveal as="figure" className={styles.figure} threshold={0.15}>
        <div
          ref={frame}
          className={styles.frame}
          style={{ "--pos": pos } as CSSProperties}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <Image
            src="/media/concept/vision-photo.jpg"
            alt="The finished scene: a lakeside mandap of roses and marigold strands at dusk, a bride walking a diya-lit aisle between seated guests."
            width={2000}
            height={1116}
            sizes="(max-width: 900px) 100vw, 88vw"
            quality={80}
            className={styles.img}
            draggable={false}
          />
          <div className={styles.sketch}>
            <Image
              src="/media/concept/vision-sketch.jpg"
              alt="The same scene as a pencil-style concept drawing."
              width={2000}
              height={1116}
              sizes="(max-width: 900px) 100vw, 88vw"
              quality={80}
              className={styles.img}
              draggable={false}
            />
          </div>

          <span className={`${styles.corner} ${styles.cornerLeft}`} aria-hidden="true">
            Concept
          </span>
          <span className={`${styles.corner} ${styles.cornerRight}`} aria-hidden="true">
            Celebration
          </span>

          <div
            ref={handle}
            className={styles.handle}
            role="slider"
            tabIndex={0}
            aria-label="Compare concept drawing and finished celebration"
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rounded}
            aria-valuetext={`${rounded}% concept drawing, ${100 - rounded}% finished celebration`}
            onKeyDown={onKeyDown}
          >
            <span className={styles.knob} aria-hidden="true">
              <svg viewBox="0 0 24 10" fill="none">
                <path d="M5 1 1 5l4 4M19 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
          </div>
        </div>

        <figcaption className={styles.caption}>
          <p className={styles.badge}>Conceptual prototype · not a client project</p>
          <p className={styles.captionText}>
            Every celebration begins as a drawing. Here, a pencil-style study and its finished
            scene show how this space will work; in the final site it will pair Catapult&rsquo;s
            own design sketches with photographs of the same wedding, as delivered.
          </p>
          <p className={styles.hint}>
            Drag the line, or focus it and use the arrow keys. Concept imagery.
          </p>
        </figcaption>
      </Reveal>
    </section>
  );
}
