import Arrow from "./Arrow";
import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className="container">
      <div className={styles.inner}>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="https://github.com/zeryzez/Mathys-BLONBOU.github.io" target="_blank" rel="noreferrer">
          Code source du site <Arrow dir="out" />
        </a>
      </div>
    </footer>
  );
}
