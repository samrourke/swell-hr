"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/src/lib/gsap";
import ContactForm from "@/components/ContactForm/ContactForm";
import { site } from "@/src/config/site";
import styles from "./Contact.module.css";

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The sheet's corners soften from square to round as it arrives.
        gsap.fromTo(
          root.current,
          { borderRadius: "0rem" },
          {
            borderRadius: "2rem",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 40%", scrub: true },
          },
        );

        gsap.from(root.current.querySelector("[data-form]"), {
          y: 80,
          rotate: 2,
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className={styles.contact}>
      <div className={styles.copy}>
        <p className="eyebrow" data-fade>
          Get in touch
        </p>
        <h2 data-split>Let&apos;s have a chat.</h2>
        {/* Draft copy — not in the client doc yet. */}
        <p className={styles.lead} data-fade>
          Whether you need a full HR audit or just someone to talk a tricky situation
          through, the first conversation is the easy bit. Tell me a little about your
          team and I&apos;ll get back to you.
        </p>
        <a href={`mailto:${site.email}`} className={styles.email} data-fade>
          {site.email}
        </a>
      </div>

      <div className={styles.formCard} data-form>
        <ContactForm />
      </div>
    </section>
  );
}
