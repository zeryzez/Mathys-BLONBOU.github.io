"use client";

import { useEffect, useRef } from "react";
import styles from "./Backdrop.module.css";

// Fond du site : une grille de points très discrète, éclairée par un halo qui suit le pointeur.
// Sur écran tactile (ou mouvement réduit), le halo reste posé en haut de page.
export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = matchMedia("(pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;

    // Écran tactile : pas de pointeur à suivre, le halo glisse doucement au fil du défilement.
    if (!fine) {
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const t = window.scrollY / 700;
          el.style.setProperty("--mx", `${(50 + 32 * Math.sin(t)).toFixed(1)}vw`);
          el.style.setProperty("--my", `${(28 + 10 * Math.cos(t * 0.7)).toFixed(1)}vh`);
        });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
      };
    }

    let frame = 0;
    let x = window.innerWidth * 0.3;
    let y = window.innerHeight * 0.25;
    // Le halo rattrape le pointeur en douceur plutôt que de le coller.
    let cx = x;
    let cy = y;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const tick = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      el.style.setProperty("--mx", `${cx.toFixed(1)}px`);
      el.style.setProperty("--my", `${cy.toFixed(1)}px`);
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };

    el.dataset.live = "true";
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.backdrop} aria-hidden="true">
      <div className={styles.grain} />
    </div>
  );
}
