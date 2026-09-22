import { pageMetadata } from "@/src/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "About",
  description: "Who we are, how we work and why clients choose us.",
  path: "/about",
});

export default function About() {
  return (
    <section className={styles.container}>
      <h1>About Us</h1>
      <p>Tell the story here — who&apos;s behind the business and what makes it different.</p>
    </section>
  );
}
