"use client";

import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import styles from "./Testimonials.module.css";

/*
 * Kind words. One voice at a time: a short pull quote, then the full
 * story beside it. Prev / next swap them with a line-by-line text change.
 */
// Testimonial text is kept word-for-word from the client copy doc.
const QUOTES = [
  {
    pull: "One of the best professional decisions I ever made as CEO.",
    name: "Stef Lambersy",
    role: "Head of CSD Tax Services, Euronext Securities",
    body: [
      "The way in which Laurie helped me build a people strategy can be summed up by quoting Daft Punk: “better, harder, faster, stronger”. Laurie was referred to me in 2018 when, as the CEO of a growing and profitable financial technology business with 30 employees, I was nevertheless failing to address the company’s high employee turnover rate.",
      "I was immediately impressed by her vision to create a people-centric HR strategy, the execution of which made people feel more valued while at the same time holding everyone accountable. It resulted in the lowest turnover rate ever for a number of years. Almost a decade on I still regard my decision to hire her as one of the best professional decisions I ever made as CEO.",
      "Our working relationship ended in 2025 when we successfully sold our business to a large financial group. Most employees stayed on after the acquisition. And although it can be hard to put a metric on Laurie’s contributions over the years, there is no doubt in my mind that the current reputation of my old team as one of hands-on problem solvers who know how to productively contribute and collaborate in a cross-border environment is in no small part shaped by Laurie’s vision and no-nonsense implementation.",
    ],
  },
  {
    pull: "Tailored, realistic and delivered with warmth and excellent judgement.",
    name: "Sarahjane Tierney",
    role: "Operations and Team Manager, You Make It",
    body: [
      "Laurie has been an exceptional support to You Make It. She has helped us with our contracts, policies and recruitment, and has guided us on staff management and building a positive team culture, always giving clear, practical advice that suits a small team with limited resources.",
      "Unlike a generic consultancy, Laurie takes the time to understand how a small charity actually works. Her guidance is tailored, realistic and delivered with warmth and excellent judgement. Her advice and consultations has given us real confidence in decisions that could otherwise have felt daunting.",
      "I would happily recommend her to any small charity or start-up looking for bespoke HR services and expertise.",
    ],
  },
  {
    pull: "Practical, proportionate and easy to understand.",
    name: "Dino Portelli",
    role: "Founder, The Workplace Forge",
    body: [
      "I have worked with Swell HR for some time now and have consistently valued the support they bring to both my consultancy work and the businesses I support through The Workplace Forge.",
      "As a workplace consultant, HR considerations often sit at the heart of wider workplace change. That can include making sure policies and procedures are fit for purpose, supporting organisations through TUPE or restructuring, or putting in place simple and practical HR frameworks that give businesses the confidence to deliver a robust people service.",
      "What I particularly value about Swell is their strong operational understanding. HR advice needs to work in the real world, and they are very good at balancing the needs of the business with the experience of its people.",
      "They have a great ability to take what can sometimes feel like a complicated issue and work through clear scenarios, options and solutions that are practical, proportionate and easy to understand. That makes them a really valuable partner when navigating sensitive or complex people matters.",
      "It has always been a pleasure working with Laurie. She is knowledgeable, approachable, commercially aware and genuinely understands how HR connects into the wider workplace.",
      "I would have no hesitation in recommending Swell HR to organisations looking for practical, trusted and people-focused HR support.",
    ],
  },
];

export default function Testimonials() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  // Direction of the last change (1 / -1). 0 means "nothing to animate in",
  // e.g. on first render or with reduced motion.
  const dirRef = useRef(0);

  const { contextSafe } = useGSAP({ scope: root });

  const go = (dir) => contextSafe(() => animateOut(dir))();

  // Step 1: the current quote leaves, then React swaps in the next one.
  function animateOut(dir) {
    if (busy.current) return;
    const nextIndex = (index + dir + QUOTES.length) % QUOTES.length;
    const reduce = !window.matchMedia(MOTION_OK).matches;

    if (reduce) {
      setIndex(nextIndex);
      return;
    }

    busy.current = true;
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-pull]"), {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
    });

    gsap
      .timeline({
        onComplete: () => {
          split.revert();
          dirRef.current = dir;
          setIndex(nextIndex);
        },
      })
      .to(split.lines, {
        yPercent: -140 * dir, // clears the padded mask
        stagger: 0.05,
        duration: 0.5,
        ease: "power3.in",
      })
      .to(
        q("[data-body], [data-cite]"),
        { y: -14, autoAlpha: 0, duration: 0.4, ease: "power2.in" },
        0,
      );
  }

  // Step 2: runs after React has rendered the new quote (layout effect, so
  // before paint) and brings it in.
  useGSAP(
    () => {
      const dir = dirRef.current;
      if (!dir) return;
      dirRef.current = 0;

      const q = gsap.utils.selector(root);
      q("[data-body]")[0].scrollTop = 0; // long stories start at the top

      const split = SplitText.create(q("[data-pull]"), {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
      });

      gsap
        .timeline({
          onComplete: () => {
            split.revert();
            busy.current = false;
          },
        })
        .from(split.lines, {
          yPercent: 140 * dir,
          stagger: 0.07,
          duration: 0.9,
          ease: "expo.out",
        })
        // fromTo, not from: the step above left these at autoAlpha 0, and a
        // .from() would animate from 0 back to that same 0.
        .fromTo(
          q("[data-body], [data-cite]"),
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.7 },
          0.1,
        );
    },
    { dependencies: [index], scope: root },
  );

  const quote = QUOTES[index];

  return (
    <section
      ref={root}
      className={styles.testimonials}
      aria-labelledby="kind-words"
    >
      <header className={styles.header}>
        <p className="eyebrow" data-fade>
          What people say
        </p>
        <h2 id="kind-words" data-split>
          Kind words
        </h2>
      </header>

      <div className={styles.stage} aria-live="polite">
        <div className={styles.left}>
          {/* Every pull quote is stacked in one grid cell, with only the
              current one visible, so the column is always as tall as the
              longest quote and the layout doesn't jump between reviews. */}
          <div className={styles.pullStack}>
            {QUOTES.map((q) => (
              <p key={q.name} className={styles.pullGhost} aria-hidden="true">
                {q.pull}
              </p>
            ))}
            <blockquote className={styles.pull} data-pull key={`p${index}`}>
              {quote.pull}
            </blockquote>
          </div>
          <p className={styles.cite} data-cite>
            <strong>{quote.name}</strong>
            <span>{quote.role}</span>
          </p>
        </div>

        <div className={styles.body} data-body data-lenis-prevent>
          {quote.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.ctrl}
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          data-magnetic
        >
          ←
        </button>
        <span className={styles.count}>
          {index + 1} <span>/</span> {QUOTES.length}
        </span>
        <button
          type="button"
          className={styles.ctrl}
          onClick={() => go(1)}
          aria-label="Next testimonial"
          data-magnetic
        >
          →
        </button>
      </div>
    </section>
  );
}
