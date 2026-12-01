"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function apply(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Stockage indisponible (navigation privée) : le thème vaut pour cette visite seulement.
    }
  }

  function toggle() {
    apply(theme === "dark" ? "light" : "dark");
  }

  const label = theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre";

  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className={styles.icon} data-theme={theme}>
        <mask id="lune">
          <rect width="24" height="24" fill="#fff" />
          <circle className={styles.bite} cx="24" cy="4" r="8" fill="#000" />
        </mask>
        <circle className={styles.core} cx="12" cy="12" r="5" fill="currentColor" mask="url(#lune)" />
        <g className={styles.rays} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
