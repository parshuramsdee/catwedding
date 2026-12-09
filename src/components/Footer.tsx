import ArrowUpRight from "./ArrowUpRight";
import styles from "./Footer.module.css";

const INSTAGRAM_URL = "https://www.instagram.com/catapulttweddings/";

const LINKS = [
  { label: "Our Story", href: "#story" },
  { label: "The Wedding Walk", href: "#walk" },
  { label: "Our Weddings", href: "#weddings" },
  { label: "Destinations", href: "#destinations" },
  { label: "Our Expertise", href: "#expertise" },
  { label: "The Journal", href: "#journal" },
  { label: "Private Consultation", href: "#consultation" },
];

/**
 * Site footer on olive noir. The wordmark is typeset (no logo file exists).
 * Contact details and office locations are not yet verified, so they are shown
 * as plainly-marked placeholders. The only verified channel is Instagram.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <p className={styles.wordmark}>
          Catapult<span className="visually-hidden"> Weddings</span>
        </p>
        <p className={styles.line}>
          Every step. <em>A story.</em>
        </p>
      </div>

      <div className={styles.columns}>
        <nav className={styles.col} aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={styles.label}>
            Explore
          </h2>
          <ul className={styles.nav}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.label}>Follow</h2>
          <a
            className={styles.social}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Catapult Weddings on Instagram"
          >
            <span className={styles.socialName}>Instagram</span>
            <span className={styles.handle}>
              @catapulttweddings
              <ArrowUpRight />
            </span>
          </a>
        </div>

        <div className={styles.col}>
          <h2 className={styles.label}>Contact</h2>
          <p className={styles.pending}>Contact details to be confirmed</p>
        </div>

        <div className={styles.col}>
          <h2 className={styles.label}>Offices</h2>
          <p className={styles.pending}>Office locations to be confirmed</p>
        </div>
      </div>

      <div className={styles.base}>
        <p className={styles.copyright}>© 2026 Catapult Weddings. All rights reserved.</p>
        <p className={styles.privacy}>
          Privacy policy <span className={styles.soon}>(coming soon)</span>
        </p>
        <a className={styles.top} href="#top">
          Back to top
          <svg viewBox="0 0 12 14" fill="none" aria-hidden="true" className={styles.topArrow}>
            <path d="M6 13V1.5M1.5 6 6 1.5 10.5 6" stroke="currentColor" strokeWidth="1" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
