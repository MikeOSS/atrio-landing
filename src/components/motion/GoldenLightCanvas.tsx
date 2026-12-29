"use client";

import { useEffect, useRef } from "react";

interface GoldenLightCanvasProps {
  density?: number;
  tone?: "warm" | "vespers";
  interactive?: boolean;
  className?: string;
}

/**
 * Whisper-quiet golden dust motes & sunlit ambient particles.
 * Capped DPR <= 2, auto-pauses when off-screen via IntersectionObserver,
 * and gracefully renders static minimal specks when prefers-reduced-motion is active.
 */
export function GoldenLightCanvas({
  density = 32,
  tone = "warm",
  interactive = true,
  className = "",
}: GoldenLightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const motes = Array.from({ length: density }, (_, i) => {
      const seed = (i + 1) * 1.6180339887;
      return {
        nx: (Math.sin(seed * 9.3) * 0.5 + 0.5) * 0.94 + 0.03,
        ny: (Math.cos(seed * 6.7) * 0.5 + 0.5) * 0.92 + 0.04,
        r: i % 5 === 0 ? 2.1 : i % 3 === 0 ? 1.45 : 0.95,
        speed: 0.14 + (i % 5) * 0.055,
        riseSpeed: 0.004 + (i % 4) * 0.0022,
        phase: seed * Math.PI * 2,
        driftX: 12 + (i % 4) * 7,
        alpha: 0.18 + (i % 4) * 0.09,
        warm: i % 3 !== 0,
      };
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(parent);

    const onMouseMove = (e: MouseEvent) => {
      if (!interactive || reduced) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    if (interactive && !reduced) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = reduced ? 0 : now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const parallaxX = (pointer.x - 0.5) * 18;
      const parallaxY = (pointer.y - 0.5) * 14;

      for (const m of motes) {
        const yLoop = (m.ny - t * m.riseSpeed) % 1;
        const ny = yLoop < 0 ? yLoop + 1 : yLoop;

        const px =
          m.nx * width +
          Math.sin(t * m.speed + m.phase) * m.driftX +
          parallaxX * (m.r * 0.55);
        const py =
          ny * height +
          Math.cos(t * m.speed * 0.7 + m.phase) * 7 +
          parallaxY * (m.r * 0.45);

        const edgeFade = Math.sin(ny * Math.PI);
        const pulse = 0.65 + 0.35 * Math.sin(t * 1.15 + m.phase);
        const a = m.alpha * pulse * Math.min(1, edgeFade * 2.2);

        if (a <= 0.01) continue;

        const glowR = m.r * 4.4;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, glowR);

        if (m.warm) {
          const rgb = tone === "vespers" ? "226, 197, 142" : "245, 224, 178";
          grad.addColorStop(0, `rgba(${rgb}, ${a.toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(201, 166, 107, ${(a * 0.42).toFixed(3)})`);
          grad.addColorStop(1, "rgba(201, 166, 107, 0)");
        } else {
          grad.addColorStop(0, `rgba(245, 239, 228, ${(a * 0.9).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(245, 239, 228, ${(a * 0.25).toFixed(3)})`);
          grad.addColorStop(1, "rgba(245, 239, 228, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 250, 238, ${(a * 1.15).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 0.62, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduced) {
      draw(0);
    } else {
      const loop = (now: number) => {
        if (isVisible) draw(now);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [density, tone, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
