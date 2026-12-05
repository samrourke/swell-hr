"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Marquee.module.css";

/*
 * A slow, endless ribbon of plain-spoken phrases. Scrolling speeds it up
 * and flips its direction to match, so it feels connected to the reader.
 */
const PHRASES = [
  "Common sense over pedantry",
  "Straightforward HR",
  "Workplace mediation",
  "Charities & small businesses",
  "People-centred policies",
  "Confident managers",
];

function Row() {
  return (
    <div className={styles.row} data-row>
      {PHRASES.map((p) => (
        <span key={p} className={styles.item}>
          {p}
          <svg viewBox="0 0 40 16" aria-hidden="true">
            <path d="M3 10c5-7 9-7 14 0s9 7 14 0 6-5 7-3" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rows = root.current.querySelectorAll("[data-row]");
        const loop = gsap.to(rows, { xPercent: -100, duration: 40, ease: "none", repeat: -1 });

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
            gsap.to(loop, { timeScale: self.direction * (1 + Math.abs(v)), duration: 0.3, overwrite: true });
          },
        });

        gsap.fromTo(
          root.current.querySelector("[data-band]"),
          { rotate: -3.5 },
          {
            rotate: -0.5,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        return () => st.kill();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.wrap} aria-hidden="true">
      <div className={styles.band} data-band>
        <Row />
        <Row />
      </div>
    </div>
  );
}
