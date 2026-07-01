"use client";

import { useEffect, useRef } from "react";
import createGlobe, { type Globe as CobeGlobe } from "cobe";
import { useRoute } from "./route-context";
import styles from "./Globe.module.css";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<CobeGlobe | null>(null);
  const { route } = useRoute();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 0;
    let width = 0;
    let frame = 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const onResize = () => {
      width = canvas.offsetWidth;
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.2,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 18000,
      mapBrightness: 5.4,
      baseColor: [0.16, 0.19, 0.34], // cool indigo landmass
      markerColor: [1, 0.72, 0.34], // lamp-amber route endpoints
      glowColor: [0.24, 0.28, 0.52], // cool atmosphere halo
      arcColor: [1, 0.72, 0.34], // lamp-amber flight path
      markers: [],
      arcs: [],
    });
    globeRef.current = globe;

    // Ambient, unhurried rotation — the world quietly turning while you focus.
    // Held still when the visitor prefers reduced motion.
    const render = () => {
      if (!reduceMotion) phi += 0.0028;
      globe.update({ phi, width: width * 2, height: width * 2 });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    // Fade the canvas up once WebGL has a first frame to show.
    const fade = requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(fade);
      globeRef.current = null;
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Draw the picked route: amber markers at both airports, great-circle arc
  // between them. Cleared when the selection is cleared.
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    if (route) {
      globe.update({
        markers: [
          { location: [route.from.lat, route.from.lon], size: 0.055 },
          { location: [route.to.lat, route.to.lon], size: 0.055 },
        ],
        arcs: [
          {
            from: [route.from.lat, route.from.lon],
            to: [route.to.lat, route.to.lon],
          },
        ],
      });
    } else {
      globe.update({ markers: [], arcs: [] });
    }
  }, [route]);

  return <canvas ref={canvasRef} className={styles.globe} aria-hidden="true" />;
}
