import Image from "next/image";

import { site } from "@/src/config/site";
import styles from "./page.module.css";

import heroImg from "@/public/World.png";

/*
 * The home page uses the default title/description from layout.js.
 * Keep exactly one <h1> per page, and make it say what the business
 * does — it's one of the strongest on-page SEO signals.
 */
export default function Home() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>{site.name}</h1>
      <p className={styles.description}>{site.description}</p>

      <div className={styles.imageWrapper}>
        <Image
          src={heroImg}
          alt="Describe the image for search engines and screen readers"
          sizes="(max-width: 768px) 80vw, 400px"
          placeholder="blur"
          priority
        />
      </div>
    </section>
  );
}
