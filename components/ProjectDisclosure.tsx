"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Project } from "@/data/projects";
import Arrow from "./Arrow";
import OcppDiagram from "./OcppDiagram";
import styles from "./ProjectDisclosure.module.css";

// Un projet replié par défaut : titre et résumé. Un clic déplie le schéma et les points clés.
export default function ProjectDisclosure({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className={styles.project} data-open={open || undefined}>
      <button type="button" className={styles.head} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        <span className={styles.titles}>
          <span className={styles.title}>{p.title}</span>
          <span className="mono">{[p.context, p.year].filter(Boolean).join(" · ")}</span>
          <span className={styles.summary}>{p.summary}</span>
        </span>
        <span className={styles.toggle} aria-hidden="true">
          <span className={styles.toggleLabel}>{open ? "Replier" : "Voir comment ça marche"}</span>
          <span className={styles.plus} />
        </span>
      </button>

      <div id={panelId} className={styles.panel} role="region" aria-label={`Détails : ${p.title}`} inert={!open}>
        <div className={styles.panelInner}>
          <div className={styles.body}>
            {p.diagram === "ocpp" && (
              <div className={styles.art}>
                <OcppDiagram caption />
              </div>
            )}
            <div className={styles.side}>
              {p.highlights && (
                <ul className={styles.highlights}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <p className={`mono ${styles.tech}`}>{p.tech.join(" · ")}</p>
              <Link href={`/projets/${p.slug}/`} className={styles.more}>
                Lire l&apos;étude de cas <Arrow className={styles.nudge} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
