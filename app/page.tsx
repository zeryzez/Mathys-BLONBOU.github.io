import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";
import OcppDiagram from "@/components/OcppDiagram";
import { profile, type Entry } from "@/data/profile";
import { featuredProjects, otherProjects } from "@/data/projects";
import styles from "./page.module.css";

const quoteHref = `mailto:${profile.email}?subject=${encodeURIComponent("Demande de devis")}`;

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className={styles.timeline}>
      {items.map((e) => (
        <li key={`${e.title}-${e.org}`} className={styles.step}>
          <span className={`mono ${styles.when}`}>{e.period}</span>
          <div className={styles.stepBody}>
            <h4 className={styles.stepTitle}>
              {e.title}
              {e.kind && <span className={styles.kind}>{e.kind}</span>}
            </h4>
            <p className={styles.org}>{e.org}</p>
            {e.details && <p className={styles.details}>{e.details}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Le nom, mot par mot et lettre par lettre : les lettres montent à l'arrivée et réagissent au survol. */
function AnimatedName({ name }: { name: string }) {
  let i = 0;
  return (
    <>
      {name.split(" ").map((word) => (
        <span key={word} className={styles.word} aria-hidden="true">
          {[...word].map((ch) => (
            <span key={i} className={styles.letter} style={{ "--i": i++ } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const facts = [
    ...profile.stack.map((s) => ({ label: s.label, value: s.items.join(", ") })),
    { label: "Langues", value: profile.languages.map((l) => `${l.name} (${l.level})`).join(", ") },
    { label: "En dehors du code", value: `${profile.interests.join(", ")}.` },
  ];

  return (
    <div className={`container ${styles.page}`}>
      {/* Qui je suis */}
      <section className={styles.hero} aria-labelledby="titre">
        <h1 id="titre" className={styles.name} aria-label={profile.name}>
          <AnimatedName name={profile.name} />
        </h1>
        <p className={styles.role}>{profile.role} · Efrei Paris</p>
        <p className={styles.lead}>
          {profile.intro} <span>{profile.introMore}</span>
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={`${styles.btn} ${styles.primary}`}>
            Me contacter <Arrow />
          </a>
          <a href={profile.links.cv} target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.ghost}`}>
            Mon CV <Arrow dir="out" />
          </a>
        </div>
      </section>

      {/* Ce que je peux faire pour vous */}
      <section id="services" className={styles.section} aria-labelledby="titre-services">
        <header className={styles.head}>
          <h2 id="titre-services" className={styles.h2}>
            Ce que je peux faire pour vous
          </h2>
          <p className={styles.intro}>En parallèle de mes études, je réalise des projets en mon nom pour des clients.</p>
        </header>
        <ul className={styles.services}>
          {profile.services.map((s) => (
            <li key={s.title} className={styles.service}>
              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.serviceText}>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className={styles.quote}>
          Un projet en tête ?{" "}
          <a href={quoteHref} className={styles.quoteLink}>
            Demander un devis <Arrow className={styles.nudge} />
          </a>
        </p>
      </section>

      {/* Réalisations */}
      <section id="realisations" className={styles.section} aria-labelledby="titre-realisations">
        <header className={styles.head}>
          <h2 id="titre-realisations" className={styles.h2}>
            Réalisations
          </h2>
        </header>
        <div className={styles.works}>
          {featuredProjects.map((p) => (
            <details key={p.slug} className={styles.work}>
              <summary className={styles.workRow}>
                <span className={styles.workMeta}>{[p.context, p.year].filter(Boolean).join(" · ")}</span>
                <span className={styles.workTitle}>{p.title}</span>
                <span className={styles.plus} aria-hidden="true" />
                <span className={styles.workDesc}>{p.summary}</span>
              </summary>
              <div className={styles.workOpen}>
                <OcppDiagram caption />
                <div>
                  <ul className={styles.highlights}>
                    {p.highlights?.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a href={`/projets/${p.slug}/`} className={styles.workMore}>
                    Lire l&apos;étude de cas <Arrow className={styles.nudge} />
                  </a>
                </div>
              </div>
            </details>
          ))}
          {otherProjects.map((p) => (
            <div key={p.slug} className={styles.work}>
              <div className={`${styles.workRow} ${styles.workStatic}`}>
                <span className={styles.workMeta}>{p.category}</span>
                <span className={styles.workTitle}>{p.title}</span>
                <span className={styles.workTech}>{p.tech.join(" · ")}</span>
                <span className={styles.workDesc}>{p.summary}</span>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.github}>
          D&apos;autres projets perso, en Rust, Node et TypeScript, sont sur{" "}
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="link">
            mon GitHub <Arrow dir="out" />
          </a>
        </p>
      </section>

      {/* Parcours */}
      <section id="parcours" className={styles.section} aria-labelledby="titre-parcours">
        <header className={styles.head}>
          <h2 id="titre-parcours" className={`${styles.h2}`}>
            Parcours
          </h2>
        </header>
        <div className={styles.parcours}>
          <div>
            <h3 className={styles.h3}>Expérience</h3>
            <Timeline items={profile.experience} />
          </div>
          <div>
            <h3 className={styles.h3}>Formation</h3>
            <Timeline items={profile.education} />
          </div>
        </div>
      </section>

      {/* À propos */}
      <section id="a-propos" className={styles.section} aria-labelledby="titre-apropos">
        <header className={styles.head}>
          <h2 id="titre-apropos" className={`${styles.h2}`}>
            À propos
          </h2>
          <p className={`${styles.about}`}>{profile.about}</p>
        </header>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={`${styles.fact}`}>
              <dt className={styles.label}>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contact */}
      <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="titre-contact">
        <h2 id="titre-contact" className={`${styles.h2}`}>
          Écrivez-moi
        </h2>
        <p className={`${styles.intro}`}>
          Une alternance, un stage, un projet pour votre activité ou juste une question : parlons-en.
        </p>
        <div>
          <CopyEmail email={profile.email} />
        </div>
        <ul className={`${styles.links}`}>
          <li>
            <a href={profile.links.cv} target="_blank" rel="noreferrer" className="link">
              CV (PDF) <Arrow dir="out" />
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link">
              LinkedIn <Arrow dir="out" />
            </a>
          </li>
          <li>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="link">
              GitHub <Arrow dir="out" />
            </a>
          </li>
          <li>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="link">
              LeetCode <Arrow dir="out" />
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
