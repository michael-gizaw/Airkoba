"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import styles from "./Globe.module.css";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
      markerColor: [1, 0.72, 0.34], // (no markers — kept for the type)
      glowColor: [0.24, 0.28, 0.52], // cool atmosphere halo
      markers: [],
    });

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
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.globe} aria-hidden="true" />;
}
