"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const gsap = ensureGsapRegistered();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let refreshTimer: number | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    document.fonts?.ready.then(scheduleRefresh).catch(() => {});

    let lastHeight = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight;
      if (Math.abs(nextHeight - lastHeight) > 8) {
        lastHeight = nextHeight;
        scheduleRefresh();
      }
    });
    ro.observe(document.body);

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (!prefersReducedMotion && !isCoarsePointer) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1,
      });

      lenis.on("scroll", ScrollTrigger.update);

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!target) return;
      const rawHref = target.getAttribute("href");
      if (!rawHref || rawHref.length < 2) return;

      const dest = document.querySelector<HTMLElement>(rawHref);
      if (!dest) return;

      e.preventDefault();

      const targetOffset =
        rawHref === "#inicio" ||
        rawHref === "#jornada" ||
        rawHref === "#proposito" ||
        rawHref === "#download"
          ? 0
          : -72;

      if (lenis) {
        lenis.scrollTo(dest, { offset: targetOffset, duration: 1.05 });
      } else {
        const top = Math.max(
          0,
          window.scrollY + dest.getBoundingClientRect().top + targetOffset
        );
        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }

      window.history.pushState(null, "", rawHref);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      ro.disconnect();
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      if (onTick) gsap.ticker.remove(onTick);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
