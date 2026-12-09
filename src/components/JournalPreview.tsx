import Image from "next/image";
import Reveal from "./Reveal";
import styles from "./JournalPreview.module.css";

/**
 * Journal teaser. The journal itself is not built yet, so these are honest
 * "coming soon" notes: topic titles only, no links, no invented articles.
 * Imagery is AI concept imagery, not a documented Catapult wedding.
 */
const NOTES = [
  {
    tag: "Planning",
    title: "Choosing a season for a destination wedding",
    image: "/media/concept/newbeginning-mid-portrait.jpg",
    alt: "At sunrise, a newly married couple walk hand in hand along a petal-strewn lakeside path towards a domed pavilion.",
  },
  {
    tag: "Design",
    title: "Building a colour story across every ceremony",
    image: "/media/concept/mehendi-mid-portrait.jpg",
    alt: "A bride in an emerald lehenga crosses a garden lawn beneath jewel-coloured silk drapes towards a flower-decked swing.",
  },
  {
    tag: "Hospitality",
    title: "Caring for guests from arrival to farewell",
    image: "/media/concept/mandap-mid-portrait.jpg",
    alt: "A bride in red walks a diya-lit aisle between seated guests towards a floral mandap and sacred fire at dusk.",
  },
];

export default function JournalPreview() {
  return (
    <section id="journal" className={styles.section} aria-labelledby="journal-title">
      <header className={styles.head}>
        <p className="eyebrow">The journal</p>
        <h2 id="journal-title" className={styles.title}>
          Notes on <em>Celebration.</em>
        </h2>
        <p className={styles.intro}>
          <span className={styles.introLead}>The Catapult journal launches soon.</span>{" "}
          Considered notes on the craft of planning, designing and hosting a wedding.
        </p>
      </header>

      <ol className={styles.list}>
        {NOTES.map((note, i) => (
          <li key={note.title} className={styles.item}>
            <Reveal as="article" className={styles.card} threshold={0.15}>
              <figure className={styles.figure}>
                <div className={styles.frame} style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                  <Image
                    src={note.image}
                    alt={note.alt}
                    width={1200}
                    height={1500}
                    sizes="(max-width: 760px) 88vw, (max-width: 1024px) 31vw, 27vw"
                    quality={75}
                    loading="lazy"
                    className={styles.img}
                  />
                </div>
                <figcaption className={styles.caption}>Concept imagery</figcaption>
              </figure>
              <div className={styles.meta}>
                <span className={styles.index} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.tag}>{note.tag}</span>
                <span className={styles.soon}>Coming soon</span>
              </div>
              <h3 className={styles.cardTitle}>{note.title}</h3>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
