import styles from "./OcppDiagram.module.css";

// Schéma de principe du proxy OCPP : bornes ↔ proxy ↔ supervision.
// Volontairement générique (pas de code ni de détail interne à l'entreprise).
// Les barres sous chaque borne illustrent la part de puissance allouée, sans valeur réelle.

const bornes = [
  { name: "Borne A", state: "en charge", share: 0.8 },
  { name: "Borne B", state: "en charge", share: 0.4 },
  { name: "Borne C", state: "libre", share: 0 },
];

export default function OcppDiagram({ caption = true }: { caption?: boolean }) {
  return (
    <figure className={styles.figure}>
      {/* Version large : de gauche à droite */}
      <svg
        className={styles.wide}
        viewBox="0 0 720 270"
        role="img"
        aria-labelledby="ocpp-wide-title ocpp-wide-desc"
      >
        <title id="ocpp-wide-title">Schéma du proxy OCPP</title>
        <desc id="ocpp-wide-desc">
          Trois bornes de recharge échangent des trames OCPP avec le proxy, qui les relaie vers la supervision.
          Le proxy ajuste la puissance de chaque borne : la borne A en reçoit la plus grande part, la borne B une
          part moyenne, la borne C, libre, aucune.
        </desc>

        {bornes.map((b, i) => {
          const y = 14 + i * 86;
          const cy = y + 32;
          const link = `M170 ${cy} C 230 ${cy}, 230 135, 292 135`;
          return (
            <g key={b.name}>
              <path d={link} className={styles.wire} />
              <circle r="3.5" className={styles.frame} style={{ offsetPath: `path('${link}')`, animationDelay: `${i * 0.7}s` }} />
              <rect x="10" y={y} width="160" height="64" rx="4" className={styles.box} />
              <text x="24" y={y + 24} className={styles.label}>
                {b.name}
              </text>
              <text x="156" y={y + 24} textAnchor="end" className={styles.note}>
                {b.state}
              </text>
              <rect x="24" y={y + 38} width="132" height="8" rx="2" className={styles.track} />
              {b.share > 0 && <rect x="24" y={y + 38} width={132 * b.share} height="8" rx="2" className={styles.fill} />}
            </g>
          );
        })}

        <path d="M448 135 L 560 135" className={styles.wire} />
        <circle r="3.5" className={styles.frame} style={{ offsetPath: "path('M448 135 L 560 135')", animationDelay: "0.35s" }} />
        <text x="504" y="124" textAnchor="middle" className={styles.note}>
          trames OCPP
        </text>

        <rect x="292" y="88" width="156" height="94" rx="4" className={styles.proxy} />
        <text x="310" y="118" className={styles.labelStrong}>
          Proxy OCPP
        </text>
        <text x="310" y="140" className={styles.note}>
          en Rust
        </text>
        <text x="310" y="166" className={styles.noteAccent}>
          répartit la puissance
        </text>

        <rect x="560" y="103" width="150" height="64" rx="4" className={styles.box} />
        <text x="576" y="131" className={styles.label}>
          Supervision
        </text>
        <text x="576" y="152" className={styles.note}>
          pilote les bornes
        </text>
      </svg>

      {/* Version étroite : de haut en bas */}
      <svg
        className={styles.narrow}
        viewBox="0 0 340 420"
        role="img"
        aria-labelledby="ocpp-narrow-title ocpp-narrow-desc"
      >
        <title id="ocpp-narrow-title">Schéma du proxy OCPP</title>
        <desc id="ocpp-narrow-desc">
          Trois bornes de recharge échangent des trames OCPP avec le proxy, qui les relaie vers la supervision.
          Le proxy ajuste la puissance de chaque borne.
        </desc>

        {bornes.map((b, i) => {
          const x = 6 + i * 112;
          const cx = x + 52;
          const link = `M${cx} 82 C ${cx} 130, 170 120, 170 168`;
          return (
            <g key={b.name}>
              <path d={link} className={styles.wire} />
              <circle r="3.5" className={styles.frame} style={{ offsetPath: `path('${link}')`, animationDelay: `${i * 0.7}s` }} />
              <rect x={x} y="6" width="104" height="76" rx="4" className={styles.box} />
              <text x={x + 12} y="32" className={styles.label}>
                {b.name}
              </text>
              <text x={x + 12} y="52" className={styles.note}>
                {b.state}
              </text>
              <rect x={x + 12} y="62" width="80" height="8" rx="2" className={styles.track} />
              {b.share > 0 && <rect x={x + 12} y="62" width={80 * b.share} height="8" rx="2" className={styles.fill} />}
            </g>
          );
        })}

        <rect x="70" y="168" width="200" height="94" rx="4" className={styles.proxy} />
        <text x="88" y="198" className={styles.labelStrong}>
          Proxy OCPP
        </text>
        <text x="88" y="220" className={styles.note}>
          en Rust
        </text>
        <text x="88" y="246" className={styles.noteAccent}>
          répartit la puissance
        </text>

        <path d="M170 262 L 170 336" className={styles.wire} />
        <circle r="3.5" className={styles.frame} style={{ offsetPath: "path('M170 262 L 170 336')", animationDelay: "0.35s" }} />
        <text x="182" y="304" className={styles.note}>
          trames OCPP
        </text>

        <rect x="80" y="336" width="180" height="76" rx="4" className={styles.box} />
        <text x="96" y="368" className={styles.label}>
          Supervision
        </text>
        <text x="96" y="390" className={styles.note}>
          pilote les bornes
        </text>
      </svg>

      {caption && <figcaption className="mono">Schéma de principe, simplifié.</figcaption>}
    </figure>
  );
}
