import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";
import OcppDiagram from "@/components/OcppDiagram";
import { profile, type Entry } from "@/data/profile";
import { featuredProjects, otherProjects } from "@/data/projects";
import styles from "./page.module.css";

const quoteHref = `mailto:${profile.email}?subject=${encodeURIComponent("Demande de devis")}`;

/** Le parcours complet, du plus récent au plus ancien, avec l'année et le type affichés en grand. */
const journey: { entry: Entry; year: string; label: string }[] = [
  { entry: profile.education[0], year: "2026", label: "Formation" },
  { entry: profile.experience[0], year: "2026", label: "Freelance" },
  { entry: profile.experience[1], year: "2025", label: "Alternance" },
  { entry: profile.experience[2], year: "2025", label: "Stage" },
  { entry: profile.education[1], year: "2023", label: "Formation" },
  { entry: profile.experience[3], year: "2022", label: "Job saisonnier" },
  { entry: profile.education[2], year: "2022", label: "Formation" },
];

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
      <section id="parcours" className={`${styles.section} ${styles.journey}`} aria-labelledby="titre-parcours">
        <header className={styles.head}>
          <h2 id="titre-parcours" className={styles.h2}>
            Parcours
          </h2>
        </header>
        <div className={styles.journeyBody}>
          {/* La grande année : elle change en fondu selon l'étape qui passe au milieu de l'écran */}
          <div className={styles.yearStage} aria-hidden="true">
            {journey.map(({ year, label }, i) => (
              <div key={i} className={styles.yearBig}>
                <b>{year}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <ol className={styles.steps}>
            {journey.map(({ entry: e }) => (
              <li key={e.title} className={styles.step}>
                <span className={`mono ${styles.when}`}>{e.period}</span>
                <span className={styles.stepTitle}>{e.title}</span>
                <span className={styles.org}>{e.org}</span>
                {e.details && <p className={styles.details}>{e.details}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* À propos */}
      <section id="a-propos" className={styles.section} aria-labelledby="titre-apropos">
        <h2 id="titre-apropos" className={styles.h2}>
          À propos
        </h2>
        {/* Le texte s'allume mot après mot pendant qu'on le lit en faisant défiler */}
        <p className={styles.about}>
          {profile.about.split(" ").map((w, i, all) => (
            <span key={i} className={styles.aboutWord} style={{ "--k": i / all.length } as React.CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <dt>{f.label}</dt>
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
