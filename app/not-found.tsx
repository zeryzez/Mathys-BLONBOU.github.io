import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "clamp(64px, 12vw, 160px)", display: "flex", flexDirection: "column", gap: 20 }}>
      <p className="mono">Erreur 404</p>
      <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 1, letterSpacing: "-0.04em", fontWeight: 500 }}>
        Cette page n&apos;existe pas.
      </h1>
      <Link href="/" style={{ color: "var(--accent)" }}>
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
