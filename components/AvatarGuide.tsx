"use client";

import { useEffect, useState } from "react";
import Arrow from "./Arrow";
import Avatar3D from "./Avatar3D";
import styles from "./AvatarGuide.module.css";

// L'avatar se présente dans une bulle, une phrase à la fois.
// Le texte s'écrit lettre par lettre ; un clic sur « Suivant » (ou sur l'avatar) passe à la suite.
export default function AvatarGuide({ lines }: { lines: string[] }) {
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  const [hop, setHop] = useState(0);
  const line = lines[step];
  const last = step === lines.length - 1;
  const typing = shown < line.length;

  useEffect(() => {
    setShown(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-static")) {
      setShown(line.length);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= line.length) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [line]);

  function next() {
    // Premier clic pendant l'écriture : affiche la phrase d'un coup.
    if (typing) return setShown(line.length);
    setStep((s) => (s + 1) % lines.length);
    setHop((h) => h + 1);
  }

  return (
    <div className={styles.guide}>
      <div className={styles.bubble}>
        <p className={styles.text} aria-live="polite">
          <span className="sr-only">{line}</span>
          <span aria-hidden="true">
            {line.slice(0, shown)}
            <span className={styles.ghost}>{line.slice(shown)}</span>
          </span>
        </p>
        <div className={styles.foot}>
          <span className={`mono ${styles.count}`}>
            {step + 1} / {lines.length}
          </span>
          {last && !typing ? (
            <span className={styles.actions}>
              <button type="button" className={styles.ghostBtn} onClick={() => setStep(0)}>
                Recommencer
              </button>
              <a href="#contact" className={styles.next}>
                M&apos;écrire <Arrow />
              </a>
            </span>
          ) : (
            <button type="button" className={styles.next} onClick={next}>
              Suivant <Arrow />
            </button>
          )}
        </div>
      </div>
      <button type="button" className={styles.avatarBtn} onClick={next} aria-label="Faire parler l'avatar">
        <span className={styles.avatar}>
          <Avatar3D fallback="/avatar/mathys.webp" width={360} height={799} hop={hop} />
        </span>
        <span className={styles.shadow} aria-hidden="true" />
      </button>
    </div>
  );
}
