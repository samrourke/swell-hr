import styles from "./WaveDivider.module.css";

/*
 * Hand-drawn wavy rule used between sections instead of a hard line.
 * The path is drawn on by <ScrollAnimations /> via [data-draw].
 */
export default function WaveDivider({ color = "var(--tide)", className = "" }) {
  return (
    <div className={`${styles.divider} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 40" preserveAspectRatio="none">
        <path
          data-draw
          d="M3 27C28 19 46 13 72 14c30 1 52 15 84 18 33 3 55-11 78-19 27-9 46-11 76-4 31 7 53 21 86 20 30-1 50-15 75-20 22-4 38 0 57 6 14 4 23 7 34 3 6-2 10-5 13-8"
          stroke={color}
        />
      </svg>
    </div>
  );
}
