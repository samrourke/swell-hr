"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./About.module.css";

/*
 * Who you'll work with — Laurie. A dark sheet slides up over the page,
 * with an "ID card" that tilts toward the cursor and floats as you scroll.
 */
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
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Tilt toward the pointer (desktop only).
        if (window.matchMedia("(hover: hover)").matches) {
          const rx = gsap.quickTo(card, "rotationX", {
            duration: 0.8,
            ease: "power3",
          });
          const ry = gsap.quickTo(card, "rotationY", {
            duration: 0.8,
            ease: "power3",
          });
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
              I&apos;ve spent over 20 years helping charities, purpose-led
              organisations and SMEs build practical, compliant and
              people-centred HR.
            </p>
            <p data-fade>
              I&apos;m a true generalist, with a wealth of knowledge and skills
              and a range of war stories that have taught me more than any book
              or trainer ever has.
            </p>
            <p data-fade>
              I specialise in working with small charities and
              resource-constrained teams, designing simple, scalable HR that
              strengthens performance, improves staff wellbeing and keeps you
              legally compliant.
            </p>
            <p data-fade>
              I believe that empowering managers to lead confidently and with
              emotional intelligence is the key to a high performing culture and
              I enjoy building positive, constructive relationships with key
              stakeholders of all levels and backgrounds.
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
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>

    </section>
  );
}
