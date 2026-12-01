import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectVideo from "@/components/ProjectVideo";
import { getProject, projects } from "@/data/projects";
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

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={`container ${styles.page}`}>
      <Link href="/#projets" className={`mono ${styles.back}`}>
        ← Tous les projets
      </Link>

      <header className={styles.head}>
        <p className="mono">
          {project.year} · {project.category} · {project.context}
        </p>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.lead}>{project.summary}</p>
      </header>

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
          {project.description.map((para) => (
            <p key={para}>{para}</p>
          ))}
          {project.highlights && (
            <ul className={styles.highlights}>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </div>

        <dl className={styles.facts}>
          <div>
            <dt className="mono">Statut</dt>
            <dd>
              <i className={project.status === "Terminé" ? styles.done : styles.wip} aria-hidden="true" />
              {project.status}
            </dd>
          </div>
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
                    Voir le site ↗
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    Code source ↗
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <nav className={styles.pager} aria-label="Autres projets">
        <Link href={`/projets/${prev.slug}/`}>
          <span className="mono">← Précédent</span>
          <span>{prev.title}</span>
        </Link>
        <Link href={`/projets/${next.slug}/`} className={styles.nextLink}>
          <span className="mono">Suivant →</span>
          <span>{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
