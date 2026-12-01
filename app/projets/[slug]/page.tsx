import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import ProjectVideo from "@/components/ProjectVideo";
import OcppDiagram from "@/components/OcppDiagram";
import { getProject, projectPages as projects } from "@/data/projects";
import styles from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, ...(project.image && { images: [project.image] }) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Pager linéaire : pas de « précédent » sur le premier projet, pas de « suivant » sur le dernier.
  const index = projects.indexOf(project);
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <article className={`container ${styles.page}`}>
      <Link href="/#realisations" className={styles.back}>
        <Arrow dir="left" /> Toutes les réalisations
      </Link>

      <header className={styles.head}>
        <h1 className={styles.title}>{project.title}</h1>
        <p className="mono">
          {[project.year, project.category, project.context].filter(Boolean).join(" · ")}
        </p>
        <p className={styles.lead}>{project.summary}</p>
      </header>

      {project.diagram === "ocpp" && (
        <div className={styles.diagram}>
          <OcppDiagram />
        </div>
      )}

      {(project.video || project.image) && (
        <figure className={styles.media}>
          {project.video ? (
            <ProjectVideo src={project.video} poster={project.image ?? ""} label={`Démonstration de ${project.title}`} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.image} alt={`Capture de ${project.title}`} />
          )}
        </figure>
      )}

      <div className={styles.body}>
        <div className={styles.text}>
          {project.sections
            ? project.sections.map((section) => (
                <section key={section.title} className={styles.part}>
                  <h2 className={styles.partTitle}>{section.title}</h2>
                  {section.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </section>
              ))
            : project.description.map((para) => <p key={para}>{para}</p>)}
          {project.highlights && (
            <ul className={styles.highlights}>
              {project.highlights.map((h) => (
                <li key={h}>
                  <Arrow className={styles.bullet} />
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>

        <dl className={styles.facts}>
          {project.status && (
            <div>
              <dt className="mono">Statut</dt>
              <dd>
                <i className={project.status === "Terminé" ? styles.done : styles.wip} aria-hidden="true" />
                {project.status}
              </dd>
            </div>
          )}
          <div>
            <dt className="mono">Technologies</dt>
            <dd>{project.tech.join(", ")}</dd>
          </div>
          {(project.github || project.demo) && (
            <div>
              <dt className="mono">Liens</dt>
              <dd className={styles.links}>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Voir le site <Arrow dir="out" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    Code source <Arrow dir="out" />
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {(prev || next) && (
        <nav className={styles.pager} aria-label="Autres projets">
          {prev ? (
            <Link href={`/projets/${prev.slug}/`}>
              <span className={styles.pagerLabel}><Arrow dir="left" /> Précédent</span>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/projets/${next.slug}/`} className={styles.nextLink}>
              <span className={styles.pagerLabel}>Suivant <Arrow /></span>
              <span>{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
