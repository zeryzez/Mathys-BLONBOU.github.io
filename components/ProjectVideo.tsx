"use client";

import { useEffect, useRef } from "react";

// Lit la vidéo en boucle, sauf si l'utilisateur a demandé à réduire les animations.
export default function ProjectVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <video ref={ref} src={src} poster={poster} muted loop playsInline controls preload="metadata" aria-label={label} />
  );
}
