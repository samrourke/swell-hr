"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./About.module.css";

/*
 * Who you'll work with — Laurie. A dark sheet slides up over the page,
 * with an "ID card" that tilts toward the cursor and floats as you scroll,
 * then the four things that matter, each rising into place.
 */
const VALUES = [
  { title: "Accountability" },
  { title: "Being proud of my work", note: "and of the companies I work for" },
  { title: "Humour & emotional intelligence", note: "brought to work, every day" },
  { title: "Inclusivity & purpose", note: "invested in positive change" },
];

const CARD_ROWS = [
  ["Based in", "London"],
  ["Qualified", "CIPD · Accredited mediator · MHFA"],
  ["Works with", "Charities, purpose-led orgs & SMEs"],
  ["Known for", "Common sense over pedantry"],
];

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(MOTION_OK, () => {
        const card = q("[data-idcard]")[0];

        // Card drops in, then floats against the scroll.
        gsap.from(card, {
          y: 120,
          rotate: 12,
          autoAlpha: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });

        gsap.to(q("[data-float]"), {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });

        gsap.from(q("[data-note]"), {
          drawSVG: "0%",
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: card, start: "top 60%" },
        });

        // Tilt toward the pointer (desktop only).
        if (window.matchMedia("(hover: hover)").matches) {
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3" });
          const area = q("[data-tilt-area]")[0];

          const move = (e) => {
            const r = area.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            ry(x * 14);
            rx(-y * 14);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };

          area.addEventListener("pointermove", move);
          area.addEventListener("pointerleave", leave);

          return () => {
            area.removeEventListener("pointermove", move);
            area.removeEventListener("pointerleave", leave);
          };
        }
        return undefined;
      });

      mm.add(MOTION_OK, () => {
        q("[data-value]").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 88%" } })
            .from(row.querySelector("[data-value-line]"), { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, ease: "power3.inOut" })
            .from(row.querySelectorAll("[data-value-text]"), { yPercent: 110, stagger: 0.08, duration: 1.1, ease: "expo.out" }, 0.15);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className={styles.about}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-fade>
            Who you&apos;ll work with
          </p>
          <h2 data-split>
            Hi, I&apos;m Laurie<span className={styles.dot}>.</span>
          </h2>

          <div className={styles.bio}>
            <p className={styles.bioLead} data-fade>
              I&apos;ve spent over 20 years helping charities, purpose-led organisations
              and SMEs build practical, compliant and people-centred HR.
            </p>
            <p data-fade>
              I&apos;m a true generalist, with a wealth of knowledge and skills — and a
              range of war stories that have taught me more than any book or trainer
              ever has.
            </p>
            <p data-fade>
              I specialise in working with small charities and resource-constrained
              teams, designing simple, scalable HR that strengthens performance,
              improves staff wellbeing and keeps you legally compliant.
            </p>
            <p data-fade>
              I believe empowering managers to lead confidently, and with emotional
              intelligence, is the key to a high-performing culture — and I love
              building positive, constructive relationships with people at every level.
            </p>
          </div>
        </div>

        <div className={styles.cardArea} data-tilt-area>
          <div className={styles.float} data-float>
            <figure className={styles.idcard} data-idcard>
              <div className={styles.photo}>
                {/* Replace with a natural photo of Laurie — real, not stock. */}
                <div className={styles.photoPlaceholder}>
                  <span>Photo of Laurie</span>
                  <small>natural light · candid · not stock</small>
                </div>
                <svg className={styles.note} viewBox="0 0 80 70" aria-hidden="true">
                  <path data-note d="M8 6c26 0 48 14 56 50" />
                  <path data-note d="M54 46l10 12 6-14" />
                </svg>
                <span className={styles.hand} aria-hidden="true">
                  20 yrs of HR
                  <br />+ a few war stories
                </span>
              </div>

              <figcaption className={styles.details}>
                <div className={styles.nameRow}>
                  <span className={styles.label}>Name</span>
                  <span className={styles.name}>Laurie</span>
                  <span className={styles.role}>Founder</span>
                </div>
                <dl>
                  {CARD_ROWS.map(([k, v]) => (
                    <div key={k} className={styles.row}>
                      <dt className={styles.label}>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className={styles.values}>
        <p className={`eyebrow ${styles.eyebrow}`} data-fade>
          Things that are important to me
        </p>
        <ul>
          {VALUES.map((v, i) => (
            <li key={v.title} className={styles.value} data-value>
              <span className={styles.valueLine} data-value-line aria-hidden="true" />
              <span className={styles.valueNum}>
                <span className={styles.mask}>
                  <span data-value-text>0{i + 1}</span>
                </span>
              </span>
              <span className={styles.valueTitle}>
                <span className={styles.mask}>
                  <span data-value-text>{v.title}</span>
                </span>
              </span>
              {v.note && (
                <span className={styles.valueNote}>
                  <span className={styles.mask}>
                    <span data-value-text>{v.note}</span>
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
