"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Cursor.module.css";

/*
 * A soft moss dot that trails the pointer and swells over anything
 * clickable. Pointer devices only; the native cursor stays in place.
 */
export default function Cursor() {
  const dot = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
      const el = dot.current;
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
      let shown = false;

      const move = (e) => {
        if (!shown) {
          gsap.set(el, { x: e.clientX, y: e.clientY });
          gsap.to(el, { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        xTo(e.clientX);
        yTo(e.clientY);
      };

      const over = (e) => {
        const hot = e.target.closest("a, button, [data-cursor], input, textarea");
        gsap.to(el, {
          scale: hot ? 3.2 : 1,
          backgroundColor: hot ? "rgba(111,151,145,0.25)" : "rgba(111,125,95,0.9)",
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const leave = () => {
        gsap.to(el, { autoAlpha: 0, duration: 0.3 });
        shown = false;
      };

      window.addEventListener("pointermove", move);
      document.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", leave);

      return () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
  });

  return <div ref={dot} className={styles.cursor} aria-hidden="true" />;
}
