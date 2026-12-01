"use client";

import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";
import { useEffect, useMemo, useRef, useState } from "react";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import type { Entry } from "@/data/profile";
import Arrow from "./Arrow";
import styles from "./JourneyGlobe.module.css";

const SIZE = 520;
const TILT = 14; // On regarde légèrement du dessus : l'épingle tombe sous le centre, l'avatar a la place de se tenir debout.

type Rot = [number, number];

function target(e: Entry | undefined): Rot {
  return e?.place ? [-e.place.lon, -e.place.lat - TILT] : [-2.4, -46.6 - TILT];
}

// Parcours : un globe qui tourne vers le lieu de chaque étape.
// Les étapes se suivent au défilement (desktop et mobile) ou avec les flèches.
export default function JourneyGlobe({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [rot, setRot] = useState<Rot>(target(entries[0]));
  const [land, setLand] = useState<FeatureCollection<Polygon | MultiPolygon> | null>(null);
  const [flight, setFlight] = useState(1); // 0 → 1 pendant le trajet entre deux lieux
  const rotRef = useRef(rot);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const fromScroll = useRef(false);

  // Les terres ne se chargent qu'au moment où l'on approche de la section.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      io.disconnect();
      import("world-atlas/land-110m.json").then((m) => {
        const topo = (m.default ?? m) as unknown as Topology;
        setLand(feature(topo, topo.objects.land) as unknown as FeatureCollection<Polygon | MultiPolygon>);
      });
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "600px 0px" });
    io.observe(el);
    // Sinon, dès que la page est au repos : le globe est prêt avant qu'on y arrive.
    const idle = window.setTimeout(load, 600);
    return () => {
      io.disconnect();
      window.clearTimeout(idle);
    };
  }, []);

  // Étape active = celle qui passe au milieu de l'écran.
  useEffect(() => {
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (!e.isIntersecting) continue;
          const i = stepRefs.current.indexOf(e.target as HTMLLIElement);
          if (i >= 0) {
            fromScroll.current = true;
            setActive(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [entries.length]);

  // Rotation animée vers le lieu de l'étape.
  useEffect(() => {
    const to = target(entries[active]);
    const from = rotRef.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-static");
    let dl = to[0] - from[0];
    if (dl > 180) dl -= 360;
    if (dl < -180) dl += 360;
    const far = Math.hypot(dl, to[1] - from[1]);
    if (still || far < 0.01) {
      rotRef.current = to;
      setRot(to);
      setFlight(1);
      return;
    }
    const duration = Math.min(1600, 700 + far * 9);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const k = 1 - Math.pow(1 - t, 3);
      const r: Rot = [from[0] + dl * k, from[1] + (to[1] - from[1]) * k];
      rotRef.current = r;
      setRot(r);
      setFlight(k);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, entries]);

  function go(i: number) {
    const n = Math.max(0, Math.min(entries.length - 1, i));
    setPrev(active);
    fromScroll.current = false;
    setActive(n);
    stepRefs.current[n]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // Mémorise l'étape d'où l'on part, pour tracer le trajet.
  const lastActive = useRef(active);
  useEffect(() => {
    if (fromScroll.current) setPrev(lastActive.current);
    lastActive.current = active;
  }, [active]);

  const projection = useMemo(
    () => geoOrthographic().scale(SIZE / 2 - 8).translate([SIZE / 2, SIZE / 2]).clipAngle(90).rotate([rot[0], rot[1], 0]),
    [rot],
  );
  const path = geoPath(projection);
  const graticule = useMemo(() => geoGraticule10(), []);
  const center: [number, number] = [-rot[0], -rot[1]];

  const here = entries[active]?.place;
  const there = entries[prev]?.place;
  let trail: string | null = null;
  if (here && there && (here.lat !== there.lat || here.lon !== there.lon)) {
    const interp = geoInterpolate([there.lon, there.lat], [here.lon, here.lat]);
    const coords = Array.from({ length: 41 }, (_, i) => interp((i / 40) * flight));
    trail = path({ type: "LineString", coordinates: coords });
  }

  const pins = entries
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => e.place && geoDistance([e.place.lon, e.place.lat], center) < Math.PI / 2 - 0.05);
  const herePoint = here && geoDistance([here.lon, here.lat], center) < Math.PI / 2 ? projection([here.lon, here.lat]) : null;

  return (
    <div ref={rootRef} className={styles.journey}>
      <div className={styles.stage}>
        <div className={styles.globeWrap}>
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.globe} role="img" aria-label={`Globe : ${here?.label ?? "France"}`}>
            <defs>
              <radialGradient id="globe-light" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="var(--globe-hi)" />
                <stop offset="100%" stopColor="var(--globe-lo)" />
              </radialGradient>
            </defs>
            <path d={path({ type: "Sphere" }) ?? ""} className={styles.sphere} fill="url(#globe-light)" />
            <path d={path(graticule) ?? ""} className={styles.graticule} />
            {land && <path d={path(land) ?? ""} className={styles.land} />}
            {trail && <path d={trail} className={styles.trail} />}
            {pins.map(({ e, i }) => {
              const p = projection([e.place!.lon, e.place!.lat]);
              if (!p) return null;
              return <circle key={i} cx={p[0]} cy={p[1]} r={i === active ? 0 : 3.5} className={styles.pin} />;
            })}
            {herePoint && (
              <g transform={`translate(${herePoint[0]} ${herePoint[1]})`}>
                <circle r="16" className={styles.pulse} />
                <circle r="5.5" className={styles.pinActive} />
              </g>
            )}
            <path d={path({ type: "Sphere" }) ?? ""} className={styles.rim} />
          </svg>
          {herePoint && (
            // Le mini-avatar se tient sur l'épingle de l'étape en cours.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/avatar/mathys-mini.webp"
              alt=""
              width={180}
              height={390}
              className={styles.mini}
              data-flying={flight < 1 || undefined}
              style={{ left: `${(herePoint[0] / SIZE) * 100}%`, top: `${(herePoint[1] / SIZE) * 100}%` }}
            />
          )}
          {here && <span className={`mono ${styles.placeLabel}`}>{here.label}</span>}
        </div>
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Étape plus récente">
            <Arrow dir="left" />
          </button>
          <span className={`mono ${styles.counter}`} aria-live="polite">
            {active + 1} / {entries.length}
          </span>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(active + 1)}
            disabled={active === entries.length - 1}
            aria-label="Étape plus ancienne"
          >
            <Arrow />
          </button>
        </div>
      </div>

      <ol className={styles.steps}>
        {entries.map((e, i) => (
          <li
            key={`${e.title}-${e.org}`}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={styles.step}
            data-active={i === active || undefined}
          >
            <button type="button" className={styles.stepBtn} onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
              <span className={`mono ${styles.when}`}>{e.period}</span>
              <span className={styles.stepTitle}>{e.title}</span>
              <span className={styles.org}>
                {e.org}
                {e.kind && <span className={styles.kind}> · {e.kind}</span>}
              </span>
            </button>
            {e.details && <p className={styles.details}>{e.details}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
