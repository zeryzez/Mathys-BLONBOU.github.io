import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className="container">
      <div className={styles.inner}>
        <span className="mono">© {new Date().getFullYear()} {profile.name}</span>
        <a className="mono" href="https://github.com/zeryzez/Mathys-BLONBOU.github.io" target="_blank" rel="noreferrer">
          Code source du site ↗
        </a>
      </div>
    </footer>
  );
}
