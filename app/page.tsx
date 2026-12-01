import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { profile, type Entry } from "@/data/profile";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

function EntryList({ items }: { items: Entry[] }) {
  return (
    <ul className={styles.entries}>
      {items.map((e) => (
        <li key={`${e.title}-${e.org}`} className={styles.entry}>
          <span className={`mono ${styles.period}`}>{e.period}</span>
          <div className={styles.entryBody}>
            <p className={styles.entryTitle}>
              {e.title}
              {e.kind && <span className={styles.kind}>{e.kind}</span>}
            </p>
            <p className={styles.org}>{e.org}</p>
            {e.details && <p className={styles.details}>{e.details}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className={`container ${styles.page}`}>
      {/* Présentation */}
      <section className={styles.hero} aria-labelledby="titre">
        <div className={styles.heroText}>
          <p className="mono">
            {profile.role} · {profile.city}
          </p>
          <h1 id="titre" className={styles.title}>
            Salut, moi c&apos;est <span>{profile.firstName}</span>.
          </h1>
          <p className={styles.lead}>
            {profile.intro} <span>{profile.introMore}</span>
          </p>
          <div className={`mono ${styles.meta}`}>
            <span>
              <i className={styles.dot} aria-hidden="true" />
              {profile.status}
            </span>
            <span>{profile.languages.map((l) => (l.level === "natif" ? l.code : `${l.code} ${l.level}`)).join(" · ")}</span>
          </div>
        </div>
        <figure className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mathys.webp" alt={`Portrait de ${profile.name}`} width={574} height={584} />
        </figure>
      </section>

      {/* Parcours */}
      <section id="parcours" className={styles.section} aria-labelledby="titre-parcours">
        <div className="section-head mono">
          <h2 id="titre-parcours" className={styles.sectionTitle}>
            Parcours
          </h2>
          <span>Expérience · Formation</span>
        </div>
        <div className={styles.career}>
          <div>
            <h3 className={styles.colTitle}>Expérience</h3>
            <EntryList items={profile.experience} />
          </div>
          <div>
            <h3 className={styles.colTitle}>Formation</h3>
            <EntryList items={profile.education} />
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className={styles.section} aria-labelledby="titre-projets">
        <div className="section-head mono">
          <h2 id="titre-projets" className={styles.sectionTitle}>
            Projets
          </h2>
          <span>{String(projects.length).padStart(2, "0")}</span>
        </div>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projets/${p.slug}/`} className={styles.row}>
                <span className="mono">{p.year}</span>
                <span className={styles.rowText}>
                  <span className={styles.rowTitle}>{p.title}</span>
                  <span className={styles.rowSub}>
                    {p.summary.replace(/\.$/, "")} · {p.tech.slice(0, 3).join(", ")}
                  </span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className={styles.thumb} src={p.image} alt="" loading="lazy" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* À propos */}
      <section id="a-propos" className={styles.section} aria-labelledby="titre-apropos">
        <div className="section-head mono">
          <h2 id="titre-apropos" className={styles.sectionTitle}>
            À propos
          </h2>
          <span>{profile.city}, FR</span>
        </div>
        <div className={styles.about}>
          <p className={styles.aboutText}>{profile.about}</p>
          <div className={styles.aboutCols}>
            <div>
              <h3>Stack</h3>
              <dl className={styles.stack}>
                {profile.stack.map((s) => (
                  <div key={s.label}>
                    <dt className="mono">{s.label}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>En dehors du code</h3>
              <p className={styles.muted}>{profile.interests.join(", ")}.</p>
            </div>
          </div>
        </div>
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
