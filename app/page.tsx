import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";
import AvatarGuide from "@/components/AvatarGuide";
import JourneyGlobe from "@/components/JourneyGlobe";
import ProjectDisclosure from "@/components/ProjectDisclosure";
import { journey, profile } from "@/data/profile";
import { featuredProjects, otherProjects } from "@/data/projects";
import styles from "./page.module.css";

const quoteHref = `mailto:${profile.email}?subject=${encodeURIComponent("Demande de devis")}`;

/** Le nom, lettre par lettre, pour l'unique animation d'arrivée de la page. */
function AnimatedName({ name }: { name: string }) {
  let i = 0;
  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className={styles.nameLetters}>
        {name.split(" ").map((word) => (
          <span key={word} className={styles.word}>
            {[...word].map((ch) => (
              <span key={i} className={styles.letter} style={{ "--i": i++ } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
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
        <div className={styles.heroText}>
        <h1 id="titre" className={styles.name}>
          <AnimatedName name={profile.name} />
        </h1>
        <p className={styles.role}>{profile.role} · Efrei Paris</p>
        <p className={styles.lead}>
          {profile.intro} <span>{profile.introMore}</span>
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.primary}>
            Me contacter
          </a>
          <a href={profile.links.cv} target="_blank" rel="noreferrer" className={styles.secondary}>
            Mon CV <Arrow dir="out" />
          </a>
        </div>
        </div>
        <div className={styles.heroGuide}>
          <AvatarGuide lines={profile.greeting} />
        </div>
      </section>

      {/* Ce que je peux faire pour vous */}
      <section id="services" className={styles.section} aria-labelledby="titre-services">
        <header className={styles.head}>
          <h2 id="titre-services" className={`${styles.h2} reveal`}>
            Ce que je peux faire pour vous
          </h2>
          <p className={`${styles.intro} reveal`}>
            En parallèle de mes études, je réalise des projets en mon nom pour des clients.
          </p>
        </header>
        <ul className={styles.services}>
          {profile.services.map((s) => (
            <li key={s.title} className={`${styles.service} reveal`}>
              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.serviceText}>{s.description}</p>
              <p className={styles.proof}>
                <span className={styles.label}>Déjà fait</span> {s.proof}
              </p>
            </li>
          ))}
        </ul>
        <p className={`${styles.quote} reveal`}>
          Un projet en tête ?{" "}
          <a href={quoteHref} className={styles.quoteLink}>
            Demander un devis <Arrow className={styles.nudge} />
          </a>
        </p>
      </section>

      {/* Réalisations */}
      <section id="realisations" className={styles.section} aria-labelledby="titre-realisations">
        <header className={styles.head}>
          <h2 id="titre-realisations" className={`${styles.h2} reveal`}>
            Réalisations
          </h2>
        </header>

        <div className="reveal">
          {featuredProjects.map((p) => (
            <ProjectDisclosure key={p.slug} project={p} />
          ))}
        </div>

        <ul className={styles.works}>
          {otherProjects.map((p) => (
            <li key={p.slug} className={`${styles.work} reveal`}>
              <span className={`${styles.label} ${styles.category}`}>{p.category}</span>
              <div>
                <h3 className={styles.workTitle}>{p.title}</h3>
                <p className={styles.org}>{p.summary}</p>
                {p.description[0] && <p className={styles.details}>{p.description[0]}</p>}
              </div>
              {p.tech.length > 0 && <span className={`mono ${styles.workTech}`}>{p.tech.join(" · ")}</span>}
            </li>
          ))}
        </ul>
        <p className={`${styles.github} reveal`}>
          D&apos;autres projets perso, en Rust, Node et TypeScript, sont sur{" "}
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="link">
            mon GitHub <Arrow dir="out" />
          </a>
        </p>
      </section>

      {/* Parcours */}
      <section id="parcours" className={styles.section} aria-labelledby="titre-parcours">
        <header className={styles.head}>
          <h2 id="titre-parcours" className={`${styles.h2} reveal`}>
            Parcours
          </h2>
          <p className={`${styles.intro} reveal`}>De Palaiseau à la Guadeloupe, en passant par Nancy : chaque étape, là où elle s&apos;est passée.</p>
        </header>
        <JourneyGlobe entries={journey} />
      </section>

      {/* À propos */}
      <section id="a-propos" className={styles.section} aria-labelledby="titre-apropos">
        <header className={styles.head}>
          <h2 id="titre-apropos" className={`${styles.h2} reveal`}>
            À propos
          </h2>
          <p className={`${styles.about} reveal`}>{profile.about}</p>
        </header>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={`${styles.fact} reveal`}>
              <dt className={styles.label}>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contact */}
      <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="titre-contact">
        <h2 id="titre-contact" className={`${styles.h2} reveal`}>
          Écrivez-moi
        </h2>
        <p className={`${styles.intro} reveal`}>
          Une alternance, un stage, un projet pour votre activité ou juste une question : parlons-en.
        </p>
        <div className="reveal">
          <CopyEmail email={profile.email} />
        </div>
        <ul className={`${styles.links} reveal`}>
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
