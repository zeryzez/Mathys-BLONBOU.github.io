import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/profile";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          {profile.name}
        </Link>
        <nav aria-label="Navigation principale" className={styles.nav}>
          <Link href="/#parcours">Parcours</Link>
          <Link href="/#projets">Projets</Link>
                    <Link href="/#contact">Contact</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
