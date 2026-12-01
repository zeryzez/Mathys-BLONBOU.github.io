"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/profile";
import styles from "./Header.module.css";

const sections = [
  { id: "services", label: "Services" },
  { id: "realisations", label: "Réalisations" },
  { id: "parcours", label: "Parcours" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(onHome ? null : "realisations");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Section en cours de lecture : celle qui occupe la bande du tiers supérieur de l'écran.
  useEffect(() => {
    if (!onHome) {
      setActive("realisations");
      return;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    const onTop = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive(null);
    };
    onTop();
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onHome]);

  // Place la pastille sous le lien actif ; elle glisse d'un lien à l'autre.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!nav || !link) return setPill(null);
    setPill({ x: link.offsetLeft, w: link.offsetWidth });
  }, [active]);

  return (
    <header className={styles.header} data-scrolled={scrolled || !onHome}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          {profile.name}
        </Link>
        <nav ref={navRef} aria-label="Navigation principale" className={styles.nav}>
          {pill && <span className={styles.pill} style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
          {sections.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              data-id={s.id}
              aria-current={active === s.id ? "location" : undefined}
              className={styles.link}
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" className={`${styles.cv} ${styles.mobileOnly}`}>
          Contact
        </Link>
        <a href={profile.links.cv} className={styles.cv} target="_blank" rel="noreferrer">
          CV
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
