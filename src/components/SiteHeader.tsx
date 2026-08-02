import Link from "next/link";
import styles from "./SiteHeader.module.css";

type SiteHeaderProps = {
  homeLink?: string;
};

export default function SiteHeader({ homeLink = "/" }: SiteHeaderProps) {
  return (
    <header className={`${styles.nav} shell`}>
      <Link className={styles.brand} href={homeLink} aria-label="홈으로 이동">
        <span>J</span>
        <span className={styles.brandCopy}>
          JIN
          <br />
          STUDIO
        </span>
      </Link>
      <nav aria-label="주요 메뉴">
        <Link href="/work">Work</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <Link className={styles.availability} href="/contact">
        <span className={styles.availabilityDot} />
        Available for work
      </Link>
    </header>
  );
}
