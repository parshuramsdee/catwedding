import Image from "next/image";
import Reveal from "./Reveal";
import StripControls from "./BehindStripControls";
import styles from "./BehindTheExtraordinary.module.css";

type Frame = {
  title: string;
  note: string;
  shape: "tall" | "wide" | "square";
  /** Only one frame has imagery today; every other slot awaits Catapult's own photographs. */
  image?: { src: string; width: number; height: number; alt: string };
};

/* Studio frames. Placeholders mark where real photography of the founder, team and
   production will go; nothing here depicts Catapult's people or projects yet. */
const FRAMES: Frame[] = [
  {
    title: "Founder portrait",
    note: "The person behind every first conversation.",
    shape: "tall",
  },
  {
    title: "Design development",
    note: "Ideas drawn, sampled and refined until they hold.",
    shape: "wide",
  },
  {
    title: "Floral craftsmanship",
    note: "Every stem placed by hand.",
    shape: "tall",
    image: {
      src: "/media/philosophy-v2-craft.jpg",
      width: 1792,
      height: 2400,
      alt: "A florist's hands set a blush garden rose into an installation of roses, peonies and eucalyptus.",
    },
  },
  {
    title: "Material selection",
    note: "Fabric, metal, wood and light, tested side by side.",
    shape: "square",
  },
  {
    title: "The creative team",
    note: "Designers, planners and makers at one table.",
    shape: "wide",
  },
  {
    title: "Production setup",
    note: "Structures raised, rigged and lit before guests arrive.",
    shape: "tall",
  },
  {
    title: "On-site coordination",
    note: "One timeline, followed minute by minute.",
    shape: "wide",
  },
  {
    title: "Quality control",
    note: "A final walk-through before the doors open.",
    shape: "square",
  },
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * Behind the scenes: studio method on a dark olive ground, then a horizontal
 * scroll-snap strip of captioned frames. Native scrolling does the work, so the strip
 * is usable by touch, trackpad and keyboard; the client-only arrows are an addition.
 */
export default function BehindTheExtraordinary() {
  return (
    <section id="behind" className={styles.section} aria-labelledby="behind-title">
      <div className={styles.top}>
        <Reveal className={styles.heading}>
          <p className={`eyebrow ${styles.eyebrow}`}>Behind the extraordinary</p>
          <h2 id="behind-title" className={styles.title}>
            Extraordinary is <em>never accidental.</em>
          </h2>
        </Reveal>

        <Reveal className={styles.method}>
          <p className={styles.lede}>
            Every celebration we imagine still has to be built by hand, on time, and without a
            seam showing. Our method keeps imagination and precision in the same room from the
            first sketch to the last guest&rsquo;s farewell.
          </p>
          <dl className={styles.pillars}>
            <div>
              <dt>Imagination</dt>
              <dd>
                Concepts are drawn, sampled and revisited until the idea feels unmistakably
                yours.
              </dd>
            </div>
            <div>
              <dt>Precision</dt>
              <dd>
                Run sheets, rehearsals and quiet checks keep every moment of the day moving as
                one.
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <div className={styles.stripWrap}>
        <ol
          id="behind-strip"
          className={styles.strip}
          tabIndex={0}
          aria-label="Inside the studio, a scrolling sequence of frames"
        >
          {FRAMES.map((f, i) => (
            <li key={f.title} className={styles.cell} data-shape={f.shape}>
              <figure className={styles.figure}>
                {f.image ? (
                  <div className={styles.media}>
                    <Image
                      src={f.image.src}
                      alt={f.image.alt}
                      width={f.image.width}
                      height={f.image.height}
                      sizes="(max-width: 760px) 72vw, 26vw"
                      quality={80}
                      className={styles.img}
                    />
                  </div>
                ) : (
                  <div className={`${styles.media} ${styles.placeholder}`}>
                    <span className={styles.phTitle}>{f.title}</span>
                    <span className={styles.phNote}>To be supplied by Catapult</span>
                  </div>
                )}
                <figcaption className={styles.caption}>
                  <span className={styles.num} aria-hidden="true">
                    {pad(i)}
                  </span>
                  <span className={styles.capText}>
                    <span className={styles.capTitle}>{f.title}</span>
                    <span className={styles.capNote}>{f.note}</span>
                    <span className={styles.capStatus}>
                      {f.image ? "Concept imagery" : "Placeholder frame"}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.footer}>
        <p className={styles.footnote}>
          Studio photography to come. Each placeholder frame will hold Catapult&rsquo;s own
          images of its founder, team and production work.
        </p>
        <StripControls targetId="behind-strip" />
      </div>
    </section>
  );
}
