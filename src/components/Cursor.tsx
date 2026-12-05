"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import styles from "./Cursor.module.css";

/**
 * A small gradient dot that trails the mouse and opens into a white ring
 * over links and buttons. Mouse only, and off when the visitor prefers
 * reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  useEffect(() => {
    const disc = ref.current;
    if (!disc || !enabled) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let shown = false;

    const render = () => {
      x += (targetX - x) * 0.24;
      y += (targetY - y) * 0.24;
      disc.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!shown) {
        shown = true;
        x = targetX;
        y = targetY;
        disc.dataset.visible = "true";
      }
      const target = event.target instanceof Element ? event.target : null;
      disc.dataset.hover = target?.closest("a, button") ? "true" : "false";
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onLeave = () => {
      shown = false;
      disc.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      disc.dataset.visible = "false";
    };
  }, [enabled]);

  return <div ref={ref} className={styles.cursor} aria-hidden="true" />;
}
