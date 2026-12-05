"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import { site } from "@/src/config/site";
import Waves from "@/components/Waves/Waves";
import AnchorLink from "@/components/AnchorLink/AnchorLink";
import styles from "./MobileNav.module.css";

/*
 * Mobile / tablet navigation. The menu swells up from the button as a
 * soft circle, then the five destinations rise in one after another.
 */
export default function MobileNav() {
  const root = useRef(null);
  const tl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = !window.matchMedia(MOTION_OK).matches;

      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .set(q("[data-menu]"), { visibility: "visible" })
        .fromTo(
          q("[data-menu]"),
          { clipPath: "circle(0% at calc(100% - 3rem) 2.4rem)" },
          { clipPath: "circle(150% at calc(100% - 3rem) 2.4rem)", duration: reduce ? 0.01 : 1.1, ease: "power3.inOut" },
        )
        .from(q("[data-mlink]"), { yPercent: 110, stagger: 0.06, duration: reduce ? 0.01 : 1 }, reduce ? 0 : 0.4)
        .from(q("[data-mfoot]"), { autoAlpha: 0, y: 20, duration: reduce ? 0.01 : 0.8 }, reduce ? 0 : 0.7);
    },
    { scope: root },
  );

  useEffect(() => {
    if (!tl.current) return undefined;

    if (isOpen) {
      tl.current.timeScale(1).play();
      window.__lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      tl.current.timeScale(1.8).reverse();
      window.__lenis?.start();
      document.body.style.overflow = "";
    }

    return undefined;
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <div ref={root} className={styles.mobileNav}>
      <div className={styles.navBar}>
        <AnchorLink to="home" className={styles.brand} onClick={close}>
          Swell
        </AnchorLink>

        <button
          className={`${styles.menuButton} ${isOpen ? styles.open : ""}`}
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
        >
          <span className={styles.menuTitle}>{isOpen ? "Close" : "Menu"}</span>
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className={styles.menu} data-menu inert={!isOpen}>
        <nav className={styles.inner} aria-label="Mobile navigation">
          <ul className={styles.list}>
            {site.nav.map((link, i) => (
              <li key={link.id} className={styles.item}>
                <AnchorLink to={link.id} onClick={close}>
                  <span data-mlink className={styles.linkInner}>
                    <span className={styles.num}>0{i + 1}</span>
                    {link.name}
                  </span>
                </AnchorLink>
              </li>
            ))}
          </ul>

          <div className={styles.foot} data-mfoot>
            <Waves intensity={0.7} swellOnScroll={false} />
            <div className={styles.footRow}>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              <span>{site.address.locality}</span>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
