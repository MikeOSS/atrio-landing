"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Calendar,
  Church,
  Heart,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ensureGsapRegistered, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { VocareMark } from "@/components/brand/VocareMark";
import {
  SCROLL_CHAPTERS,
  SYNTHETIC_EVENTS,
  SYNTHETIC_PARISHES,
  SYNTHETIC_PRAYERS,
  SYNTHETIC_PROFILES,
} from "@/data/vocare-content";

/* ========================================================================== */
/* DESKTOP PINNED 5-CHAPTER CINEMATIC SCROLL-TELLING (lg+)                    */
/* ========================================================================== */

function ScrollTellingDesktop() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const horizonPathRef = useRef<SVGPathElement>(null);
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
      const nominal = 470;
      const available = vh - 320;
      const next = Math.min(1, Math.max(0.74, available / nominal));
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
        if (horizon) {
          const len = horizon.getTotalLength();
          gsap.set(horizon, { strokeDasharray: len, strokeDashoffset: len });
        }
        if (scrubberFillRef.current) {
          gsap.set(scrubberFillRef.current, { scaleX: 0 });
        }

        // Chapter layers
        const ch1 = stage.querySelector("[data-st-ch1]");
        const phoneShell = stage.querySelector("[data-st-phone]");
        const screenDiscover = stage.querySelector("[data-st-screen-discover]");
        const screenMatch = stage.querySelector("[data-st-screen-match]");
        const screenChat = stage.querySelector("[data-st-screen-chat]");
        const chatMsg1 = stage.querySelector("[data-st-msg='1']");
        const chatMsg2 = stage.querySelector("[data-st-msg='2']");
        const chatMsg3 = stage.querySelector("[data-st-msg='3']");
        const satLeft = stage.querySelector("[data-st-sat-left]");
        const satRight = stage.querySelector("[data-st-sat-right]");
        const matchAura = stage.querySelector("[data-st-match-aura]");
        const commPanel = stage.querySelector("[data-st-comm]");
        const commCards = stage.querySelectorAll("[data-st-comm-card]");
        const ch5 = stage.querySelector("[data-st-ch5]");
        const darkVeil = trigger.querySelector("[data-st-vespers-veil]");

        // Initial states
        gsap.set(ch1, { opacity: 1, y: 0, scale: 1 });
        gsap.set(phoneShell, { opacity: 0, y: 54, scale: 0.9, x: 0 });
        gsap.set(screenDiscover, { opacity: 1 });
        gsap.set(screenMatch, { opacity: 0, scale: 0.92 });
        gsap.set(screenChat, { opacity: 0, y: 12 });
        gsap.set([chatMsg1, chatMsg2, chatMsg3], { opacity: 0, y: 14 });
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
              let idx = 0;
              if (p >= 0.85) idx = 4;
              else if (p >= 0.63) idx = 3;
              else if (p >= 0.39) idx = 2;
              else if (p >= 0.17) idx = 1;
              setActiveIdx((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        stRef.current = tl.scrollTrigger ?? null;

        // Continuous golden thread & scrubber bar across 0 -> 10
        if (horizon) {
          tl.to(horizon, { strokeDashoffset: 0, duration: 10, ease: "none" }, 0);
        }
        if (scrubberFillRef.current) {
          tl.to(
            scrubberFillRef.current,
            { scaleX: 1, duration: 10, ease: "none" },
            0
          );
        }

        // ACT I -> II (1.3 -> 2.4): O chamado dissolves smoothly as Smartphone rises for O encontro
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

        // ACT II -> III (3.7 -> 6.0): Match celebration blooms -> Transitions into live Chat messages
        tl.to([satLeft, satRight], { opacity: 0, y: -14, duration: 0.55 }, 3.7)
          .to(screenDiscover, { opacity: 0, duration: 0.45 }, 3.85)
          .to(
            matchAura,
            { opacity: 1, scale: 1.06, duration: 0.65, ease: "power2.out" },
            3.95
          )
          .to(
            screenMatch,
            { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.2)" },
            4.0
          )
          // Match transitions gracefully into Chat inside the same smartphone
          .to(matchAura, { opacity: 0, scale: 1.15, duration: 0.5 }, 4.85)
          .to(screenMatch, { opacity: 0, y: -10, duration: 0.4 }, 4.9)
          .to(screenChat, { opacity: 1, y: 0, duration: 0.45 }, 5.05)
          .to(chatMsg1, { opacity: 1, y: 0, duration: 0.36 }, 5.2)
          .to(chatMsg2, { opacity: 1, y: 0, duration: 0.36 }, 5.48)
          .to(chatMsg3, { opacity: 1, y: 0, duration: 0.36 }, 5.75);

        // ACT III -> IV (6.2 -> 8.0): Phone glides left -> Community ecosystem unfolds right
        tl.to(
          phoneShell,
          { x: -248, scale: 0.93, duration: 0.95, ease: "power3.inOut" },
          6.2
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

        // ACT IV -> V (7.85 -> 10.0): Serene twilight transition to O propósito
        // Dark veil finishes reaching opacity 1 BEFORE Chapter V text turns ivory at p=0.85
        tl.to(phoneShell, { opacity: 0, x: -300, scale: 0.88, duration: 0.55 }, 7.85)
          .to(commPanel, { opacity: 0, x: 40, duration: 0.55 }, 7.85)
          .to(darkVeil, { opacity: 1, duration: 0.55, ease: "power2.out" }, 7.9)
          .to(
            ch5,
            { opacity: 1, y: 0, scale: 1, duration: 0.78, ease: "power3.out" },
            8.45
          );
      });

      return () => mm.revert();
    },
    { scope: triggerRef }
  );

  const isVespers = activeIdx === 4;

  useEffect(() => {
    window.dispatchEvent(new Event("vocare:header-refresh"));
  }, [isVespers]);

  if (reducedMotion) {
    return (
      <div className="hidden bg-ivory py-20 lg:block">
        <div className="mx-auto max-w-[1120px] space-y-8 px-8">
          <p className="type-eyebrow text-gold-ink">A JORNADA VOCARE</p>
          <div className="grid grid-cols-5 gap-4">
            {SCROLL_CHAPTERS.map((ch) => (
              <div
                key={ch.id}
                className="rounded-2xl border border-stone bg-alabaster p-5"
              >
                <p className="font-editorial text-2xl text-gold-ink">
                  {ch.numeral}
                </p>
                <h3 className="mt-2 font-editorial text-xl font-medium text-evergreen">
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
        className="paper-grain relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-ivory px-8 pb-6 pt-[86px] text-graphite"
      >
        {/* Soft sunrise warm halo on ivory */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 48% at 50% 42%, rgba(201, 166, 107, 0.14) 0%, rgba(245, 239, 228, 0) 74%)",
          }}
        />

        {/* Chapter V Deep Evergreen Sanctuary Veil (scroll-scrubbed opacity 0 -> 1) */}
        <div
          data-st-vespers-veil
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 35%, #1E473A 0%, #133128 52%, #0C201A 100%)",
          }}
        />

        {/* Continuous Golden Narrative Path Line */}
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
            <path
              d="M 0 60 C 260 18, 480 102, 720 60 C 960 18, 1180 102, 1440 60"
              stroke={isVespers ? "rgba(245,239,228,0.12)" : "rgba(25,61,50,0.1)"}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={horizonPathRef}
              d="M 0 60 C 260 18, 480 102, 720 60 C 960 18, 1180 102, 1440 60"
              stroke="#C9A66B"
              strokeWidth="1.75"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* TOP EDITORIAL NARRATIVE HEADER */}
        <div className="relative z-20 mx-auto flex w-full max-w-[840px] shrink-0 flex-col items-center text-center">
          <div
            className={`type-eyebrow inline-flex items-center gap-2.5 transition-colors duration-500 ${
              isVespers ? "text-gold-light" : "text-gold-ink"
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
              isVespers ? "text-ivory" : "text-evergreen"
            }`}
          >
            {chapter.headline}
          </h2>

          <p
            className={`mt-2.5 max-w-[60ch] text-balance text-[14.5px] leading-[1.6] transition-colors duration-500 xl:text-[15.5px] ${
              isVespers ? "text-ivory/80" : "text-muted"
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
              className="relative mx-auto flex h-[456px] w-full items-center justify-center"
            >
              {/* ========================================================== */}
              {/* LAYER 1 — CAPÍTULO I: O CHAMADO                            */}
              {/* ========================================================== */}
              <div
                data-st-ch1
                className="absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <div className="grid w-full max-w-[940px] grid-cols-12 items-center gap-8">
                  <div className="col-span-4 space-y-2 border-l border-gold/55 pl-5 text-left">
                    <p className="type-eyebrow text-gold-ink">DO LATIM</p>
                    <p className="font-editorial text-[2.2rem] italic leading-none text-evergreen">
                      vocāre
                    </p>
                    <p className="text-[13.5px] leading-[1.58] text-muted">
                      Chamar pelo nome. Um convite a relações que edificam,
                      longe da superficialidade.
                    </p>
                  </div>

                  <div className="col-span-4 flex flex-col items-center justify-center">
                    <div className="relative flex h-[230px] w-[190px] items-center justify-center rounded-t-full border border-gold/45 bg-alabaster/90 shadow-editorial">
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 rounded-t-full border border-evergreen/10"
                      />
                      <VocareMark
                        className="h-24 w-20"
                        strokeColor="#193D32"
                        accentColor="#C9A66B"
                      />
                    </div>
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
                        className="rounded-2xl border border-stone bg-alabaster/92 px-4 py-3"
                      >
                        <p className="text-[13.5px] font-semibold text-evergreen">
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

              {/* ========================================================== */}
              {/* LAYER 2 & 3 — SATELLITE AFFINITY CARDS (CAPÍTULO II)       */}
              {/* ========================================================== */}
              <div
                data-st-sat-left
                className="pointer-events-none absolute left-[6%] top-[24%] z-20 w-[238px] rounded-[20px] border border-stone bg-alabaster/96 p-4 shadow-editorial backdrop-blur-md xl:left-[10%]"
              >
                <div className="flex items-center gap-2 text-evergreen">
                  <Sparkles className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                  <span className="text-[11px] font-bold tracking-[0.06em] uppercase">
                    Afinidade explicável
                  </span>
                </div>
                <p className="font-editorial mt-2 text-[20px] leading-snug text-evergreen">
                  “Interesses em comum”
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Você entende por que cada perfil aparece — sem algoritmos
                  opacos nem jogos de vaidade.
                </p>
              </div>

              <div
                data-st-sat-right
                className="pointer-events-none absolute right-[6%] top-[44%] z-20 w-[244px] rounded-[20px] border border-stone bg-alabaster/96 p-4 shadow-editorial backdrop-blur-md xl:right-[10%]"
              >
                <div className="flex items-center gap-2 text-evergreen">
                  <BadgeCheck className="h-4 w-4 text-pine" aria-hidden="true" />
                  <span className="text-[11px] font-bold tracking-[0.06em] uppercase">
                    Identidade verificada
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-semibold text-graphite">
                  Proximidade aproximada · 6 km
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Coordenadas exatas jamais são expostas. Maioridade (18+) e
                  fotos revisadas antes da publicação.
                </p>
              </div>

              {/* ========================================================== */}
              {/* CENTRAL PROTAGONIST SMARTPHONE (CAPÍTULOS II, III & IV)    */}
              {/* ========================================================== */}
              <div
                data-st-phone
                className="relative z-30 will-change-transform"
              >
                {/* Golden Match Celebration Aura behind device */}
                <div
                  data-st-match-aura
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-12 -z-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(201, 166, 107, 0.42) 0%, rgba(25, 61, 50, 0.16) 52%, transparent 74%)",
                  }}
                />

                {/* Smartphone Hardware Bezel */}
                <div className="shadow-device relative flex h-[446px] w-[244px] flex-col rounded-[38px] border border-gold/30 bg-gradient-to-b from-[#243B33] via-[#132821] to-[#0B1914] p-[7px]">
                  <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[31px] bg-[#FCF9F2] text-[#122F33]">
                    {/* Status Bar */}
                    <div className="flex shrink-0 items-center justify-between bg-[#F7F5EB] px-4 pb-1 pt-2 text-[9.5px] font-semibold text-[#122F33] tabular-nums">
                      <span>9:41</span>
                      <span className="h-3.5 w-14 rounded-full bg-[#122F33]" />
                      <span className="text-[8.5px] text-[#4D6268]">5G</span>
                    </div>

                    {/* Dynamic Viewport Inside Smartphone */}
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                      {/* SUB-SCREEN A: DESCOBRIR (Chapter II) */}
                      <div
                        data-st-screen-discover
                        className="absolute inset-0 flex flex-col p-2.5"
                      >
                        <div className="mb-1.5 flex items-center justify-between px-0.5">
                          <span className="text-[12px] font-extrabold text-[#122F33]">
                            Namoro
                          </span>
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-[#096451] ring-1 ring-[#D9E3DA]">
                            <MapPin className="h-2.5 w-2.5" />
                            Campinas
                          </span>
                        </div>
                        <div className="relative flex flex-1 flex-col overflow-hidden rounded-[18px] border border-[#D9E3DA] bg-white">
                          <div className="relative h-[58%] w-full">
                            <Image
                              src={SYNTHETIC_PROFILES.clara.photo}
                              alt="Perfil sintético de Clara"
                              fill
                              sizes="240px"
                              className="object-cover object-top"
                            />
                            <span className="absolute bottom-2 left-2 rounded-full bg-[#122F33]/88 px-2 py-0.5 text-[8.5px] font-semibold text-[#FCF9F2]">
                              Interesses em comum
                            </span>
                          </div>
                          <div className="p-2.5">
                            <p className="flex items-center gap-1 text-[13.5px] font-extrabold text-[#122F33]">
                              <span>Clara, 27</span>
                              <BadgeCheck className="h-3.5 w-3.5 text-[#096451]" />
                            </p>
                            <p className="mt-1 line-clamp-2 text-[10px] leading-[1.4] text-[#4D6268]">
                              {SYNTHETIC_PROFILES.clara.bio}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {["Leitura", "Música sacra", "Café"].map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full bg-[#F0F3EC] px-2 py-0.5 text-[8.5px] font-semibold text-[#122F33]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* SUB-SCREEN B: MATCH CELEBRATION (Chapter III-A) */}
                      <div
                        data-st-screen-match
                        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#193D32] to-[#0F2720] px-4 text-center text-ivory"
                      >
                        <div className="relative flex items-center justify-center">
                          <div className="relative -mr-3 h-16 w-16 overflow-hidden rounded-full ring-2 ring-gold-light">
                            <Image
                              src={SYNTHETIC_PROFILES.rafael.photo}
                              alt="Rafael"
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          </div>
                          <div className="relative -ml-3 h-16 w-16 overflow-hidden rounded-full ring-2 ring-gold-light">
                            <Image
                              src={SYNTHETIC_PROFILES.clara.photo}
                              alt="Clara"
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          </div>
                          <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-gold text-vespers shadow-lg">
                            <Heart className="h-4 w-4 fill-current" />
                          </span>
                        </div>
                        <p className="type-eyebrow mt-5 text-gold-light">
                          NOVA CONEXÃO
                        </p>
                        <p className="font-editorial mt-1.5 text-[24px] leading-tight text-ivory">
                          O interesse é mútuo!
                        </p>
                        <p className="mt-2 text-[10.5px] leading-relaxed text-ivory/78">
                          Vocês compartilham valores e objetivos. Comece uma
                          conversa no seu ritmo.
                        </p>
                      </div>

                      {/* SUB-SCREEN C: PROGRESSIVE CHAT (Chapter III-B & IV) */}
                      <div
                        data-st-screen-chat
                        className="absolute inset-0 flex flex-col bg-[#FCF9F2]"
                      >
                        <div className="flex items-center gap-2 border-b border-[#D9E3DA] bg-[#F7F5EB] px-3 py-2">
                          <div className="relative h-7 w-7 overflow-hidden rounded-full">
                            <Image
                              src={SYNTHETIC_PROFILES.clara.photo}
                              alt="Clara"
                              fill
                              sizes="32px"
                              className="object-cover object-top"
                            />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-[#122F33]">
                              Clara
                            </p>
                            <p className="text-[8.5px] text-[#096451]">
                              Namoro · Identidade verificada
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-center gap-2.5 px-2.5 py-3">
                          <div
                            data-st-msg="1"
                            className="max-w-[86%] self-start rounded-[14px] rounded-tl-[4px] border border-[#D9E3DA] bg-white px-2.5 py-2 text-[10.5px] leading-[1.42] text-[#122F33]"
                          >
                            A paz, Rafael! Vi que você também lê Chesterton.
                            Qual livro tem inspirado sua semana?
                          </div>
                          <div
                            data-st-msg="2"
                            className="max-w-[86%] self-end rounded-[14px] rounded-tr-[4px] bg-[#096451] px-2.5 py-2 text-[10.5px] leading-[1.42] text-white"
                          >
                            A paz, Clara! Estou relendo Ortodoxia. Você vai ao
                            Café &amp; Leitura na Santa Cruz sábado?
                          </div>
                          <div
                            data-st-msg="3"
                            className="max-w-[86%] self-start rounded-[14px] rounded-tl-[4px] border border-[#D9E3DA] bg-white px-2.5 py-2 text-[10.5px] leading-[1.42] text-[#122F33]"
                          >
                            Vou sim! Nos encontramos lá depois da Missa.
                          </div>
                        </div>

                        <div className="border-t border-[#D9E3DA] bg-white px-2.5 py-2">
                          <div className="flex items-center justify-between rounded-full border border-[#D9E3DA] bg-[#F7F5EB] px-2.5 py-1 text-[9.5px] text-[#4D6268]">
                            <span>Conversa gratuita e protegida</span>
                            <ShieldCheck className="h-3 w-3 text-[#096451]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ========================================================== */}
              {/* LAYER 4 — CAPÍTULO IV: COMUNIDADE CONECTADA                */}
              {/* ========================================================== */}
              <div
                data-st-comm
                className="absolute right-[4%] z-20 flex w-[490px] flex-col gap-3.5 will-change-transform xl:right-[6%] xl:w-[530px]"
              >
                <div
                  data-st-comm-card
                  className="flex items-start gap-3.5 rounded-[22px] border border-stone bg-alabaster/96 p-4 shadow-editorial"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-evergreen text-gold-light">
                    <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                        Agenda de eventos
                      </p>
                      <span className="rounded-full bg-olive-soft px-2.5 py-0.5 text-[10.5px] font-semibold text-evergreen">
                        {SYNTHETIC_EVENTS[0].date}
                      </span>
                    </div>
                    <p className="mt-1 font-editorial text-[21px] font-medium leading-tight text-evergreen">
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
                    className="rounded-[22px] border border-stone bg-alabaster/96 p-4 shadow-editorial"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-olive-soft text-evergreen">
                      <Church className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-2.5 text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                      Paróquias &amp; Movimentos
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-evergreen">
                      {SYNTHETIC_PARISHES[1].name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {SYNTHETIC_PARISHES[1].note}
                    </p>
                  </div>

                  <div
                    data-st-comm-card
                    className="rounded-[22px] border border-gold/40 bg-[#FFFDF8] p-4 shadow-editorial"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-mist text-gold-ink">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-2.5 text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                      Mural de oração
                    </p>
                    <p className="font-app-serif mt-1 text-[12.5px] italic leading-[1.45] text-graphite">
                      “{SYNTHETIC_PRAYERS[0].text}”
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-evergreen">
                      Rezei · {SYNTHETIC_PRAYERS[0].initialCount} pessoas
                    </p>
                  </div>
                </div>
              </div>

              {/* ========================================================== */}
              {/* LAYER 5 — CAPÍTULO V: O PROPÓSITO                          */}
              {/* ========================================================== */}
              <div
                data-st-ch5
                className="absolute inset-0 flex flex-col items-center justify-center text-center will-change-transform"
              >
                <div className="relative flex h-[146px] w-[124px] items-center justify-center rounded-t-full border border-gold/45 bg-ivory/[0.04] backdrop-blur-sm">
                  <VocareMark
                    className="h-20 w-16"
                    strokeColor="#F5EFE4"
                    accentColor="#E2C58E"
                  />
                </div>
                <p className="font-editorial mt-6 max-w-[24ch] text-[30px] italic leading-[1.2] text-gold-light">
                  “Que o encontro seja início de caminho — nunca apenas um
                  instante passageiro.”
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <a
                    href="#aplicativo"
                    className="inline-flex h-11 items-center rounded-full bg-ivory px-6 text-[13.5px] font-medium text-evergreen transition-colors hover:bg-gold-mist"
                  >
                    Explorar todas as telas do aplicativo
                  </a>
                  <a
                    href="#proposito"
                    className="inline-flex h-11 items-center rounded-full border border-ivory/25 px-5 text-[13.5px] font-medium text-ivory/90 transition-colors hover:border-gold-light hover:text-gold-light"
                  >
                    Estágio do piloto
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
              isVespers ? "bg-ivory/15" : "bg-stone"
            }`}
          >
            <div
              ref={scrubberFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-evergreen via-gold to-gold-light"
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
                      : "hover:bg-evergreen/[0.05]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive
                        ? "bg-gold"
                        : isPassed
                          ? isVespers
                            ? "bg-ivory/60"
                            : "bg-evergreen/65"
                          : isVespers
                            ? "bg-ivory/20"
                            : "bg-stone-strong"
                    }`}
                  />
                  <span
                    className={`text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                      isActive
                        ? isVespers
                          ? "text-gold-light"
                          : "text-evergreen"
                        : isVespers
                          ? "text-ivory/55 group-hover:text-ivory/85"
                          : "text-muted group-hover:text-evergreen"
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

      {/* Screen-reader full narrative index */}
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
/* MOBILE SMOOTH EDITORIAL SCROLL-TELLING (< lg) — 320px to 430px Perfected   */
/* Zero sticky scroll traps, zero overflow, smooth golden vertical thread     */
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
      {/* Gentle gradient bridge out of the dark mobile Hero */}
      <div
        aria-hidden="true"
        className="h-14 w-full bg-gradient-to-b from-vespers to-ivory"
      />

      <div className="mx-auto max-w-[520px] px-5 pb-16 pt-4 sm:px-7">
        <div className="text-center">
          <p className="type-eyebrow text-gold-ink">A NARRATIVA VOCARE</p>
          <h2 className="type-chapter mt-2.5 text-evergreen">
            Cinco passos de um encontro verdadeiro.
          </h2>
        </div>

        {/* Continuous Vertical Golden Spine */}
        <div className="relative mt-10 space-y-12 before:pointer-events-none before:absolute before:bottom-8 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-gold/25 before:via-gold before:to-evergreen/30">
          {SCROLL_CHAPTERS.map((ch, idx) => (
            <article
              key={`mob-ch-${ch.id}`}
              data-mob-beat
              className="relative pl-10"
            >
              {/* Roman Numeral Medallion on the Spine */}
              <span className="absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-alabaster font-editorial text-[14px] font-semibold text-evergreen shadow-sm">
                {ch.numeral}
              </span>

              <p className="type-eyebrow text-gold-ink">
                CAPÍTULO {ch.numeral} · {ch.label}
              </p>
              <h3 className="type-subchapter mt-1.5 text-evergreen">
                {ch.headline}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.64] text-muted">
                {ch.description}
              </p>

              {/* Bespoke Compact Visual Artifact per Chapter */}
              <div className="mt-4">
                {idx === 0 && (
                  <div className="flex items-center gap-4 rounded-2xl border border-stone bg-alabaster p-4">
                    <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded-t-full border border-gold/45 bg-ivory">
                      <VocareMark
                        className="h-9 w-7"
                        strokeColor="#193D32"
                        accentColor="#C9A66B"
                      />
                    </div>
                    <div>
                      <p className="font-editorial text-[22px] italic leading-none text-evergreen">
                        vocāre
                      </p>
                      <p className="mt-1 text-[12.5px] text-muted">
                        Namoro verificado · Amizade · Comunidade
                      </p>
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  <div className="overflow-hidden rounded-[22px] border border-stone bg-alabaster shadow-editorial">
                    <div className="relative h-[220px] w-full">
                      <Image
                        src={SYNTHETIC_PROFILES.clara.photo}
                        alt="Perfil sintético de Clara"
                        fill
                        sizes="(max-width: 520px) 90vw, 440px"
                        className="object-cover object-top"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#122F33]/90 px-2.5 py-1 text-[10.5px] font-semibold text-ivory">
                        <Sparkles className="h-3 w-3 text-gold-light" />
                        Interesses em comum
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="flex items-center gap-1.5 text-[16px] font-bold text-evergreen">
                        <span>Clara, 27</span>
                        <BadgeCheck className="h-4 w-4 text-pine" />
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                        {SYNTHETIC_PROFILES.clara.bio}
                      </p>
                    </div>
                  </div>
                )}

                {idx === 2 && (
                  <div className="rounded-[22px] border border-gold/35 bg-evergreen p-4 text-ivory shadow-editorial">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-gold-light">
                          <Image
                            src={SYNTHETIC_PROFILES.rafael.photo}
                            alt="Rafael"
                            fill
                            sizes="48px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-gold-light">
                          <Image
                            src={SYNTHETIC_PROFILES.clara.photo}
                            alt="Clara"
                            fill
                            sizes="48px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="font-editorial text-[20px] leading-none text-gold-light">
                          O interesse é mútuo!
                        </p>
                        <p className="mt-0.5 text-[11px] text-ivory/75">
                          Conversa gratuita e protegida
                        </p>
                      </div>
                    </div>
                    <div className="mt-3.5 space-y-2">
                      <div className="rounded-2xl rounded-tl-sm bg-ivory/10 px-3 py-2 text-[12.5px] leading-relaxed text-ivory/95">
                        “A paz, Rafael! Vi que você também lê Chesterton. Qual
                        livro tem inspirado sua semana?”
                      </div>
                      <div className="ml-6 rounded-2xl rounded-tr-sm bg-gold/22 px-3 py-2 text-[12.5px] leading-relaxed text-ivory">
                        “A paz, Clara! Estou relendo Ortodoxia. Nos vemos na
                        leitura orante de sábado?”
                      </div>
                    </div>
                  </div>
                )}

                {idx === 3 && (
                  <div className="space-y-2.5">
                    <div className="rounded-2xl border border-stone bg-alabaster p-3.5">
                      <p className="text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                        Evento · {SYNTHETIC_EVENTS[0].date}
                      </p>
                      <p className="mt-1 font-editorial text-[19px] text-evergreen">
                        {SYNTHETIC_EVENTS[0].title}
                      </p>
                      <p className="text-[12px] text-muted">
                        {SYNTHETIC_EVENTS[0].venue}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-gold/35 bg-[#FFFDF8] p-3.5">
                      <p className="text-[10.5px] font-bold tracking-[0.08em] text-gold-ink uppercase">
                        Mural de oração · Anônimo
                      </p>
                      <p className="font-app-serif mt-1 text-[13px] italic text-graphite">
                        “{SYNTHETIC_PRAYERS[0].text}”
                      </p>
                    </div>
                  </div>
                )}

                {idx === 4 && (
                  <div className="rounded-2xl border border-evergreen/20 bg-evergreen px-4 py-4 text-ivory">
                    <p className="font-editorial text-[21px] italic leading-snug text-gold-light">
                      “Amor com propósito, construído com cuidado antes de
                      qualquer pressa.”
                    </p>
                    <p className="mt-2 text-[12px] text-ivory/75">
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
    <section id="jornada" aria-label="Narrativa em cinco capítulos do Vocare">
      <ScrollTellingDesktop />
      <ScrollTellingMobile />
    </section>
  );
}
