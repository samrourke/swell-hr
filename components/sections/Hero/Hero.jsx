"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import AnchorLink from "@/components/AnchorLink/AnchorLink";
import styles from "./Hero.module.css";

const WORD = "Swell".split("");

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (ctx) => {
        const q = gsap.utils.selector(root);
        let cancelled = false;

        // Hidden before first paint (useGSAP runs as a layout effect), then
        // revealed by the intro once the fonts are in.
        gsap.set(q("[data-inner], [data-cue]"), { autoAlpha: 0 });

        // Built inside the matchMedia context so it's reverted on cleanup
        // (and never doubled up by React strict mode).
        document.fonts.ready.then(() => {
          if (cancelled) return;
          ctx.add(() => {
            // Intro: letters swell up, the photo drops in, actions follow.
            gsap
              .timeline({ delay: 0.1 })
              .set(q("[data-inner], [data-cue]"), { autoAlpha: 1 })
              .from(q("[data-letter]"), {
                yPercent: 115,
                rotate: 6,
                duration: 1.5,
                ease: "expo.out",
                stagger: 0.07,
              })
              .from(
                q("[data-media]"),
                {
                  y: 80,
                  rotate: 10,
                  autoAlpha: 0,
                  duration: 1.6,
                  ease: "expo.out",
                },
                0.45,
              )
              .from(
                q("[data-intro]"),
                { y: 24, autoAlpha: 0, stagger: 0.08, duration: 1 },
                1,
              );
          });
        });

        // Scroll: the hero settles back as the next sheet slides over it.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              pin: true,
              pinSpacing: false,
            },
          })
          .to(
            q("[data-settle]"),
            { scale: 0.92, yPercent: -6, autoAlpha: 0.35, ease: "none" },
            0,
          )
          .to(q("[data-word]"), { letterSpacing: "0.04em", ease: "none" }, 0)
          .to(q("[data-media]"), { yPercent: -12, rotate: 0, ease: "none" }, 0);

        return () => {
          cancelled = true;
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className={styles.hero}>
      <div className={styles.inner} data-settle>
        <div className={styles.contents} data-inner>
          <div className={styles.wordWrap}>
            <p className={styles.word} data-word aria-label="Swell">
              {WORD.map((l, i) => (
                <span key={i} className={styles.letterMask} aria-hidden="true">
                  <span className={styles.letter} data-letter>
                    {l}
                  </span>
                </span>
              ))}
            </p>
            <figure className={styles.media} data-media>
              {/*
                Placeholder for a photo or logo. To use a real image:
                  import heroImg from "@/public/hero.jpg";
                  <Image src={heroImg} alt="…" fill sizes="(max-width: 900px) 60vw, 24vw"
                    className={styles.mediaImg} placeholder="blur" priority />
                For a wide logo, change --media-ratio in the CSS (e.g. 16 / 9).
              */}
              <div className={styles.mediaFrame}>
                <div className={styles.placeholder}>
                  <span>Photo or logo</span>
                </div>
              </div>
            </figure>
          </div>

          <div className={styles.bottom}>
            {/* The page's one <h1> — keep it saying what Swell does. */}
            <h1 className={styles.headline} data-split>
              Common-sense HR shaped around{" "}
              <span className={styles.highlight}>you.</span>
            </h1>

            <div className={styles.aside}>
              <div className={styles.actions} data-intro>
                <AnchorLink to="contact" className="button" data-magnetic>
                  Let&apos;s talk <span className="arrow">→</span>
                </AnchorLink>
                <AnchorLink to="help" className="button ghost">
                  What we help with
                </AnchorLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollCue} data-cue aria-hidden="true">
        <span>Scroll</span>
        <svg viewBox="0 0 12 40">
          <path d="M6 1c-4 6 4 10 0 16s4 10 0 16M2 34l4 5 4-5" />
        </svg>
      </div>
    </section>
  );
}
