"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, Compass, KeyRound } from "lucide-react";
import { ensureGsapRegistered, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  AtrioParticleCanvas,
  type SymbolAnchorLayout,
} from "@/components/closing/AtrioParticleCanvas";
import { ATRIO_BRAND } from "@/config/brand";

const FOOTER_NAV = [
  {
    title: "Narrativa",
    links: [
      { label: "Início", href: "#inicio" },
      { label: "A Jornada", href: "#jornada" },
      { label: "O Aplicativo", href: "#aplicativo" },
    ],
  },
  {
    title: "Ecossistema",
    links: [
      { label: "Comunidade", href: "#comunidade" },
      { label: "Segurança e LGPD", href: "#confianca" },
      { label: "Perguntas frequentes", href: "#perguntas" },
    ],
  },
] as const;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Cinematographic Brand Finale & Footer for Átrio (modeled on LeadCare CRM's
 * 7-stage scroll-scrubbed particle materialization and single persistent symbol docking,
 * crafted in Átrio's warm Night Petrol, Pine Deep, Liturgical Gold, and Ivory palette).
 */
export function ClosingFinaleSection() {
  const desktopRunwayRef = useRef<HTMLDivElement>(null);
  const stickyStageRef = useRef<HTMLDivElement>(null);
  const particleOriginSlotRef = useRef<HTMLDivElement>(null);
  const monumentalIconSlotRef = useRef<HTMLDivElement>(null);
  const persistentSymbolRef = useRef<HTMLDivElement>(null);
  const floatingShadowRef = useRef<HTMLDivElement>(null);
  const infoLayerRef = useRef<HTMLDivElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const footerNavLayerRef = useRef<HTMLDivElement>(null);
  const bottomGlowRef = useRef<HTMLDivElement>(null);

  // Mobile particle stage refs
  const mobileParticleSlotRef = useRef<HTMLDivElement>(null);
  const mobileLayoutRef = useRef<SymbolAnchorLayout>({
    cx: 180,
    cy: 120,
    size: 204,
  });
  const mobileMaterializeRef = useRef<number>(0);

  // Desktop high-frequency mutable refs (zero React re-renders per frame)
  const desktopLayoutRef = useRef<SymbolAnchorLayout>({
    cx: 410,
    cy: 420,
    size: 320,
  });
  const desktopMaterializeRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Measure mobile particle canvas center & size
  useEffect(() => {
    const slot = mobileParticleSlotRef.current;
    if (!slot) return;
    const measure = () => {
      const r = slot.getBoundingClientRect();
      const s = Math.min(r.width * 0.66, r.height * 0.84, 224);
      mobileLayoutRef.current = {
        cx: r.width * 0.54,
        cy: r.height * 0.5,
        size: s,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(slot);
    return () => ro.disconnect();
  }, []);

  // Master Desktop 7-Stage Scroll-Scrubbed Particle -> Solid Logo 05 Docking Loop
  useGSAP(
    () => {
      const runway = desktopRunwayRef.current;
      const stage = stickyStageRef.current;
      const originSlot = particleOriginSlotRef.current;
      const targetSlot = monumentalIconSlotRef.current;
      const symbolEl = persistentSymbolRef.current;
      const shadowEl = floatingShadowRef.current;
      const infoEl = infoLayerRef.current;
      const wordmarkEl = wordmarkWrapRef.current;
      const navEl = footerNavLayerRef.current;
      const glowEl = bottomGlowRef.current;

      if (!runway || !stage || !originSlot || !targetSlot || !symbolEl) return;

      const isReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (isReduced) return;

      ensureGsapRegistered();

      let startRect = { cx: 380, cy: 420, size: 310 };
      let endRect = { cx: 280, cy: 450, size: 150 };
      let stageW = stage.clientWidth;
      let stageH = stage.clientHeight;

      const measureAnchors = () => {
        const sRect = stage.getBoundingClientRect();
        stageW = Math.max(320, sRect.width);
        stageH = Math.max(480, sRect.height);

        const oRect = originSlot.getBoundingClientRect();
        const originSize = Math.min(oRect.width * 0.72, oRect.height * 0.72, 332);
        startRect = {
          cx: oRect.left - sRect.left + oRect.width * 0.52,
          cy: oRect.top - sRect.top + oRect.height * 0.5,
          size: originSize,
        };
        desktopLayoutRef.current = { ...startRect };

        const tRect = targetSlot.getBoundingClientRect();
        endRect = {
          cx: tRect.left - sRect.left + tRect.width * 0.5,
          cy: tRect.top - sRect.top + tRect.height * 0.5,
          size: Math.max(68, Math.min(tRect.width, tRect.height)),
        };
      };

      measureAnchors();
      const ro = new ResizeObserver(() => {
        measureAnchors();
        ScrollTrigger.refresh();
      });
      ro.observe(stage);

      const st = ScrollTrigger.create({
        trigger: runway,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.55,
        invalidateOnRefresh: true,
        onRefresh: measureAnchors,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      let rafId = 0;
      let smoothedProgress = scrollProgressRef.current;

      const tick = (now: number) => {
        rafId = window.requestAnimationFrame(tick);

        smoothedProgress += (scrollProgressRef.current - smoothedProgress) * 0.16;
        const p = clamp01(smoothedProgress);
        const tSec = now * 0.001;

        // 1. Particle materialization factor (0 -> 1 between p=0.14 and p=0.46)
        const matT = clamp01((p - 0.14) / 0.32);
        desktopMaterializeRef.current = matT;

        // 2. Right Pre-Launch Info Layer fades gently upward as logo solidifies
        if (infoEl) {
          const infoFade = 1 - easeOutCubic((p - 0.14) / 0.2);
          infoEl.style.opacity = infoFade.toFixed(3);
          infoEl.style.transform = `translate3d(0, ${((1 - infoFade) * -42).toFixed(1)}px, 0)`;
          infoEl.style.pointerEvents = infoFade > 0.35 ? "auto" : "none";
        }

        // 3. Solid Official Persistent Logo 05 Opacity (cross-materializes 1:1 with particles)
        const solidAlpha = easeOutCubic((p - 0.18) / 0.26);

        // 4. Spatial Trajectory of the SINGLE Persistent Logo 05
        const floatCenterT = easeInOutCubic((p - 0.34) / 0.22);
        const floatCx = lerp(startRect.cx, stageW * 0.46, floatCenterT);
        const floatCy = lerp(startRect.cy, stageH * 0.42, floatCenterT);
        const floatSize = lerp(
          startRect.size,
          Math.min(startRect.size * 1.04, 336),
          floatCenterT
        );

        const dockT = easeInOutCubic((p - 0.58) / 0.27);
        const curCx = lerp(floatCx, endRect.cx, dockT);
        const curCy = lerp(floatCy, endRect.cy, dockT);
        const curSize = lerp(floatSize, endRect.size, dockT);

        // 5. Weightless 3D Floating Motion (strongest during Stage 4, damps cleanly to 0 on dock)
        const floatEnvelope =
          easeOutCubic((p - 0.26) / 0.18) *
          (1 - easeOutCubic((p - 0.62) / 0.22));
        const bobY = Math.sin(tSec * 1.65) * 9.0 * floatEnvelope;
        const tiltY = Math.sin(tSec * 1.0) * 8.5 * floatEnvelope;
        const tiltX = Math.cos(tSec * 0.85) * 4.8 * floatEnvelope;
        const rollZ = Math.sin(tSec * 0.68) * 2.2 * floatEnvelope;
        const matScale = lerp(0.96, 1.0, solidAlpha);

        symbolEl.style.width = `${curSize.toFixed(1)}px`;
        symbolEl.style.height = `${curSize.toFixed(1)}px`;
        symbolEl.style.opacity = solidAlpha.toFixed(3);
        symbolEl.style.transform = `translate3d(${(curCx - curSize * 0.5).toFixed(2)}px, ${(curCy - curSize * 0.5 + bobY).toFixed(2)}px, 0) scale(${matScale.toFixed(4)}) perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${rollZ.toFixed(2)}deg)`;

        if (shadowEl) {
          const shadowAlpha =
            easeOutCubic((p - 0.28) / 0.16) *
            (1 - easeOutCubic((p - 0.62) / 0.18)) *
            0.78;
          const shadowW =
            curSize * (0.64 - Math.sin(tSec * 1.65) * 0.03 * floatEnvelope);
          shadowEl.style.width = `${shadowW.toFixed(1)}px`;
          shadowEl.style.opacity = shadowAlpha.toFixed(3);
          shadowEl.style.transform = `translate3d(${(curCx - shadowW * 0.5).toFixed(1)}px, ${(curCy + curSize * 0.53).toFixed(1)}px, 0)`;
        }

        // 6. Monumental `Átrio` Wordmark Reveal synchronized with Logo 05 Arrival
        if (wordmarkEl) {
          const revealT = easeOutCubic((p - 0.75) / 0.18);
          const clipRight = ((1 - revealT) * 100).toFixed(2);
          wordmarkEl.style.opacity = revealT.toFixed(3);
          wordmarkEl.style.clipPath = `inset(-8% ${clipRight}% -8% 0%)`;
          wordmarkEl.style.transform = `translate3d(${((1 - revealT) * 24).toFixed(1)}px, 0, 0)`;
        }

        // 7. Liturgical Gold Bottom Horizon Illumination
        if (glowEl) {
          const glowT = easeOutCubic((p - 0.56) / 0.38);
          glowEl.style.opacity = (0.34 + glowT * 0.66).toFixed(3);
          glowEl.style.transform = `translate3d(0, ${((1 - glowT) * 32).toFixed(1)}px, 0)`;
        }

        // 8. Footer Navigation & Legal strictly BELOW Monumental Brand
        if (navEl) {
          const navT = easeOutCubic((p - 0.84) / 0.14);
          navEl.style.opacity = navT.toFixed(3);
          navEl.style.transform = `translate3d(0, ${((1 - navT) * 22).toFixed(1)}px, 0)`;
          navEl.style.pointerEvents = navT > 0.65 ? "auto" : "none";
        }
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        st.kill();
        ro.disconnect();
      };
    },
    { scope: desktopRunwayRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="proposito"
      data-header-dark
      className="relative w-full bg-night text-ivory"
    >
      {/* Subtle liturgical gold transition hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      {/* =================================================================== */}
      {/* DESKTOP CINEMATOGRAPHIC PARTICLE RUNWAY (lg+)                       */}
      {/* =================================================================== */}
      {!reducedMotion && (
        <div
          ref={desktopRunwayRef}
          className="relative hidden h-[285vh] w-full lg:block"
        >
          <div
            ref={stickyStageRef}
            className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-night"
          >
            {/* Subtle atmospheric cloister arches photo echoing Hero's golden light */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/images/sacred-arch-finale.jpg"
                alt=""
                fill
                sizes="100vw"
                quality={80}
                className="object-cover object-center opacity-22"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(7, 61, 54, 0.72) 0%, rgba(11, 32, 42, 0.90) 56%, rgba(11, 32, 42, 0.98) 100%)",
                }}
              />
            </div>

            {/* Warm Liturgical Gold & Pine Bottom Ambient Horizon Glow */}
            <div
              ref={bottomGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[56vh] opacity-35 will-change-transform"
              style={{
                background:
                  "radial-gradient(ellipse 56% 28% at 50% 104%, rgba(231, 183, 105, 0.34) 0%, transparent 72%), radial-gradient(ellipse 88% 58% at 50% 106%, rgba(9, 100, 81, 0.44) 0%, rgba(7, 61, 54, 0.28) 38%, rgba(231, 183, 105, 0.14) 64%, transparent 84%)",
              }}
            />

            {/* LAYER 1: Full-Stage WebGL Interactive Particle Logo 05 */}
            <div className="absolute inset-0 z-10">
              <AtrioParticleCanvas
                layoutRef={desktopLayoutRef}
                materializeRef={desktopMaterializeRef}
              />
            </div>

            {/* LAYER 2: Stage 1 Editorial Split (Left Particle Origin + Right Pre-Launch Info) */}
            <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1340px] items-center px-8 pt-[72px]">
              <div className="grid w-full grid-cols-12 items-center gap-10">
                <div className="relative col-span-6 flex h-[500px] flex-col items-center justify-center">
                  <div
                    ref={particleOriginSlotRef}
                    className="h-full w-full"
                    aria-hidden="true"
                  />
                </div>

                <div
                  ref={infoLayerRef}
                  className="pointer-events-auto col-span-6 max-w-[560px] justify-self-end will-change-transform"
                >
                  <p className="type-eyebrow text-gold">
                    CAPÍTULO FINAL · {ATRIO_BRAND.name.toUpperCase()}
                  </p>
                  <h2 className="font-editorial mt-3 text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.022em] text-ivory">
                    Onde dois caminhos se reconhecem na{" "}
                    <span className="italic text-gold">mesma direção.</span>
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.64] text-secondary-dark">
                    O {ATRIO_BRAND.name} está sendo preparado com
                    responsabilidade técnica, cuidado pastoral e respeito
                    integral à privacidade antes de abrir suas portas ao
                    público.
                  </p>

                  {/* Transparent Pre-Launch Restraint Card */}
                  <div className="mt-6 rounded-[24px] border border-gold/30 bg-night-surface/82 p-6 backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/12 px-3 py-1 text-[10.5px] font-bold tracking-[0.08em] text-gold uppercase">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-gold"
                          aria-hidden="true"
                        />
                        <span>Em preparação · Sem lançamento público</span>
                      </span>
                      <span className="text-[11.5px] text-secondary-dark">
                        Piloto 18+ · {ATRIO_BRAND.pilotRegion}
                      </span>
                    </div>

                    <p className="mt-3.5 text-[13.5px] leading-[1.62] text-ivory/84">
                      O aplicativo ainda não está disponível na App Store nem no
                      Google Play. A lista de espera permanece desativada até a
                      aprovação formal da infraestrutura e da revisão jurídica
                      LGPD — nenhum dado pessoal é coletado nesta página.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-ivory/10 pt-4">
                      <span className="inline-flex items-center gap-2 text-[12px] text-secondary-dark">
                        <KeyRound
                          className="h-3.5 w-3.5 text-mint"
                          aria-hidden="true"
                        />
                        <span>Zero coleta · Dados demonstrativos sintéticos</span>
                      </span>
                      <a
                        href="#aplicativo"
                        className="inline-flex h-9.5 shrink-0 items-center gap-1.5 rounded-full bg-mint px-4.5 text-[12.5px] font-bold text-ink transition-colors hover:bg-ivory"
                      >
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Rever telas</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LAYER 3: Warm Golden Elliptical Shadow under Floating Logo 05 */}
            <div
              ref={floatingShadowRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 h-[24px] rounded-full opacity-0 blur-[14px] will-change-transform"
              style={{
                background:
                  "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(231, 183, 105, 0.34) 0%, rgba(140, 232, 198, 0.16) 52%, transparent 78%)",
              }}
            />

            {/* LAYER 4: THE SINGLE PERSISTENT OFFICIAL LOGO 05 (Pombas em Aliança) */}
            <div
              ref={persistentSymbolRef}
              data-persistent-symbol="true"
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-30 opacity-0 will-change-transform"
            >
              <div
                className="pointer-events-none absolute -inset-5 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(231, 183, 105, 0.28) 0%, rgba(9, 100, 81, 0.22) 48%, transparent 76%)",
                }}
              />
              <img
                src={ATRIO_BRAND.assets.logoDarkCutout}
                alt=""
                width={512}
                height={512}
                className="relative h-full w-full object-contain drop-shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* LAYER 5: MONUMENTAL ÁTRIO SIGNATURE + FOOTER BELOW */}
            <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[100dvh] flex-col justify-end px-8 pb-7 pt-[84px]">
              <div className="mx-auto flex w-full max-w-[1340px] flex-col">
                <div className="flex w-full items-center justify-center pb-10 xl:pb-12">
                  <div className="inline-flex flex-nowrap items-center justify-center gap-[clamp(1.2rem,2.4vw,2.4rem)] whitespace-nowrap">
                    {/* Exact Docking Slot where Persistent Logo 05 lands */}
                    <div
                      ref={monumentalIconSlotRef}
                      className="h-[clamp(6.8rem,12vw,11rem)] w-[clamp(6.8rem,12vw,11rem)] shrink-0"
                      aria-hidden="true"
                    />

                    {/* Monumental Lora Serif Wordmark */}
                    <div
                      ref={wordmarkWrapRef}
                      className="flex flex-col items-start opacity-0 will-change-transform"
                      style={{ clipPath: "inset(-8% 100% -8% 0%)" }}
                    >
                      <span
                        className="font-editorial text-[clamp(5.2rem,11.2vw,10.2rem)] font-semibold leading-[0.88] tracking-[-0.03em] text-ivory"
                        style={{
                          textShadow:
                            "0 14px 48px rgba(0, 0, 0, 0.38), 0 0 1px rgba(231, 183, 105, 0.35)",
                        }}
                      >
                        {ATRIO_BRAND.name}
                      </span>
                      <span className="mt-2 font-editorial text-[clamp(1rem,1.5vw,1.35rem)] italic text-gold">
                        {ATRIO_BRAND.slogan}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Navigation Columns Strictly Below Monumental Signature */}
                <div
                  ref={footerNavLayerRef}
                  className="pointer-events-none border-t border-ivory/12 pt-7 opacity-0 will-change-transform"
                >
                  <div className="grid grid-cols-12 items-start gap-8">
                    <div className="col-span-5 pr-6">
                      <p className="font-editorial text-[20px] font-semibold text-ivory">
                        {ATRIO_BRAND.heroHeadline}
                      </p>
                      <p className="mt-2 max-w-[38ch] text-[13px] leading-[1.6] text-secondary-dark">
                        {ATRIO_BRAND.shortDescription} Em preparação para
                        adultos em {ATRIO_BRAND.pilotRegion}.
                      </p>
                    </div>

                    <nav
                      aria-label="Navegação do rodapé"
                      className="col-span-5 grid grid-cols-2 gap-8"
                    >
                      {FOOTER_NAV.map((col) => (
                        <div key={col.title}>
                          <p className="type-eyebrow text-gold">{col.title}</p>
                          <ul className="mt-2.5 space-y-2">
                            {col.links.map((link) => (
                              <li key={`${col.title}-${link.label}`}>
                                <a
                                  href={link.href}
                                  className="text-[13.5px] text-ivory/76 transition-colors duration-200 hover:text-ivory"
                                >
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </nav>

                    <div className="col-span-2 flex justify-end">
                      <a
                        href="#inicio"
                        aria-label="Voltar ao topo da página"
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-ivory/20 px-4 text-[12.5px] font-semibold text-ivory/84 transition-colors hover:border-gold hover:text-gold"
                      >
                        <span>Topo</span>
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-ivory/10 pt-5 text-[11.5px] text-secondary-dark/80">
                    <p>
                      © {new Date().getFullYear()} {ATRIO_BRAND.name}. Todos os
                      direitos reservados.
                    </p>
                    <p className="tracking-[0.04em] uppercase">
                      Pré-lançamento · Dados sintéticos · Sem coleta de dados
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MOBILE (< lg) & REDUCED-MOTION ADAPTED PARTICLE FINALE              */}
      {/* =================================================================== */}
      <div
        className={`relative overflow-hidden ${
          reducedMotion ? "block" : "lg:hidden"
        }`}
      >
        {/* Subtle cloister arches backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/sacred-arch-finale.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            className="object-cover object-center opacity-22"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7, 61, 54, 0.72) 0%, rgba(11, 32, 42, 0.92) 48%, rgba(11, 32, 42, 0.98) 100%)",
            }}
          />
        </div>

        {/* Bottom Liturgical Gold Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
          style={{
            background:
              "radial-gradient(ellipse 74% 38% at 50% 104%, rgba(231, 183, 105, 0.30) 0%, rgba(9, 100, 81, 0.24) 44%, transparent 78%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
          {/* Interactive Touch-Reactive Particle Logo 05 Stage */}
          <div
            ref={mobileParticleSlotRef}
            className="relative mx-auto h-[230px] w-full max-w-[380px] sm:h-[290px]"
          >
            {reducedMotion ? (
              <div className="flex h-full items-center justify-center">
                <img
                  src={ATRIO_BRAND.assets.logoDarkCutout}
                  alt={`Símbolo oficial do ${ATRIO_BRAND.name} — Pombas em Aliança`}
                  width={220}
                  height={220}
                  className="h-[196px] w-[196px] object-contain drop-shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                />
              </div>
            ) : (
              <AtrioParticleCanvas
                layoutRef={mobileLayoutRef}
                materializeRef={mobileMaterializeRef}
              />
            )}
          </div>

          <div className="mx-auto mt-4 max-w-[540px] text-center">
            <p className="type-eyebrow text-gold">
              CAPÍTULO FINAL · {ATRIO_BRAND.name.toUpperCase()}
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,8.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.022em] text-ivory">
              Onde dois caminhos se reconhecem na{" "}
              <span className="italic text-gold">mesma direção.</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.64] text-secondary-dark">
              O {ATRIO_BRAND.name} está sendo preparado com responsabilidade
              técnica, cuidado pastoral e respeito integral à privacidade antes
              de abrir suas portas ao público.
            </p>

            {/* Transparent Pre-Launch Notice Card */}
            <div className="mt-6 rounded-[22px] border border-gold/30 bg-night-surface/84 p-5 text-left backdrop-blur-md">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/12 px-3 py-1 text-[10px] font-bold tracking-[0.07em] text-gold uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span>Em preparação · Sem lançamento público</span>
              </span>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ivory/84">
                Ainda não disponível na App Store nem no Google Play. Lista de
                espera desativada até a aprovação formal da infraestrutura e
                revisão jurídica LGPD — nenhum dado pessoal é coletado aqui.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-3.5">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] text-secondary-dark">
                  <KeyRound className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
                  <span>Zero coleta · Dados sintéticos</span>
                </span>
                <a
                  href="#aplicativo"
                  className="inline-flex h-9.5 items-center gap-1.5 rounded-full bg-mint px-4 text-[12.5px] font-bold text-ink"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rever telas</span>
                </a>
              </div>
            </div>
          </div>

          {/* Monumental Complete Brand Signature (Logo 05 + Átrio) */}
          <footer className="mt-14 pt-6">
            <div className="flex items-center justify-center gap-4 pb-8">
              <img
                src={ATRIO_BRAND.assets.logoDarkCutout}
                alt={`${ATRIO_BRAND.name} — Pombas em Aliança`}
                width={96}
                height={96}
                className="h-[62px] w-[62px] shrink-0 object-contain drop-shadow-[0_10px_26px_rgba(0,0,0,0.45)] sm:h-[82px] sm:w-[82px]"
              />
              <div>
                <span className="block font-editorial text-[clamp(3.1rem,13vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.03em] text-ivory">
                  {ATRIO_BRAND.name}
                </span>
                <span className="mt-1 block font-editorial text-[13px] italic text-gold sm:text-[15px]">
                  {ATRIO_BRAND.slogan}
                </span>
              </div>
            </div>

            <nav
              aria-label="Navegação do rodapé"
              className="grid grid-cols-2 gap-6 border-t border-ivory/12 pt-7"
            >
              {FOOTER_NAV.map((col) => (
                <div key={`m-${col.title}`}>
                  <p className="type-eyebrow text-gold">{col.title}</p>
                  <ul className="mt-2.5 space-y-1">
                    {col.links.map((link) => (
                      <li key={`m-${col.title}-${link.label}`}>
                        <a
                          href={link.href}
                          className="inline-flex min-h-[38px] items-center text-[14px] text-ivory/78 transition-colors hover:text-ivory"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-ivory/10 pt-5 text-[11.5px] text-secondary-dark/80 sm:flex-row sm:items-center">
              <p>
                © {new Date().getFullYear()} {ATRIO_BRAND.name}. Todos os
                direitos reservados.
              </p>
              <a
                href="#inicio"
                className="inline-flex items-center gap-1.5 text-ivory/82 hover:text-gold"
              >
                <span>Voltar ao início</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
