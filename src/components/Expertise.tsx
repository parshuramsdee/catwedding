"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import Reveal from "./Reveal";
import styles from "./Expertise.module.css";

type Service = {
  title: string;
  description: string;
  image: { src: string; width: number; height: number; alt: string; position?: string };
};

/* Proposed service list and descriptions, subject to client approval.
   Imagery is AI concept imagery, matched to each service by mood only;
   none of it documents a Catapult wedding. */
const SERVICES: Service[] = [
  {
    title: "Wedding planning and strategy",
    description:
      "A considered plan shaped around your priorities, your families and your timeline, so every decision that follows has a clear purpose.",
    image: {
      src: "/media/concept/engagement-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "A rose garden pergola laid for an intimate gathering in soft afternoon light.",
    },
  },
  {
    title: "Creative direction",
    description:
      "One guiding idea, drawn from your story and carried through colour, light, music and every moment in between.",
    image: {
      src: "/media/concept/mehendi-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "Silk drapes and low seating arranged across a garden lawn for a mehendi afternoon.",
    },
  },
  {
    title: "Wedding design and décor",
    description:
      "Spaces composed with florals, fabric, light and texture, designed to be felt as much as seen.",
    image: {
      src: "/media/concept/mandap-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "A floral mandap of roses and marigold strands on a lakeside terrace at dusk.",
    },
  },
  {
    title: "Destination and venue curation",
    description:
      "Palaces, gardens, lakesides and private estates, matched to the scale and spirit of your celebration.",
    image: {
      src: "/media/concept/newbeginning-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "A pavilion on still water, lit by sunrise.",
    },
  },
  {
    title: "Guest hospitality",
    description:
      "Arrivals, stays and small courtesies arranged so that every guest feels personally expected.",
    image: {
      src: "/media/concept/haldi-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "A haveli courtyard beneath a canopy of marigold garlands, set for a haldi morning.",
    },
  },
  {
    title: "Entertainment",
    description:
      "Performance and music paced to the mood of each ceremony, from intimate evenings to grand sangeet nights.",
    image: {
      src: "/media/concept/sangeet-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "A durbar hall under crystal chandeliers, prepared for a sangeet evening.",
    },
  },
  {
    title: "Logistics and production",
    description:
      "Vendors, schedules, staging and technical production coordinated behind the scenes, so the day unfolds without a visible seam.",
    image: {
      src: "/media/concept/reception-wide.jpg",
      width: 2000,
      height: 1116,
      alt: "Chandeliers suspended among trees above candlelit reception tables.",
    },
  },
  {
    title: "Complete event execution",
    description:
      "From the first conversation to the final farewell, one steady hand guiding every ceremony as it happens.",
    image: {
      src: "/media/concept/mandap-portrait.jpg",
      width: 1200,
      height: 1500,
      alt: "A bride in a red lehenga walks a petal-strewn aisle lined with diyas towards a lakeside mandap.",
      position: "50% 38%",
    },
  },
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * Service index. Desktop: a vertical tab list beside one large image that crossfades
 * as a service is chosen (click, keyboard, hover or focus). Below 900px the same data
 * renders as an accordion; CSS shows exactly one of the two structures.
 */
export default function Expertise() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = SERVICES.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;

  return (
    <section id="expertise" className={styles.section} aria-labelledby="expertise-title">
      <Reveal className={styles.header}>
        <p className="eyebrow">Our expertise</p>
        <h2 id="expertise-title" className={styles.title}>
          The Art Behind <em>the Extraordinary.</em>
        </h2>
        <p className={styles.intro}>
          Every discipline a celebration asks for, held together by a single creative vision.
        </p>
      </Reveal>

      {/* ── desktop: tabbed index ───────────────────────────────── */}
      <Reveal className={styles.index} threshold={0.12}>
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Our services"
          className={styles.list}
        >
          {SERVICES.map((s, i) => (
            <button
              key={s.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={tabId(i)}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={panelId}
              tabIndex={active === i ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <span className={styles.num} aria-hidden="true">
                {pad(i)}
              </span>
              <span className={styles.tabTitle}>{s.title}</span>
            </button>
          ))}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          className={styles.panel}
        >
          <figure className={styles.visual}>
            <div className={styles.stack}>
              {SERVICES.map((s, i) => (
                <Image
                  key={s.title}
                  src={s.image.src}
                  alt={active === i ? s.image.alt : ""}
                  aria-hidden={active === i ? undefined : true}
                  width={s.image.width}
                  height={s.image.height}
                  sizes="(max-width: 1180px) 48vw, 44vw"
                  quality={80}
                  className={styles.photo}
                  data-active={active === i}
                  style={s.image.position ? { objectPosition: s.image.position } : undefined}
                />
              ))}
            </div>
            <figcaption className={styles.caption}>
              <span>Concept imagery</span>
              <span aria-hidden="true">
                {pad(active)} / {pad(SERVICES.length - 1)}
              </span>
            </figcaption>
          </figure>
          <div className={styles.detail}>
            <h3 key={active} className={styles.detailTitle}>
              {SERVICES[active].title}
            </h3>
            <p className={styles.detailBody}>{SERVICES[active].description}</p>
          </div>
        </div>
      </Reveal>

      {/* ── mobile: accordion ───────────────────────────────────── */}
      <ul className={styles.accordion}>
        {SERVICES.map((s, i) => {
          const expanded = open === i;
          return (
            <li key={s.title} className={styles.item} data-open={expanded}>
              <h3 className={styles.itemHeading}>
                <button
                  type="button"
                  id={`${uid}-acc-${i}`}
                  aria-expanded={expanded}
                  aria-controls={`${uid}-region-${i}`}
                  className={styles.trigger}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  <span className={styles.num} aria-hidden="true">
                    {pad(i)}
                  </span>
                  <span className={styles.triggerTitle}>{s.title}</span>
                  <span className={styles.plus} aria-hidden="true" />
                </button>
              </h3>
              <div
                id={`${uid}-region-${i}`}
                role="region"
                aria-labelledby={`${uid}-acc-${i}`}
                className={styles.region}
                inert={!expanded}
              >
                <div className={styles.regionInner}>
                  <figure className={styles.itemFigure}>
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      width={s.image.width}
                      height={s.image.height}
                      sizes="100vw"
                      quality={80}
                      className={styles.itemPhoto}
                      style={s.image.position ? { objectPosition: s.image.position } : undefined}
                    />
                    <figcaption className={styles.itemCaption}>Concept imagery</figcaption>
                  </figure>
                  <p className={styles.itemBody}>{s.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
