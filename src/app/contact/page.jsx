import ContactForm from "@/components/ContactForm/ContactForm";
import { pageMetadata } from "@/src/lib/metadata";
import { site } from "@/src/config/site";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} — send us a message or email ${site.email}.`,
  path: "/contact",
});

export default function Contact() {
  return (
    <section className={styles.container}>
      <h1>Get in Touch</h1>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or fill in the
        form below.
      </p>
      <ContactForm />
    </section>
  );
}
