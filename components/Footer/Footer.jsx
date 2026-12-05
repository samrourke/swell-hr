"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import { site, socialLinks } from "@/src/config/site";
import Waves from "@/components/Waves/Waves";
import AnchorLink from "@/components/AnchorLink/AnchorLink";
import styles from "./Footer.module.css";

export default function Footer() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Footer content rises from underneath the page as it arrives,
        // and the giant wordmark swells up letter by letter.
        gsap.from(root.current.querySelector("[data-footer-inner]"), {
          yPercent: -35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        });

        gsap.from(root.current.querySelectorAll("[data-flet]"), {
          yPercent: 100,
          stagger: 0.06,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 55%" },
        });
      });
    },
    { scope: root },
  );

  const year = new Date().getFullYear();

  return (
    <footer ref={root} className={styles.footer}>
      <div className={styles.inner} data-footer-inner>
        <div className={styles.top}>
          <div className={styles.cta}>
            <p className={styles.ctaTitle}>Got a people question?</p>
            <AnchorLink
              to="contact"
              className="button light"
              data-magnetic>
              Let&apos;s talk <span className="arrow">→</span>
            </AnchorLink>
          </div>

          <nav aria-label="Footer navigation" className={styles.col}>
            <p className={styles.label}>Explore</p>
            <ul className={styles.links}>
              {site.nav.map((link) => (
                <li key={link.id}>
                  <AnchorLink to={link.id}>{link.name}</AnchorLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <p className={styles.label}>Say hello</p>
            <ul className={styles.links}>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>{site.address.locality}</li>
            </ul>
          </div>
        </div>

        <div className={styles.waves}>
          <Waves intensity={0.8} swellOnScroll={false} />
        </div>

        <p className={styles.mega} aria-hidden="true">
          {"Swell".split("").map((l, i) => (
            <span key={i} className={styles.mask}>
              <span data-flet>{l}</span>
            </span>
          ))}
        </p>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name} &amp; Mediation
          </p>
          <p>Straightforward HR support, without the stress.</p>
        </div>
      </div>
    </footer>
  );
}
