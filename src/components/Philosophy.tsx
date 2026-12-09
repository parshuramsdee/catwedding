import Image from "next/image";
import ArrowUpRight from "./ArrowUpRight";
import Reveal from "./Reveal";
import styles from "./Philosophy.module.css";

/**
 * Brand philosophy (V2): human connection and craftsmanship.
 * Copy is proposed brand copy, pending client approval.
 * Imagery is generated campaign imagery, not a documented Catapult wedding.
 */
export default function Philosophy() {
  return (
    <section id="story" className={styles.section} aria-labelledby="story-title">
      <Reveal as="h2" className={styles.headline}>
        <span id="story-title" className={styles.lineWrap}>
          <span className={styles.line}>No two love stories are alike.</span>
        </span>
        <span className={styles.lineWrap}>
          <em className={styles.line}>Neither should their weddings be.</em>
        </span>
      </Reveal>

      <div className={styles.left}>
        <Reveal className={styles.copy}>
          <p className="eyebrow">The Catapult philosophy</p>
          <h3 className={styles.subhead}>
            <span>Extraordinary begins</span> <span>with understanding.</span>
          </h3>
          <p className={styles.body}>
            Every extraordinary celebration begins with understanding the people behind it. At
            Catapult Weddings, imagination meets craftsmanship and meticulous planning to create
            celebrations that feel unmistakably yours.
          </p>
          {/* Points to the journey for now; becomes the Our Story page once that page is built. */}
          <a className="text-link" href="#journey">
            Discover Our Story
            <ArrowUpRight />
          </a>
        </Reveal>

        <Reveal as="figure" className={styles.craft} threshold={0.15}>
          <div className={styles.frame}>
            <Image
              src="/media/philosophy-v2-craft.jpg"
              alt="A florist's hands set a blush garden rose into an installation of roses, peonies and eucalyptus."
              width={1792}
              height={2400}
              sizes="(max-width: 760px) 70vw, 24vw"
              quality={80}
              className={styles.img}
            />
          </div>
        </Reveal>
      </div>

      <Reveal as="figure" className={styles.couple} threshold={0.12}>
        <div className={styles.frame}>
          <Image
            src="/media/philosophy-v2-couple.jpg"
            alt="A bride in a rose lehenga and a groom in an ivory sherwani laugh together, holding hands, in a floral palace courtyard."
            width={1856}
            height={2304}
            sizes="(max-width: 760px) 100vw, 46vw"
            quality={80}
            className={styles.img}
          />
        </div>
        <figcaption className={styles.caption}>Concept imagery</figcaption>
      </Reveal>
    </section>
  );
}
