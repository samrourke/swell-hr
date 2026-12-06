"use client";

import styles from "./Approach.module.css";

/*
 * Our approach — the four pillars from the copy doc (expert advice,
 * bespoke solutions, resolution focused, HR simplified) condensed into
 * two short paragraphs. Deliberately quiet: no section-specific motion,
 * just the site-wide heading and fade reveals.
 */
const CREDENTIALS = [
  "20+ years in senior HR",
  "CIPD qualified",
  "Nationally accredited workplace mediator",
  "Mental Health First Aider",
];

export default function Approach() {
  return (
    <section id="approach" className={styles.approach}>
      <header className={styles.header}>
        <p className="eyebrow" data-fade>
          Our approach
        </p>

        <div className={styles.cardArea} data-fade>
          <div className={styles.float}>
            <figure className={styles.idcard}>
              <div className={styles.photo}>
                {/* Replace with a natural photo of Laurie — real, not stock. */}
                <div className={styles.photoPlaceholder}>
                  <span>Photo placeholder</span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </header>

      <div className={styles.body}>
        <p className={styles.lead} data-fade>
          Over 20 years as a senior HR professional across a variety of sectors
          means you&apos;ll get advice that fits your business and culture, not just
          a generic template.
        </p>

        <p data-fade>
          People are complex, but HR doesn&apos;t have to be. I put common sense
          before pedantry and listen for the real issue beneath a conflict, not
          just the tip of the iceberg. You&apos;re left with clear, simple
          policies that your team feels confident using. This approach always
          saves time, energy and money in the long run.
        </p>

        <ul className={styles.credentials} data-fade>
          {CREDENTIALS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
