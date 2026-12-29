"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Calendar,
  Church,
  Heart,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { ensureGsapRegistered, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { AtrioSymbol } from "@/components/brand/AtrioBrand";
import { RealisticPhoneMockup } from "@/components/app-preview/RealisticPhoneMockup";
import { ATRIO_BRAND } from "@/config/brand";
import {
  SCROLL_CHAPTERS,
  SYNTHETIC_EVENTS,
  SYNTHETIC_PARISHES,
  SYNTHETIC_PRAYERS,
  SYNTHETIC_PROFILES,
} from "@/data/atrio-content";

/* ========================================================================== */
/* DESKTOP PINNED 5-CHAPTER CINEMATIC SCROLL-TELLING (lg+)                    */
/* ========================================================================== */

function ScrollTellingDesktop() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const horizonPathRef = useRef<SVGPathElement>(null);
  const horizonClipRef = useRef<SVGRectElement>(null);
  const horizonTipRef = useRef<SVGGElement>(null);
  const scrubberFillRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    const computeScale = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      if (vw < 1024) {
        setStageScale(1);
        return;
      }
      const nominal = 496;
      const available = vh - 310;
      const next = Math.min(1, Math.max(0.72, available / nominal));
      setStageScale(Number(next.toFixed(3)));
    };
    computeScale();
    window.addEventListener("resize", computeScale, { passive: true });
    return () => window.removeEventListener("resize", computeScale);
  }, []);

  const jumpToChapter = useCallback((anchorProgress: number) => {
    const st = stRef.current;
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * anchorProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const trigger = triggerRef.current;
      const stage = stageRef.current;
      if (!trigger || !stage) return;

      const isReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (isReduced) {
        setReducedMotion(true);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const horizon = horizonPathRef.current;
        const horizonClip = horizonClipRef.current;
        const horizonTip = horizonTipRef.current;
        const pathTotalLen = horizon ? horizon.getTotalLength() : 0;

        if (horizonClip) {
          horizonClip.setAttribute("width", "0");
        }
        if (horizonTip) {
          horizonTip.setAttribute("opacity", "0");
        }
        if (scrubberFillRef.current) {
          gsap.set(scrubberFillRef.current, { scaleX: 0 });
        }

        const ch1 = stage.querySelector("[data-st-ch1]");
        const phoneShell = stage.querySelector("[data-st-phone]");
        const screenDiscover = stage.querySelector("[data-st-screen-discover]");
        const screenMatch = stage.querySelector("[data-st-screen-match]");
        const screenChat = stage.querySelector("[data-st-screen-chat]");
        const screenComm = stage.querySelector("[data-st-screen-comm]");
        const satLeft = stage.querySelector("[data-st-sat-left]");
        const satRight = stage.querySelector("[data-st-sat-right]");
        const matchAura = stage.querySelector("[data-st-match-aura]");
        const commPanel = stage.querySelector("[data-st-comm]");
        const commCards = stage.querySelectorAll("[data-st-comm-card]");
        const ch5 = stage.querySelector("[data-st-ch5]");
        const darkVeil = trigger.querySelector("[data-st-vespers-veil]");

        gsap.set(ch1, { opacity: 1, y: 0, scale: 1 });
        gsap.set(phoneShell, { opacity: 0, y: 54, scale: 0.9, x: 0 });
        gsap.set(screenDiscover, { opacity: 1 });
        gsap.set(screenMatch, { opacity: 0, scale: 0.94 });
        gsap.set(screenChat, { opacity: 0, scale: 1.02 });
        gsap.set(screenComm, { opacity: 0, scale: 1.02 });
        gsap.set(satLeft, { opacity: 0, x: 36, scale: 0.94 });
        gsap.set(satRight, { opacity: 0, x: -36, scale: 0.94 });
        gsap.set(matchAura, { opacity: 0, scale: 0.72 });
        gsap.set(commPanel, { opacity: 0, x: 48 });
        gsap.set(commCards, { opacity: 0, y: 20, scale: 0.96 });
        gsap.set(ch5, { opacity: 0, y: 26, scale: 0.95 });
        gsap.set(darkVeil, { opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "+=340%",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              stRef.current = self;
              const p = self.progress;

              // Exact left-to-right progressive golden horizon fill (0 -> 1440)
              if (horizonClip) {
                horizonClip.setAttribute("width", (p * 1440).toFixed(2));
              }
              if (horizon && horizonTip && pathTotalLen > 0) {
                const pt = horizon.getPointAtLength(
                  Math.max(0, Math.min(1, p)) * pathTotalLen
                );
                horizonTip.setAttribute(
                  "transform",
                  `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
                );
                const tipOpacity =
                  p > 0.006 && p < 0.995
                    ? Math.min(1, p * 22, (1 - p) * 22)
                    : 0;
                horizonTip.setAttribute("opacity", tipOpacity.toFixed(3));
              }

              let idx = 0;
              if (p >= 0.835) idx = 4;
              else if (p >= 0.63) idx = 3;
              else if (p >= 0.39) idx = 2;
              else if (p >= 0.17) idx = 1;
              setActiveIdx((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        stRef.current = tl.scrollTrigger ?? null;

        if (scrubberFillRef.current) {
          tl.to(
            scrubberFillRef.current,
            { scaleX: 1, duration: 10, ease: "none" },
            0
          );
        }

        // ACT I -> II
        tl.to(ch1, { opacity: 0, y: -24, scale: 0.96, duration: 0.85 }, 1.35)
          .to(
            phoneShell,
            { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "power3.out" },
            1.75
          )
          .to(
            satLeft,
            { opacity: 1, x: 0, scale: 1, duration: 0.72, ease: "power3.out" },
            2.2
          )
          .to(
            satRight,
            { opacity: 1, x: 0, scale: 1, duration: 0.72, ease: "power3.out" },
            2.38
          );

        // ACT II -> III (Real Descobrir -> Poetic Match Beat -> Real Chat Capture)
        tl.to([satLeft, satRight], { opacity: 0, y: -14, duration: 0.55 }, 3.7)
          .to(screenDiscover, { opacity: 0, duration: 0.45 }, 3.85)
          .to(
            matchAura,
            { opacity: 1, scale: 1.06, duration: 0.65, ease: "power2.out" },
            3.95
          )
          .to(
            screenMatch,
            { opacity: 1, scale: 1, duration: 0.52, ease: "back.out(1.2)" },
            4.0
          )
          .to(matchAura, { opacity: 0, scale: 1.15, duration: 0.48 }, 4.8)
          .to(screenMatch, { opacity: 0, duration: 0.4 }, 4.85)
          .to(
            screenChat,
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
            4.98
          );

        // ACT III -> IV (Phone glides left & cross-fades to real Comunidade capture)
        tl.to(
          phoneShell,
          { x: -248, scale: 0.95, duration: 0.95, ease: "power3.inOut" },
          6.2
        )
          .to(screenChat, { opacity: 0, duration: 0.45 }, 6.32)
          .to(
            screenComm,
            { opacity: 1, scale: 1, duration: 0.52, ease: "power2.out" },
            6.45
          )
          .to(
            commPanel,
            { opacity: 1, x: 0, duration: 0.78, ease: "power3.out" },
            6.5
          )
          .to(
            commCards,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.58,
              stagger: 0.14,
              ease: "power3.out",
            },
            6.62
          );

        // ACT IV -> V (Night Petrol veil begins cleanly right before Chapter V text turns ivory at p=0.835)
        tl.to(phoneShell, { opacity: 0, x: -300, scale: 0.88, duration: 0.45 }, 8.0)
          .to(commPanel, { opacity: 0, x: 40, duration: 0.45 }, 8.0)
          .to(darkVeil, { opacity: 1, duration: 0.45, ease: "power2.out" }, 8.1)
          .to(
            ch5,
            { opacity: 1, y: 0, scale: 1, duration: 0.78, ease: "power3.out" },
            8.5
          );
      });

      return () => mm.revert();
    },
    { scope: triggerRef }
  );

  const isVespers = activeIdx === 4;

  useEffect(() => {
    window.dispatchEvent(new Event("atrio:header-refresh"));
  }, [isVespers]);

  if (reducedMotion) {
    return (
      <div className="hidden bg-ivory py-20 lg:block">
        <div className="mx-auto max-w-[1120px] space-y-8 px-8">
          <p className="type-eyebrow text-gold-ink">
            A JORNADA {ATRIO_BRAND.name.toUpperCase()}
          </p>
          <div className="grid grid-cols-5 gap-4">
            {SCROLL_CHAPTERS.map((ch) => (
              <div
                key={ch.id}
                className="rounded-2xl border border-divider bg-surface p-5"
              >
                <p className="font-editorial text-2xl text-gold-ink">
                  {ch.numeral}
                </p>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-ink">
                  {ch.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {ch.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const chapter = SCROLL_CHAPTERS[activeIdx];

  return (
    <div ref={triggerRef} className="relative hidden lg:block">
      <div
        data-header-dark={isVespers ? "true" : undefined}
        className="paper-grain relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-ivory px-8 pb-6 pt-[86px] text-ink"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 48% at 50% 42%, rgba(231, 183, 105, 0.14) 0%, rgba(255, 252, 246, 0) 74%)",
          }}
        />

        {/* Chapter V Official Pine Deep -> Night Petrol Veil */}
        <div
          data-st-vespers-veil
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 30%, #096451 0%, #073D36 42%, #0B202A 100%)",
          }}
        />

        {/* Continuous Liturgical Gold Narrative Path Line — Fills Left -> Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[55%] z-[1] -translate-y-1/2"
        >
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
            className="h-[110px] w-full overflow-visible"
          >
            <defs>
              <clipPath id="atrio-horizon-reveal-clip">
                <rect
                  ref={horizonClipRef}
                  x="0"
                  y="-20"
                  width="0"
                  height="160"
                />
              </clipPath>
              <linearGradient
                id="atrio-horizon-gold-grad"
                x1="0"
                y1="60"
                x2="1440"
                y2="60"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#CA852C" />
                <stop offset="50%" stopColor="#E7B769" />
                <stop offset="100%" stopColor="#F4D392" />
              </linearGradient>
            </defs>
            {/* Base subtle un-filled track */}
            <path
              d="M 0 60 C 260 18, 480 102, 720 60 C 960 18, 1180 102, 1440 60"
              stroke={
                isVespers ? "rgba(255,252,246,0.14)" : "rgba(18,47,51,0.11)"
              }
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Progressively filled Liturgical Gold wave (0 -> 1440 left to right) */}
            <path
              ref={horizonPathRef}
              d="M 0 60 C 260 18, 480 102, 720 60 C 960 18, 1180 102, 1440 60"
              stroke="url(#atrio-horizon-gold-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              clipPath="url(#atrio-horizon-reveal-clip)"
            />
            {/* Subtle luminous leading spark at the exact front tip */}
            <g ref={horizonTipRef} opacity="0">
              <circle r="8" fill="#E7B769" fillOpacity="0.28" />
              <circle r="3.4" fill="#F4D392" />
            </g>
          </svg>
        </div>

        {/* TOP EDITORIAL NARRATIVE HEADER */}
        <div className="relative z-20 mx-auto flex w-full max-w-[840px] shrink-0 flex-col items-center text-center">
          <div
            className={`type-eyebrow inline-flex items-center gap-2.5 transition-colors duration-500 ${
              isVespers ? "text-gold" : "text-gold-ink"
            }`}
          >
            <span>CAPÍTULO {chapter.numeral} DE V</span>
            <span className="opacity-40" aria-hidden="true">
              ·
            </span>
            <span>{chapter.label}</span>
          </div>

          <h2
            key={chapter.id}
            className={`type-chapter mt-2.5 transition-colors duration-500 ${
              isVespers ? "text-ivory" : "text-ink"
            }`}
          >
            {chapter.headline}
          </h2>

          <p
            className={`mt-2.5 max-w-[60ch] text-balance text-[14.5px] leading-[1.6] transition-colors duration-500 xl:text-[15.5px] ${
              isVespers ? "text-secondary-dark" : "text-muted"
            }`}
          >
            {chapter.description}
          </p>
        </div>

        {/* CENTER CINEMATOGRAPHIC STAGE */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center py-2">
          <div
            style={{
              transform: stageScale < 1 ? `scale(${stageScale})` : undefined,
              transformOrigin: "center center",
            }}
            className="w-full max-w-[1160px]"
          >
            <div
              ref={stageRef}
              className="relative mx-auto flex h-[480px] w-full items-center justify-center"
            >
              {/* LAYER 1 — CAPÍTULO I: O CHAMADO (Official Logo 05 Medallion) */}
              <div
                data-st-ch1
                className="absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <div className="grid w-full max-w-[940px] grid-cols-12 items-center gap-8">
                  <div className="col-span-4 space-y-2 border-l-2 border-gold pl-5 text-left">
                    <p className="type-eyebrow text-gold-ink">O SIGNIFICADO</p>
                    <p className="font-editorial text-[2.25rem] font-semibold leading-none text-pine-deep">
                      {ATRIO_BRAND.name}
                    </p>
                    <p className="text-[13.5px] leading-[1.6] text-muted">
                      O pátio diante da igreja onde a conversa depois da Missa
                      aproxima corações e faz nascer amizades e famílias.
                    </p>
                  </div>

                  <div className="col-span-4 flex flex-col items-center justify-center">
                    <AtrioSymbol
                      variant="medallion"
                      className="h-[196px] w-[196px] ring-2 ring-gold/45 shadow-[0_24px_52px_-16px_rgba(7,61,54,0.28)]"
                      size={220}
                      alt={`${ATRIO_BRAND.name} — Pombas em Aliança`}
                    />
                  </div>

                  <div className="col-span-4 space-y-3 text-left">
                    {[
                      {
                        title: "Namoro com propósito",
                        desc: "Identidade verificada e afinidades claras.",
                      },
                      {
                        title: "Amizades autênticas",
                        desc: "Pessoas que partilham valores e cotidiano.",
                      },
                      {
                        title: "Comunidade viva",
                        desc: "Paróquias, eventos e oração no mesmo espaço.",
                      },
                    ].map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-[20px] border border-divider bg-surface px-4 py-3"
                      >
                        <p className="text-[13.5px] font-bold text-ink">
                          {pillar.title}
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* SATELLITE AFFINITY CARDS (CAPÍTULO II) */}
              <div
                data-st-sat-left
                className="pointer-events-none absolute left-[6%] top-[24%] z-20 w-[238px] rounded-[22px] border border-divider bg-surface p-4 shadow-editorial xl:left-[10%]"
              >
                <div className="flex items-center gap-2 text-pine-deep">
                  <Sparkles
                    className="h-4 w-4 text-gold-ink"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold tracking-[0.06em] uppercase">
                    Afinidade explicável
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[20px] font-semibold leading-snug text-ink">
                  “Interesses em comum”
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Você entende por que cada perfil aparece — sem algoritmos
                  opacos nem jogos de vaidade.
                </p>
              </div>

              <div
                data-st-sat-right
                className="pointer-events-none absolute right-[6%] top-[44%] z-20 w-[244px] rounded-[22px] border border-divider bg-surface p-4 shadow-editorial xl:right-[10%]"
              >
                <div className="flex items-center gap-2 text-pine">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-bold tracking-[0.06em] uppercase">
                    Identidade verificada
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-bold text-ink">
                  Proximidade aproximada · 6 km
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Coordenadas exatas jamais são expostas. Maioridade (18+) e
                  fotos revisadas antes da publicação.
                </p>
              </div>

              {/* CENTRAL PROTAGONIST SMARTPHONE — Real 3x Retina Flutter Captures */}
              <div
                data-st-phone
                className="relative z-30 will-change-transform"
              >
                <div
                  data-st-match-aura
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-12 -z-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(204, 100, 71, 0.34) 0%, rgba(231, 183, 105, 0.28) 46%, transparent 74%)",
                  }}
                />

                <RealisticPhoneMockup size="stage" surface="light">
                  {/* SUB-SCREEN A: REAL FLUTTER DESCOBRIR CAPTURE */}
                  <div
                    data-st-screen-discover
                    className="absolute inset-0 bg-[#FFFCF6]"
                  >
                    <Image
                      src={ATRIO_BRAND.assets.screens.descobrir}
                      alt="Captura real da tela de descoberta de perfis do aplicativo Átrio com dados sintéticos"
                      fill
                      sizes="260px"
                      quality={95}
                      className="object-cover object-top"
                    />
                  </div>

                  {/* SUB-SCREEN B: SERENE MATCH TRANSITION BEAT */}
                  <div
                    data-st-screen-match
                    className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#073D36] to-[#0B202A] px-4 text-center text-ivory"
                  >
                    <div className="relative flex items-center justify-center">
                      <div className="relative -mr-3 h-14 w-14 overflow-hidden rounded-full ring-2 ring-gold">
                        <Image
                          src={SYNTHETIC_PROFILES.rafael.photo}
                          alt="Rafael"
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="relative -ml-3 h-14 w-14 overflow-hidden rounded-full ring-2 ring-gold">
                        <Image
                          src={SYNTHETIC_PROFILES.clara.photo}
                          alt="Clara"
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-ivory shadow-lg">
                        <Heart className="h-3.5 w-3.5 fill-current" />
                      </span>
                    </div>
                    <p className="type-eyebrow mt-5 text-gold">
                      NOVA CONEXÃO
                    </p>
                    <p className="font-editorial mt-1.5 text-[21px] font-semibold leading-tight text-ivory">
                      O interesse é mútuo!
                    </p>
                    <p className="mt-2 text-[10px] leading-relaxed text-secondary-dark">
                      Vocês compartilham valores e objetivos. Comece uma
                      conversa no seu ritmo.
                    </p>
                  </div>

                  {/* SUB-SCREEN C: REAL FLUTTER CHAT CAPTURE */}
                  <div
                    data-st-screen-chat
                    className="absolute inset-0 bg-[#FFFCF6]"
                  >
                    <Image
                      src={ATRIO_BRAND.assets.screens.chat}
                      alt="Captura real da tela de conversa do aplicativo Átrio entre perfis sintéticos"
                      fill
                      sizes="260px"
                      quality={95}
                      className="object-cover object-top"
                    />
                  </div>

                  {/* SUB-SCREEN D: REAL FLUTTER COMUNIDADE CAPTURE */}
                  <div
                    data-st-screen-comm
                    className="absolute inset-0 bg-[#FFFCF6]"
                  >
                    <Image
                      src={ATRIO_BRAND.assets.screens.comunidade}
                      alt="Captura real da tela Comunidade do aplicativo Átrio exibindo agenda de eventos paroquiais sintéticos"
                      fill
                      sizes="260px"
                      quality={95}
                      className="object-cover object-top"
                    />
                  </div>
                </RealisticPhoneMockup>
              </div>

              {/* LAYER 4 — CAPÍTULO IV: COMUNIDADE CONECTADA */}
              <div
                data-st-comm
                className="absolute right-[4%] z-20 flex w-[490px] flex-col gap-3.5 will-change-transform xl:right-[6%] xl:w-[530px]"
              >
                <div
                  data-st-comm-card
                  className="flex items-start gap-3.5 rounded-[22px] border border-divider bg-surface p-4 shadow-editorial"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pine text-ivory">
                    <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                        Agenda de eventos
                      </p>
                      <span className="rounded-full bg-pine-soft px-2.5 py-0.5 text-[10.5px] font-bold text-pine-deep">
                        {SYNTHETIC_EVENTS[0].date}
                      </span>
                    </div>
                    <p className="mt-1 font-editorial text-[20px] font-semibold leading-tight text-ink">
                      {SYNTHETIC_EVENTS[0].title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      {SYNTHETIC_EVENTS[0].venue}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div
                    data-st-comm-card
                    className="rounded-[22px] border border-divider bg-surface p-4 shadow-editorial"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-pine-soft text-pine">
                      <Church className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-2.5 text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                      Paróquias &amp; Movimentos
                    </p>
                    <p className="mt-1 text-[14px] font-bold text-ink">
                      {SYNTHETIC_PARISHES[1].name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {SYNTHETIC_PARISHES[1].note}
                    </p>
                  </div>

                  <div
                    data-st-comm-card
                    className="rounded-[22px] border border-gold/45 bg-ivory-warm p-4 shadow-editorial"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold/22 text-gold-ink">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-2.5 text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                      Mural de oração
                    </p>
                    <p className="font-editorial mt-1 text-[12.5px] italic leading-[1.48] text-ink">
                      “{SYNTHETIC_PRAYERS[0].text}”
                    </p>
                    <p className="mt-2 text-[11px] font-bold text-pine">
                      Rezei · {SYNTHETIC_PRAYERS[0].initialCount} pessoas
                    </p>
                  </div>
                </div>
              </div>

              {/* LAYER 5 — CAPÍTULO V: O PROPÓSITO (Official Logo 05 Dark Cutout) */}
              <div
                data-st-ch5
                className="absolute inset-0 flex flex-col items-center justify-center text-center will-change-transform"
              >
                <AtrioSymbol
                  variant="dark-cutout"
                  className="h-[132px] w-[132px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                  size={160}
                  alt={`${ATRIO_BRAND.name} — Pombas em Aliança`}
                />
                <p className="font-editorial mt-5 max-w-[26ch] text-[27px] italic leading-[1.24] text-gold">
                  “Que o encontro seja início de caminho — nunca apenas um
                  instante passageiro.”
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <a
                    href="#aplicativo"
                    className="inline-flex h-11 items-center rounded-full bg-mint px-6 text-[13.5px] font-bold text-ink transition-colors hover:bg-ivory"
                  >
                    Explorar todas as telas do aplicativo
                  </a>
                  <a
                    href="#download"
                    className="inline-flex h-11 items-center rounded-full border border-ivory/25 px-5 text-[13.5px] font-semibold text-ivory/90 transition-colors hover:border-gold hover:text-gold"
                  >
                    Download do aplicativo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM INTERACTIVE 5-CHAPTER SCRUBBER */}
        <div className="relative z-20 mx-auto w-full max-w-[1040px] shrink-0">
          <div
            className={`relative h-[2px] w-full overflow-hidden rounded-full ${
              isVespers ? "bg-ivory/15" : "bg-divider"
            }`}
          >
            <div
              ref={scrubberFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-pine via-gold to-mint"
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            {SCROLL_CHAPTERS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToChapter(item.anchorProgress)}
                  className={`group inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-left transition-colors ${
                    isVespers
                      ? "hover:bg-ivory/[0.08]"
                      : "hover:bg-pine/[0.06]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive
                        ? isVespers
                          ? "bg-mint"
                          : "bg-pine"
                        : isPassed
                          ? "bg-gold"
                          : isVespers
                            ? "bg-ivory/22"
                            : "bg-outline/45"
                    }`}
                  />
                  <span
                    className={`text-[11px] font-bold tracking-[0.08em] uppercase transition-colors ${
                      isActive
                        ? isVespers
                          ? "text-gold"
                          : "text-pine-deep"
                        : isVespers
                          ? "text-secondary-dark/70 group-hover:text-ivory"
                          : "text-muted group-hover:text-pine-deep"
                    }`}
                  >
                    {item.numeral} · {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sr-only">
        {SCROLL_CHAPTERS.map((ch) => (
          <article key={`sr-${ch.id}`}>
            <h3>
              Capítulo {ch.numeral} — {ch.label}: {ch.headline}
            </h3>
            <p>{ch.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* MOBILE SMOOTH EDITORIAL SCROLL-TELLING (< lg)                              */
/* ========================================================================== */

function ScrollTellingMobile() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = rootRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const beats = root.querySelectorAll<HTMLElement>("[data-mob-beat]");
      beats.forEach((beat) => {
        gsap.fromTo(
          beat,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: beat,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="paper-grain relative bg-ivory lg:hidden">
      <div
        aria-hidden="true"
        className="h-14 w-full bg-gradient-to-b from-night to-ivory"
      />

      <div className="mx-auto max-w-[520px] px-5 pb-16 pt-4 sm:px-7">
        <div className="text-center">
          <p className="type-eyebrow text-gold-ink">
            A NARRATIVA {ATRIO_BRAND.name.toUpperCase()}
          </p>
          <h2 className="type-chapter mt-2.5 text-ink">
            Cinco passos de um encontro verdadeiro.
          </h2>
        </div>

        <div className="relative mt-10 space-y-12 before:pointer-events-none before:absolute before:bottom-8 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-gold/25 before:via-gold before:to-pine/35">
          {SCROLL_CHAPTERS.map((ch, idx) => (
            <article
              key={`mob-ch-${ch.id}`}
              data-mob-beat
              className="relative pl-10"
            >
              <span className="absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold/65 bg-surface font-editorial text-[14px] font-semibold text-pine-deep shadow-sm">
                {ch.numeral}
              </span>

              <p className="type-eyebrow text-gold-ink">
                CAPÍTULO {ch.numeral} · {ch.label}
              </p>
              <h3 className="type-subchapter mt-1.5 text-ink">
                {ch.headline}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.64] text-muted">
                {ch.description}
              </p>

              <div className="mt-4">
                {idx === 0 && (
                  <div className="flex items-center gap-4 rounded-[22px] border border-divider bg-surface p-4">
                    <AtrioSymbol
                      variant="medallion"
                      className="h-14 w-14"
                      size={72}
                    />
                    <div>
                      <p className="font-editorial text-[21px] font-semibold leading-none text-pine-deep">
                        {ATRIO_BRAND.name}
                      </p>
                      <p className="mt-1 text-[12.5px] text-muted">
                        Namoro verificado · Amizade · Comunidade
                      </p>
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  <div className="flex flex-col items-center rounded-[24px] border border-divider bg-gradient-to-b from-ivory-warm to-surface px-4 py-5 shadow-editorial">
                    <RealisticPhoneMockup
                      src={ATRIO_BRAND.assets.screens.descobrir}
                      alt="Captura real da tela de descoberta de perfis do aplicativo Átrio com dados sintéticos"
                      size="carousel"
                      surface="light"
                    />
                    <p className="mt-3 text-center text-[11px] font-medium text-muted">
                      Tela real de descoberta · Dados sintéticos
                    </p>
                  </div>
                )}

                {idx === 2 && (
                  <div className="flex flex-col items-center rounded-[24px] border border-divider bg-gradient-to-b from-ivory-warm to-surface px-4 py-5 shadow-editorial">
                    <RealisticPhoneMockup
                      src={ATRIO_BRAND.assets.screens.chat}
                      alt="Captura real da tela de conversa do aplicativo Átrio entre perfis sintéticos"
                      size="carousel"
                      surface="light"
                    />
                    <p className="mt-3 text-center text-[11px] font-medium text-muted">
                      Conversa real no aplicativo · Dados sintéticos
                    </p>
                  </div>
                )}

                {idx === 3 && (
                  <div className="flex flex-col items-center rounded-[24px] border border-divider bg-gradient-to-b from-ivory-warm to-surface px-4 py-5 shadow-editorial">
                    <RealisticPhoneMockup
                      src={ATRIO_BRAND.assets.screens.comunidade}
                      alt="Captura real da aba Comunidade do aplicativo Átrio com eventos sintéticos"
                      size="carousel"
                      surface="light"
                    />
                    <p className="mt-3 text-center text-[11px] font-medium text-muted">
                      Agenda real da comunidade · Dados sintéticos
                    </p>
                  </div>
                )}

                {idx === 4 && (
                  <div className="rounded-[20px] border border-pine-deep/20 bg-gradient-to-br from-pine-deep to-night px-4 py-4 text-ivory">
                    <p className="font-editorial text-[19px] italic leading-snug text-gold">
                      “Amor com propósito, construído com cuidado antes de
                      qualquer pressa.”
                    </p>
                    <p className="mt-2 text-[12px] text-secondary-dark">
                      {ch.poeticNote}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScrollTellingSection() {
  return (
    <section
      id="jornada"
      aria-label={`Narrativa em cinco capítulos do ${ATRIO_BRAND.name}`}
    >
      <ScrollTellingDesktop />
      <ScrollTellingMobile />
    </section>
  );
}
