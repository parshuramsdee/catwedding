import Image from "next/image";
import ArrowUpRight from "./ArrowUpRight";
import Reveal from "./Reveal";
import { SIGNATURE_WEDDINGS, type SignatureWedding } from "@/content/weddings";
import styles from "./SignatureCollection.module.css";

/**
 * Stage 4 — Signature weddings.
 * An asymmetric editorial portfolio: oversized architectural photographs, offset
 * portraits and numbered project labels, composed differently for each project.
 *
 * Honesty: no client projects exist yet. Every entry is a layout placeholder using
 * concept imagery and is labelled as such on the page. Content lives in
 * src/content/weddings.ts so real projects can replace it without layout changes.
 */

/* Composition per position. Five projects: a feature, a staggered pair,
   a wide image with a side label, and a mirrored feature to close. */
const LAYOUTS = ["feature", "pairA", "pairB", "side", "mirror"] as const;
type Layout = (typeof LAYOUTS)[number];

export default function SignatureCollection() {
  const anyPlaceholder = SIGNATURE_WEDDINGS.some((w) => w.placeholder);

  return (
    <section id="weddings" className={styles.section} aria-labelledby="weddings-title">
      <header className={styles.header}>
        <Reveal className={styles.heading}>
          <p className="eyebrow">Signature weddings</p>
          <h2 id="weddings-title" className={styles.title}>
            <span className={styles.lineWrap}>
              <span className={styles.line}>Celebrations</span>
            </span>{" "}
            <span className={styles.lineWrap}>
              <em className={styles.line}>Beyond the Ordinary.</em>
            </span>
          </h2>
        </Reveal>
        {anyPlaceholder && (
          <Reveal className={styles.note}>
            <p>
              Our portfolio is being curated. The layout below previews it with concept imagery;
              each celebration will be replaced by a Catapult wedding as the stories are approved.
            </p>
            <p className={styles.credit}>Concept imagery</p>
          </Reveal>
        )}
      </header>

      <ol className={styles.list}>
        {SIGNATURE_WEDDINGS.map((wedding, i) => (
          <Project
            key={wedding.slug}
            wedding={wedding}
            index={i}
            layout={LAYOUTS[i % LAYOUTS.length]}
          />
        ))}
      </ol>
    </section>
  );
}

function Project({
  wedding,
  index,
  layout,
}: {
  wedding: SignatureWedding;
  index: number;
  layout: Layout;
}) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `wedding-${wedding.slug}`;
  const showWide = layout !== "pairA" && layout !== "pairB";
  const showPortrait = layout !== "side";

  return (
    <li className={`${styles.item} ${styles[layout]}`}>
      <article className={styles.project} aria-labelledby={titleId}>
        {showWide && (
          <Reveal as="figure" className={`${styles.figure} ${styles.wide}`} threshold={0.15}>
            <div className={styles.frame}>
              <div className={styles.zoom}>
                <Image
                  src={wedding.wide.src}
                  alt={wedding.wide.alt}
                  width={wedding.wide.width}
                  height={wedding.wide.height}
                  sizes={
                    layout === "side"
                      ? "(max-width: 760px) 100vw, 64vw"
                      : "(max-width: 760px) 100vw, 78vw"
                  }
                  quality={75}
                  className={styles.img}
                />
              </div>
            </div>
          </Reveal>
        )}

        {showPortrait && (
          <Reveal
            as="figure"
            className={`${styles.figure} ${styles.portrait}`}
            threshold={0.15}
          >
            <div className={styles.frame}>
              <div className={styles.zoom}>
                <Image
                  src={wedding.portrait.src}
                  alt={wedding.portrait.alt}
                  width={wedding.portrait.width}
                  height={wedding.portrait.height}
                  sizes={
                    showWide
                      ? "(max-width: 760px) 62vw, 30vw"
                      : "(max-width: 760px) 100vw, 40vw"
                  }
                  quality={75}
                  className={styles.img}
                />
              </div>
            </div>
          </Reveal>
        )}

        <Reveal className={styles.label}>
          <p className={styles.meta}>
            <span className={styles.number} aria-hidden="true">
              {number}
            </span>
            <span className={styles.rule} aria-hidden="true" />
            <span className="visually-hidden">Project {number}, </span>
            <span className={styles.destination}>{wedding.destination}</span>
          </p>
          <h3 id={titleId} className={styles.projectTitle}>
            <span className={styles.titleInner}>{wedding.title}</span>
          </h3>
          <p className={styles.concept}>{wedding.designConcept}</p>
          <div className={styles.foot}>
            {wedding.href ? (
              <a className="text-link" href={wedding.href}>
                View the celebration
                <span className="visually-hidden">: {wedding.title}</span>
                <ArrowUpRight />
              </a>
            ) : (
              <span className={styles.soon}>Full story coming soon</span>
            )}
            {wedding.placeholder && (
              <span className={styles.placeholder}>
                Layout placeholder · client project to come
              </span>
            )}
          </div>
        </Reveal>
      </article>
    </li>
  );
}
