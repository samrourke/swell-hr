"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import { wavePath } from "@/src/lib/wave";
import AnchorLink from "@/components/AnchorLink/AnchorLink";
import styles from "./Services.module.css";

/*
 * What we help with — four clear paths, no service maze.
 * Desktop: the section pins and the cards travel sideways as you scroll,
 * with a wave progress line underneath. Mobile: a simple stack.
 */
const SERVICES = [
  {
    who: "For small & growing teams",
    title: "Getting the basics right",
    lead: "An HR audit and action plan — ideal for small or rapidly growing businesses.",
    includes: [
      "A review of your current people policies and processes",
      "Employee contracts and handbooks that are simple, accessible and fit for purpose",
      "Don’t have any yet? Then this is made for you.",
    ],
    tone: "moss",
  },
  {
    who: "For busy moments",
    title: "An extra set of hands",
    lead: "Support and guidance on the people projects that need more time than you have.",
    includes: [
      "Employee relations and case management",
      "Recruitment campaigns",
      "Organisational restructures",
      "Interim contracts when a little boost is needed",
    ],
    tone: "tide",
  },
  {
    who: "For leadership teams",
    title: "Strategic leadership",
    lead: "Making sure your people and policies support your business goals.",
    includes: [
      "An HR strategy that makes organisational goals easier to reach",
      "Training confident managers",
      "…and everything in between",
    ],
    tone: "clay",
  },
  {
    who: "For healthier teams",
    title: "Workplace relationships & communication",
    lead: "Encouraging a respectful, fulfilling and productive environment.",
    includes: [
      "Mediation sessions",
      "Employee engagement surveys & action plans",
      "Wellbeing programmes",
      "Diversity & inclusion reviews",
      "Anything else that supports a positive, high-performing culture",
    ],
    tone: "moss",
  },
];

const PROGRESS_PATH = wavePath({ width: 1000, height: 30, amp: 7, freq: 6, points: 160 });

export default function Services() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(`${MOTION_OK} and (min-width: 1025px)`, () => {
        const track = q("[data-track]")[0];
        const distance = () => track.scrollWidth - window.innerWidth;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
          q("[data-progress]"),
          { drawSVG: "0%" },
          { drawSVG: "100%", ease: "none" },
          0,
        );

        // Cards gently tilt as they travel, settling flat in the centre.
        q("[data-service]").forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 3, y: 40 },
            {
              rotate: -2,
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });

      mm.add(`${MOTION_OK} and (max-width: 1024px)`, () => {
        q("[data-service]").forEach((card) => {
          gsap.from(card, {
            y: 60,
            autoAlpha: 0,
            rotate: 2,
            scrollTrigger: { trigger: card, start: "top 85%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="help" className={styles.services}>
      <div className={styles.pin} data-pin>
        <div className={styles.track} data-track>
          <header className={styles.intro}>
            <p className="eyebrow">What we help with</p>
            <h2 data-split>Four clear ways we can help.</h2>
            <p className={styles.introText}>
              No maze of service names. Pick the one that sounds most like where
              you are — and if you&apos;re not sure, that&apos;s what a chat is for.
            </p>
            <p className={styles.hint} aria-hidden="true">
              Keep scrolling <span>→</span>
            </p>
          </header>

          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className={styles.card}
              data-service
              style={{ "--tone": `var(--${s.tone})` }}
            >
              <div className={styles.cardHead}>
                <span className={styles.who}>{s.who}</span>
                <span className={styles.index}>0{i + 1}</span>
              </div>

              <h3>{s.title}</h3>
              <p className={styles.lead}>{s.lead}</p>

              <div className={styles.includes}>
                <p className={styles.includesLabel}>What this includes</p>
                <ul>
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <AnchorLink
                to="contact"
                className={styles.cardLink}>
                Let&apos;s talk about this <span aria-hidden="true">→</span>
              </AnchorLink>
            </article>
          ))}
        </div>

        <div className={styles.progress} aria-hidden="true">
          <svg viewBox="0 0 1000 30" preserveAspectRatio="none">
            <path className={styles.progressBg} d={PROGRESS_PATH} />
            <path className={styles.progressLine} d={PROGRESS_PATH} data-progress />
          </svg>
        </div>
      </div>
    </section>
  );
}
