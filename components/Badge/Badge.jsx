"use client";

import { useId, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Badge.module.css";

/*
 * Circular badge with text running round its edge. Spins slowly on its
 * own and speeds up with scroll velocity, so it reacts to the reader.
 */
export default function Badge({
  text = "Swell HR & Mediation • Straightforward HR • ",
  className = "",
}) {
  const root = useRef(null);
  const id = useId().replace(/:/g, "");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const ring = root.current.querySelector("[data-ring]");
        const spin = gsap.to(ring, {
          rotation: 360,
          duration: 22,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });

        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 8);
            gsap.to(spin, { timeScale: boost * self.direction, duration: 0.2, overwrite: true });
            gsap.to(spin, { timeScale: self.direction, duration: 1.2, delay: 0.2, ease: "power2.out" });
          },
        });

        return () => st.kill();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${styles.badge} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id={`c${id}`} d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <g data-ring>
          <text className={styles.text}>
            <textPath href={`#c${id}`} textLength="488" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>
        <path
          className={styles.mark}
          d="M62 104c8-9 15-9 23 0s15 9 23 0 15-9 23 0 12 7 16 2"
        />
        <path
          className={`${styles.mark} ${styles.markTide}`}
          d="M62 118c8-9 15-9 23 0s15 9 23 0 15-9 23 0 12 7 16 2"
        />
      </svg>
    </div>
  );
}
