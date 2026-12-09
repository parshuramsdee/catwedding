"use client";

import Image from "next/image";
import { useState } from "react";
import { recognition, testimonials } from "@/content/testimonials";
import Reveal from "./Reveal";
import styles from "./Testimonials.module.css";

/**
 * "Kind words": an editorial, one-quote-at-a-time reading of approved testimonials.
 * Data lives in src/content/testimonials.ts. Until couples approve their words the
 * section shows an honest empty state: no invented quotes, names or awards.
 */
export default function Testimonials() {
  const approved = testimonials.filter((t) => t.approved);
  const [index, setIndex] = useState(0);
  const count = approved.length;
  const current = count ? approved[index % count] : null;

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <section id="stories" className={styles.section} aria-labelledby="stories-title">
      <header className={styles.head}>
        <p className="eyebrow">Kind words</p>
        <h2 id="stories-title" className={styles.title}>
          Stories That Stay <em>With Us.</em>
        </h2>
      </header>

      {current ? (
        <div className={styles.stage}>
          <div
            className={`${styles.reading} ${current.image ? styles.withImage : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {/* key restarts the fade for each new quote */}
            <figure key={index} className={styles.quoteFigure}>
              <span className={styles.mark} aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className={styles.quote}>
                <p>{current.quote}</p>
              </blockquote>
              <figcaption className={styles.attribution}>
                <span className={styles.name}>{current.attribution}</span>
                {current.celebration && (
                  <span className={styles.celebration}>{current.celebration}</span>
                )}
              </figcaption>
            </figure>
            {current.image && (
              <div key={`img-${index}`} className={styles.photo}>
                <Image
                  src={current.image.src}
                  alt={current.image.alt}
                  width={current.image.width}
                  height={current.image.height}
                  sizes="(max-width: 760px) 80vw, 30vw"
                  quality={80}
                  loading="lazy"
                  className={styles.img}
                />
              </div>
            )}
          </div>

          {count > 1 && (
            <div className={styles.controls}>
              <p className={styles.counter}>
                <span className="visually-hidden">Testimonial </span>
                <span className={styles.counterNow}>{String((index % count) + 1).padStart(2, "0")}</span>
                <span className={styles.counterRule} aria-hidden="true" />
                <span className="visually-hidden"> of </span>
                <span>{String(count).padStart(2, "0")}</span>
              </p>
              <div className={styles.buttons}>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                >
                  <Arrow flip />
                </button>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                >
                  <Arrow />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <Reveal className={styles.empty}>
          <span className={styles.emptyMark} aria-hidden="true">
            &ldquo;
          </span>
          <div className={styles.emptyText}>
            <p className={styles.emptyLine}>
              Their words, <em>in their own time.</em>
            </p>
            <p className={styles.emptyNote}>
              Client testimonials will appear here once couples have approved them.
            </p>
          </div>
        </Reveal>
      )}

      {recognition.length > 0 && (
        <div className={styles.recognition}>
          <h3 className={styles.recognitionTitle}>Recognition</h3>
          <ul className={styles.recognitionList}>
            {recognition.map((r) => (
              <li key={`${r.kind}-${r.name}`}>
                <span className={styles.recognitionKind}>{r.kind}</span>
                <span className={styles.recognitionName}>{r.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`${styles.arrow} ${flip ? styles.flip : ""}`}
      viewBox="0 0 28 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 6h26M21 1l5 5-5 5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
