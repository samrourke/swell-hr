import Link from "next/link";

import { site, socialLinks } from "@/src/config/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <p className={styles.brand}>{site.name}</p>

        <nav aria-label="Footer navigation">
          <ul className={styles.links}>
            {site.nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {socialLinks.length > 0 && (
          <ul className={styles.links}>
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.bottom}>
        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
