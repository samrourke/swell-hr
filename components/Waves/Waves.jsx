"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import { wavePath } from "@/src/lib/wave";
import styles from "./Waves.module.css";

/*
 * Three living lines — moss, tide and clay — taken straight from the
 * cover of the brand doc. They drift continuously and "swell" (grow in
 * amplitude) as the page scrolls. Paused while off screen.
 */
const LINES = [
  { color: "var(--clay)", amp: 10, freq: 2.1, speed: 0.35, offset: 0, y: 0 },
  { color: "var(--moss)", amp: 16, freq: 1.7, speed: 0.5, offset: 2.1, y: 6 },
  { color: "var(--tide)", amp: 12, freq: 2.4, speed: 0.42, offset: 4.2, y: 14 },
];

const W = 1440;
const H = 120;

export default function Waves({ className = "", swellOnScroll = true, intensity = 1 }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const paths = gsap.utils.toArray("path", root.current);
      const state = { swell: 1, time: 0 };

      const draw = (t) =>
        paths.forEach((path, i) => {
          const l = LINES[i];
          path.setAttribute(
            "d",
            wavePath({
              width: W,
              height: H,
              amp: l.amp * intensity * state.swell,
              freq: l.freq,
              phase: t * l.speed + l.offset,
            }),
          );
          path.setAttribute("transform", `translate(0 ${l.y - 7})`);
        });

      draw(0);

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tick = (time) => draw(time);
        let running = false;

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            if (isActive && !running) gsap.ticker.add(tick);
            if (!isActive && running) gsap.ticker.remove(tick);
            running = isActive;
          },
        });

        if (swellOnScroll) {
          gsap.to(state, {
            swell: 2.6,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 70%",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        return () => {
          gsap.ticker.remove(tick);
          st.kill();
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${styles.waves} ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {LINES.map((l) => (
          <path key={l.color} stroke={l.color} />
        ))}
      </svg>
    </div>
  );
}
