"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Avatar3D.module.css";

type Props = {
  /** Image affichée tant que le modèle 3D n'est pas prêt (ou sans WebGL). */
  fallback: string;
  width: number;
  height: number;
  /** Compteur incrémenté par le parent : chaque changement fait un petit saut. */
  hop?: number;
};

// L'avatar en 3D : il respire, suit le pointeur du regard et tourne sur lui-même au défilement.
// three.js n'est chargé qu'après l'affichage de la page ; l'image reste là jusqu'à ce que le modèle soit prêt.
export default function Avatar3D({ fallback, width, height, hop = 0 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const hopRef = useRef({ start: -1 });

  useEffect(() => {
    if (hop > 0) hopRef.current.start = performance.now();
  }, [hop]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-static");
    if (still) return; // Mouvement réduit : l'image fixe suffit.

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // Pas de WebGL : on garde l'image.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      const canvas = renderer.domElement;
      canvas.className = styles.canvas;
      canvas.setAttribute("aria-hidden", "true");
      wrap.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(22, width / height, 0.1, 50);
      scene.add(new THREE.HemisphereLight(0xfff4ea, 0x3a2a22, 1.6));
      const key = new THREE.DirectionalLight(0xffe2cc, 2.2);
      key.position.set(-1.5, 2.5, 3);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xe8674b, 1.4);
      rim.position.set(2, 1.5, -2);
      scene.add(rim);

      const gltf = await new GLTFLoader().loadAsync("/avatar/mathys.glb");
      if (disposed) {
        renderer.dispose();
        return;
      }
      const model = gltf.scene;
      const pivot = new THREE.Group();
      pivot.add(model);
      scene.add(pivot);

      // Cadre la caméra sur le personnage entier, quelle que soit l'échelle du fichier.
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(new THREE.Vector3(center.x, box.min.y, center.z));
      const fit = (size.y * 1.08) / (2 * Math.tan((camera.fov * Math.PI) / 360));
      camera.position.set(0, size.y * 0.52, fit);
      camera.lookAt(0, size.y * 0.5, 0);

      const head = model.getObjectByName("Head");
      const spine = model.getObjectByName("Spine_2");
      const headBase = head?.quaternion.clone();
      const spineBase = spine?.quaternion.clone();

      const resize = () => {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);

      // Où regarder : le pointeur, sinon un peu vers le texte à gauche.
      const look = { x: -0.25, y: 0 };
      const cur = { x: -0.25, y: 0, spin: 0 };
      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.25;
        look.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)));
        look.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      });
      io.observe(wrap);

      const qYaw = new THREE.Quaternion();
      const qPitch = new THREE.Quaternion();
      // Le squelette Mii est couché sur le côté : l'axe X local des os pointe vers le haut.
      // Tourner la tête = autour de X local ; hocher la tête = autour de -Y local.
      const turnAxis = new THREE.Vector3(1, 0, 0);
      const nodAxis = new THREE.Vector3(0, -1, 0);
      let raf = 0;
      const t0 = performance.now();

      function frame(now: number) {
        raf = 0;
        if (!visible || document.hidden) return;
        const t = (now - t0) / 1000;
        cur.x += (look.x - cur.x) * 0.08;
        cur.y += (look.y - cur.y) * 0.08;

        // Le défilement le fait pivoter, comme s'il se retournait pour voir la suite.
        const scrollSpin = Math.min(1, window.scrollY / (window.innerHeight * 0.9)) * Math.PI * 0.9;
        cur.spin += (scrollSpin - cur.spin) * 0.12;

        // Petit saut quand on lui parle.
        let jump = 0;
        let twirl = 0;
        const hs = hopRef.current.start;
        if (hs > 0) {
          const k = (now - hs) / 650;
          if (k < 1) {
            jump = Math.sin(k * Math.PI) * size.y * 0.08;
            twirl = (1 - Math.pow(1 - k, 3)) * Math.PI * 2;
          } else hopRef.current.start = -1;
        }

        pivot.rotation.y = cur.x * 0.45 + cur.spin + twirl;
        pivot.position.y = jump + Math.sin(t * 1.6) * size.y * 0.006;

        // Respiration et regard : la tête suit plus que le corps.
        if (spine && spineBase) {
          qYaw.setFromAxisAngle(turnAxis, Math.sin(t * 1.6) * 0.02);
          spine.quaternion.copy(spineBase).multiply(qYaw);
        }
        if (head && headBase) {
          qYaw.setFromAxisAngle(turnAxis, cur.x * 0.35);
          qPitch.setFromAxisAngle(nodAxis, cur.y * 0.18);
          head.quaternion.copy(headBase).multiply(qYaw).multiply(qPitch);
        }

        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      renderer.render(scene, camera);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        renderer.dispose();
        canvas.remove();
      };
    })().catch(() => {
      // Modèle introuvable ou illisible : l'image reste affichée.
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [width, height]);

  return (
    <div ref={wrapRef} className={styles.wrap} data-ready={ready || undefined} style={{ aspectRatio: `${width} / ${height}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={fallback} alt="" width={width} height={height} className={styles.fallback} />
    </div>
  );
}
