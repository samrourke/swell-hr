"use client";

import {
  gsap,
  ScrollTrigger,
  SplitText,
  useGSAP,
  MOTION_OK,
} from "@/src/lib/gsap";

/*
 * Site-wide, attribute-driven scroll animations, so sections can opt in
 * from plain markup:
 *
 *   data-split   — heading lines rise out of a mask
 *   data-fade    — element drifts up and fades in
 *   data-draw    — SVG path draws itself on (e.g. wave dividers)
 *
 * Also wires up [data-magnetic] buttons. Rendered once in the layout,
 * after the page, so its triggers are created after any pinned sections.
 */
export default function ScrollAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, (ctx) => {
      let cancelled = false;

      // Wait for fonts so lines split where they'll really break. Work is
      // added to the context so it reverts cleanly on unmount.
      document.fonts.ready.then(() => {
        if (cancelled) return;
        ctx.add(() => {
          gsap.utils.toArray("[data-split]").forEach((el) => {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line", // masks get "split-line-mask"
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  // Clears the mask's extra descender padding (globals.css)
                  yPercent: 140,
                  rotate: 2,
                  duration: 1.3,
                  stagger: 0.1,
                  ease: "expo.out",
                  scrollTrigger: { trigger: el, start: "top 88%" },
                }),
            });
          });

          gsap.utils.toArray("[data-fade]").forEach((el) => {
            gsap.from(el, {
              y: 36,
              autoAlpha: 0,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%" },
            });
          });

          gsap.utils.toArray("[data-draw]").forEach((path) => {
            gsap.fromTo(
              path,
              { drawSVG: "0% 0%" }, // start as a point at the left end, draw rightwards
              {
                drawSVG: "0% 100%",
                ease: "none",
                scrollTrigger: {
                  trigger: path,
                  start: "top 92%",
                  end: "top 45%",
                  scrub: 1,
                },
              },
            );
          });

          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      });

      return () => {
        cancelled = true;
      };
    });

    // Magnetic buttons — they lean gently toward the pointer.
    mm.add(`${MOTION_OK} and (hover: hover)`, () => {
      const cleanups = gsap.utils.toArray("[data-magnetic]").map((el) => {
        const x = gsap.quickTo(el, "x", {
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
        });
        const y = gsap.quickTo(el, "y", {
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
        });

        const move = (e) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.3);
          y((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => {
          x(0);
          y(0);
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => cleanups.forEach((fn) => fn());
    });
  });

  return null;
}
