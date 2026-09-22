import { pageMetadata } from "@/src/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Services",
  description: "The services we offer, who they're for and how to book.",
  path: "/services",
});

export default function Services() {
  return (
    <section className={styles.container}>
      <h1>Our Services</h1>
      <p>Describe each service with its own &lt;h2&gt;, using the words customers actually search for.</p>
    </section>
  );
}
