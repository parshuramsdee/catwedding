import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import JourneyIntro from "@/components/JourneyIntro";
import WeddingWalk from "@/components/WeddingWalk";
import styles from "./page.module.css";

/* Sections still to be built, in the brief's stage order. Their anchors exist now
   so navigation never dead-ends; each is replaced as its stage is approved. */
const UPCOMING = [
  { id: "weddings", stage: 4, title: "Celebrations Beyond the Ordinary" },
  { id: "destinations", stage: 4, title: "Love Knows No Borders" },
  { id: "expertise", stage: 5, title: "The Art Behind the Extraordinary" },
  { id: "journal", stage: 5, title: "The Journal" },
  { id: "consultation", stage: 5, title: "Your Story Awaits" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <span id="top" />
        <Hero />
        <Philosophy />
        <JourneyIntro />
        <WeddingWalk />
        <span id="after-walk" />
        <section className={styles.upcoming} aria-labelledby="upcoming-title">
          <h2 id="upcoming-title" className={styles.heading}>
            The rest of the story is being written.
          </h2>
          <ol className={styles.list}>
            {UPCOMING.map((s) => (
              <li key={s.id} id={s.id}>
                <span className={styles.stage}>Stage {s.stage}</span>
                <span className={styles.title}>{s.title}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
