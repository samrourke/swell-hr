"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import { site } from "@/src/config/site";
import AnchorLink from "@/components/AnchorLink/AnchorLink";
import styles from "./Nav.module.css";

/*
 * Desktop navigation: a brand pill on the left and a soft pill of plain
 * language links on the right. A moss "blob" glides to whichever section
 * you're in, and the whole bar tucks away on scroll down.
 */
const LINKS = site.nav.filter((l) => l.id !== "home" && l.id !== "contact");
const CONTACT = site.nav.find((l) => l.id === "contact");

export default function Nav() {
  const root = useRef(null);
  const [active, setActive] = useState("home");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-nav-item]"), {
        y: -30,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 1,
        delay: 1.1,
        ease: "expo.out",
      });

      // Track which section is in view.
      const triggers = site.nav.map((link) =>
        ScrollTrigger.create({
          trigger: `#${link.id}`,
          start: "top 50%",
          end: "bottom 50%",
          refreshPriority: -1, // measure after the pinned sections above
          onToggle: (self) => self.isActive && setActive(link.id),
        }),
      );

      // Hide on scroll down, show on scroll up.
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const show = gsap
          .from(root.current, { yPercent: -160, paused: true, duration: 0.5, ease: "power3.out" })
          .progress(1);

        ScrollTrigger.create({
          start: "top top-=200",
          end: "max",
          onUpdate: (self) => (self.direction === -1 ? show.play() : show.reverse()),
          onLeaveBack: () => show.play(),
        });
      });

      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root },
  );

  // Glide the indicator to the active link.
  useGSAP(
    () => {
      const blob = root.current.querySelector("[data-blob]");
      const target = root.current.querySelector(`[data-link="${active}"]`);

      if (!target) {
        gsap.to(blob, { autoAlpha: 0, scale: 0.6, duration: 0.4 });
        return;
      }

      gsap.to(blob, {
        x: target.offsetLeft,
        width: target.offsetWidth,
        autoAlpha: 1,
        scale: 1,
        duration: 0.7,
        ease: "elastic.out(1, 0.75)",
      });
    },
    { dependencies: [active], scope: root },
  );

  return (
    <nav ref={root} className={styles.nav} aria-label="Main navigation">
      <AnchorLink to="home" className={styles.brand} data-nav-item>
        <svg viewBox="0 0 40 20" aria-hidden="true" className={styles.mark}>
          <path d="M2 8c5-6 9-6 13 0s9 6 13 0 7-5 10-2" />
          <path d="M2 15c5-6 9-6 13 0s9 6 13 0 7-5 10-2" />
        </svg>
        Swell
      </AnchorLink>

      <div className={styles.right}>
        <ul className={styles.pill} data-nav-item>
          <span className={styles.blob} data-blob aria-hidden="true" />
          {LINKS.map((link) => (
            <li key={link.id}>
              <AnchorLink
                to={link.id}
                data-link={link.id}
                className={active === link.id ? styles.current : ""}
                aria-current={active === link.id ? "location" : undefined}
              >
                {link.name}
              </AnchorLink>
            </li>
          ))}
        </ul>

        <AnchorLink to={CONTACT.id} className="button" data-nav-item data-magnetic>
          Let&apos;s talk
        </AnchorLink>
      </div>
    </nav>
  );
}
