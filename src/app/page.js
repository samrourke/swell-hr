import Hero from "@/components/sections/Hero/Hero";
import Statement from "@/components/sections/Statement/Statement";
import Approach from "@/components/sections/Approach/Approach";
import Services from "@/components/sections/Services/Services";
import About from "@/components/sections/About/About";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import Contact from "@/components/sections/Contact/Contact";
import Marquee from "@/components/Marquee/Marquee";
import WaveDivider from "@/components/WaveDivider/WaveDivider";

import styles from "./page.module.css";

/*
 * One scrolling page, five plain-language destinations:
 * Home → Our approach → What we help with → Who you'll work with → Get in touch
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Approach />
      <div className={styles.dividerBand}>
        <WaveDivider />
      </div>
      <Services />
      <About />
      <Testimonials />
      <Marquee />
      <Contact />
    </>
  );
}
