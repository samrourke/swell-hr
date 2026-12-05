"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Statement.module.css";

/*
 * A big, plain-spoken statement that fills in word by word as you scroll.
 * Sits on an oat "sheet" that slides up over the pinned hero.
 */
export default function Statement() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (ctx) => {
        let cancelled = false;

        document.fonts.ready.then(() => {
          if (cancelled) return;
          ctx.add(() => {
          const split = SplitText.create(root.current.querySelector("[data-statement]"), {
            type: "words",
            wordsClass: styles.word,
          });

          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: root.current.querySelector("[data-statement]"),
                start: "top 80%",
                end: "bottom 45%",
                scrub: true,
              },
            },
          );
          });
        });

        gsap.from(root.current.querySelectorAll("[data-pill]"), {
          scale: 0,
          rotate: -25,
          ease: "back.out(2)",
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });

        return () => {
          cancelled = true;
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.statement} aria-label="How we think about HR">
      <p className="eyebrow">A different kind of HR</p>

      <p className={styles.text} data-statement>
        HR isn&apos;t one size fits all.{" "}
        <span className={styles.pill} data-pill aria-hidden="true">
          <svg viewBox="0 0 40 16">
            <path d="M3 10c5-7 9-7 14 0s9 7 14 0 6-5 7-3" />
          </svg>
        </span>{" "}
        What&apos;s right for another business may not work for you, so we start by
        listening{" "}
        <span className={`${styles.pill} ${styles.pillClay}`} data-pill aria-hidden="true">
          <svg viewBox="0 0 40 16">
            <path d="M6 8a3 3 0 1 0 0 .1M20 8a3 3 0 1 0 0 .1M34 8a3 3 0 1 0 0 .1" />
          </svg>
        </span>{" "}
        — then shape support around what your team actually needs.
      </p>
    </section>
  );
}
