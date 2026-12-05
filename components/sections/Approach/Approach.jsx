"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Approach.module.css";

/*
 * "Swell HR and Mediation offers…" — the sentence finishes on each card.
 * Cards are CSS-sticky and stack on top of one another; GSAP eases the
 * card underneath back so the pile has depth. Each card has a small line
 * illustration that draws itself in.
 */
const PILLARS = [
  {
    title: "Expert advice",
    tone: "moss",
    body: [
      "Over 20 years as a senior HR professional across a variety of sectors — mostly charities and small businesses.",
    ],
    pills: [
      "20+ years in senior HR",
      "CIPD qualified",
      "Nationally accredited workplace mediator",
      "Mental Health First Aider",
    ],
    art: "chat",
  },
  {
    title: "Bespoke solutions that fit your business and culture",
    tone: "tide",
    body: [
      "HR isn’t one size fits all. What’s right for another business may not work for you, depending on what’s going on inside and around it.",
      "I prefer a measured approach — taking legal requirements and best practice, and fitting them to your specific needs.",
    ],
    art: "fit",
  },
  {
    title: "Resolution focused",
    tone: "clay",
    body: [
      "So many conflicts are just the tip of the iceberg, and the real issue lies beneath. I listen and probe to get to the root of the problem — saving time, energy and money in the long run.",
      "My experience in workplace mediation helps your teams address concerns before they become significant issues.",
    ],
    art: "iceberg",
  },
  {
    title: "The mysteries of HR, simplified",
    tone: "moss",
    body: [
      "People are complex, but HR processes and policies don’t have to be. I prioritise common sense over pedantry and aim to be as straightforward and transparent as possible.",
      "Swell creates clear policies and processes that suit your business — and makes sure your managers feel confident using them.",
    ],
    art: "untangle",
  },
];

function Art({ type }) {
  switch (type) {
    case "chat":
      return (
        <svg viewBox="0 0 160 140">
          <path data-art d="M30 30c0-10 8-16 18-16h70c10 0 18 6 18 16v44c0 10-8 16-18 16H70l-24 22 4-22h-2c-10 0-18-6-18-16z" />
          <circle data-art-dot cx="62" cy="52" r="5" />
          <circle data-art-dot cx="83" cy="52" r="5" />
          <circle data-art-dot cx="104" cy="52" r="5" />
        </svg>
      );
    case "fit":
      return (
        <svg viewBox="0 0 160 140">
          <circle data-art cx="62" cy="70" r="40" />
          <circle data-art cx="98" cy="70" r="40" />
          <path data-art d="M80 37c11 8 18 20 18 33s-7 25-18 33c-11-8-18-20-18-33s7-25 18-33z" className={styles.fill} />
        </svg>
      );
    case "iceberg":
      return (
        <svg viewBox="0 0 160 140">
          <path data-art d="M58 54 74 30l12 14 8-8 14 18" />
          <path data-art d="M8 56c12-6 22-6 34 0s22 6 34 0 22-6 34 0 22 6 34 0 10-4 10-4" />
          <path data-art className={styles.faint} d="M52 62 38 92l18 34 44 8 30-26 2-30-16-16" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 140">
          <path
            data-art
            className={styles.faint}
            d="M14 70c10-30 30 30 40 0s-34-24-10-40 34 46 52 20-20-28 4-28 30 52 10 56-34-30-6-36 38 20 42 28"
          />
          <path data-art d="M14 110c12-8 22-8 34 0s22 8 34 0 22-8 34 0 20 8 30 2" />
        </svg>
      );
  }
}

export default function Approach() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray("[data-card]", root.current);

        cards.forEach((card, i) => {
          // Draw the illustration when the card arrives.
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 70%" },
          });
          tl.from(card.querySelectorAll("[data-art]"), {
            drawSVG: "0%",
            duration: 1.6,
            stagger: 0.25,
            ease: "power2.inOut",
          }).from(
            card.querySelectorAll("[data-art-dot]"),
            { scale: 0, transformOrigin: "50% 50%", stagger: 0.12, ease: "back.out(3)", duration: 0.6 },
            "-=0.6",
          );

          // Pills pop in.
          const pills = card.querySelectorAll("[data-chip]");
          if (pills.length) {
            gsap.from(pills, {
              y: 20,
              autoAlpha: 0,
              rotate: () => gsap.utils.random(-8, 8),
              stagger: 0.08,
              ease: "back.out(2)",
              scrollTrigger: { trigger: card, start: "top 60%" },
            });
          }

          // Ease the card back as the next one covers it.
          const next = cards[i + 1];
          if (!next) return;

          gsap
            .timeline({
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: "top 20%",
                scrub: true,
              },
            })
            .to(card.querySelector("[data-card-inner]"), {
              scale: 0.92 + i * 0.015,
              rotate: i % 2 ? 1.2 : -1.2,
              ease: "none",
            })
            .to(card.querySelector("[data-shade]"), { opacity: 1, ease: "none" }, 0);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="approach" className={styles.approach}>
      <header className={styles.header}>
        <p className="eyebrow" data-fade>
          Our approach
        </p>
        <h2 data-split>
          Swell HR &amp; Mediation offers<span className={styles.ellipsis}>…</span>
        </h2>
      </header>

      <ol className={styles.stack}>
        {PILLARS.map((p, i) => (
          <li
            key={p.title}
            className={styles.card}
            data-card
            style={{ "--i": i, "--tone": `var(--${p.tone})` }}
          >
            <article className={styles.cardInner} data-card-inner>
              <span className={styles.shade} data-shade aria-hidden="true" />
              <div className={styles.cardTop}>
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.ellipsisSmall}>…</span>
              </div>

              <div className={styles.cardGrid}>
                <div className={styles.cardHead}>
                  <h3>{p.title}</h3>
                  <div className={styles.art} aria-hidden="true">
                    <Art type={p.art} />
                  </div>
                </div>

                <div className={styles.cardBody}>
                  {p.body.map((t) => (
                    <p key={t.slice(0, 20)}>{t}</p>
                  ))}

                  {p.pills && (
                    <ul className={styles.chips}>
                      {p.pills.map((pill) => (
                        <li key={pill} data-chip>
                          {pill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
