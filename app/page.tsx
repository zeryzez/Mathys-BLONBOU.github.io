import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { profile, type Entry } from "@/data/profile";
import { featuredProjects, otherProjects } from "@/data/projects";
import OcppDiagram from "@/components/OcppDiagram";
import styles from "./page.module.css";

function EntryGroup({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.groupTitle}>{title}</h3>
      <ul>
        {items.map((e) => (
          <li key={`${e.title}-${e.org}`} className={styles.entry}>
            <span className={`mono ${styles.period}`}>{e.period}</span>
            <div className={styles.entryBody}>
              <p className={styles.entryTitle}>{e.title}</p>
              <p className={styles.org}>{e.org}</p>
              {e.details && <p className={styles.details}>{e.details}</p>}
            </div>
            {e.kind ? <span className={styles.kind}>{e.kind}</span> : <span />}
          </li>
        ))}
      </ul>
    </div>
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
      {/* Présentation */}
      <section className={styles.hero} aria-labelledby="titre">
        <p className="mono">{profile.role}</p>
        <h1 id="titre" className={styles.title}>
          Salut, moi c&apos;est <span>{profile.firstName}</span>.
        </h1>
        <p className={styles.lead}>
          {profile.intro} <span>{profile.introMore}</span>
        </p>
      </section>

      {/* Projets */}
      <section id="projets" className={styles.section} aria-labelledby="titre-projets">
        <div className="section-head mono">
          <h2 id="titre-projets" className={styles.sectionTitle}>
            Projets
          </h2>
        </div>

        {featuredProjects.map((p) => (
          <article key={p.slug} className={styles.featured} aria-labelledby={`projet-${p.slug}`}>
            <div className={styles.featuredHead}>
              <p className="mono">
                {[p.context, p.year].filter(Boolean).join(" · ")}
              </p>
              <h3 id={`projet-${p.slug}`} className={styles.featuredTitle}>
                <Link href={`/projets/${p.slug}/`}>{p.title}</Link>
              </h3>
              <p className={styles.featuredLead}>{p.summary}</p>
            </div>
            {p.diagram === "ocpp" && <OcppDiagram caption={false} />}
            <div className={styles.featuredFoot}>
              <p className={styles.featuredTech}>{p.tech.join(" · ")}</p>
              <Link href={`/projets/${p.slug}/`} className={styles.caseLink}>
                Lire l&apos;étude de cas <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Autres travaux</h3>
          <ul>
            {otherProjects.map((p) => (
              <li key={p.slug} className={styles.entry}>
                <span className={`mono ${styles.period}`}>{p.category}</span>
                <div className={styles.entryBody}>
                  <p className={styles.entryTitle}>{p.title}</p>
                  <p className={styles.org}>{p.summary}</p>
                  {p.description[0] && <p className={styles.details}>{p.description[0]}</p>}
                </div>
                <span className={styles.entryTech}>{p.tech.join(", ")}</span>
              </li>
            ))}
          </ul>
          <p className={styles.moreOnGithub}>
            D&apos;autres projets perso, en Rust, Node et TypeScript, sont sur{" "}
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              mon GitHub ↗
            </a>
          </p>
        </div>
      </section>

      {/* Parcours */}
      <section id="parcours" className={styles.section} aria-labelledby="titre-parcours">
        <div className="section-head mono">
          <h2 id="titre-parcours" className={styles.sectionTitle}>
            Parcours
          </h2>
          <span>Du plus récent au plus ancien</span>
        </div>
        <EntryGroup title="Expérience" items={profile.experience} />
        <EntryGroup title="Formation" items={profile.education} />
      </section>

      {/* À propos */}
      <section id="a-propos" className={styles.section} aria-labelledby="titre-apropos">
        <div className="section-head mono">
          <h2 id="titre-apropos" className={styles.sectionTitle}>
            À propos
          </h2>
          <span>Stack · Langues · Loisirs</span>
        </div>
        <p className={styles.aboutText}>{profile.about}</p>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.section} aria-labelledby="titre-contact">
        <div className="section-head mono">
          <h2 id="titre-contact" className={styles.sectionTitle}>
            Contact
          </h2>
          <span>E-mail · LinkedIn</span>
        </div>
        <div className={styles.contact}>
          <p className={styles.contactLead}>Une alternance, un stage, un projet ou juste une question ? Écris-moi.</p>
          <CopyEmail email={profile.email} />
          <ul className={styles.links}>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.links.leetcode} target="_blank" rel="noreferrer">
                LeetCode ↗
              </a>
            </li>
            <li>
              <a href={profile.links.cv} target="_blank" rel="noreferrer">
                CV (PDF) ↗
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
