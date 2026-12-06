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
            const split = SplitText.create(
              root.current.querySelector("[data-statement]"),
              {
                type: "words",
                wordsClass: styles.word,
              },
            );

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
                  end: "bottom 55%",
                  scrub: true,
                },
              },
            );
          });
        });

        gsap.to(root.current.querySelectorAll(`.${styles.highlight}`), {
          "--fill": 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current.querySelector(`.${styles.highlight}`),
            start: "top 75%",
            end: "top 50%",
            scrub: true,
          },
        });

        return () => {
          cancelled = true;
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={styles.statement}
      aria-label="How we think about HR"
    >
      <p className="eyebrow">A different kind of HR</p>

      <p className={styles.text} data-statement>
        HR isn&apos;t one size fits all. What&apos;s right for another business
        may not work for you, so we start by listening and then shape support
        around what your team <span className={styles.highlight}>actually</span>
        needs.
      </p>
    </section>
  );
}
