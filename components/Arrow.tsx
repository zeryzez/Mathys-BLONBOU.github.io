// Flèche dessinée du site, même trait que l'icône de thème.
// "right" : aller plus loin sur le site ; "out" : lien externe ; "left" : retour.
export default function Arrow({ dir = "right", className }: { dir?: "right" | "out" | "left"; className?: string }) {
  const rotate = dir === "out" ? -45 : dir === "left" ? 180 : 0;
  return (
    <svg
      viewBox="0 0 16 16"
      width="0.85em"
      height="0.85em"
      aria-hidden="true"
      className={className}
      style={{ display: "inline-block", verticalAlign: "-0.06em", flex: "none" }}
    >
      <g transform={`rotate(${rotate} 8 8)`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 8h10.5M9 4l4 4-4 4" />
      </g>
    </svg>
  );
}
