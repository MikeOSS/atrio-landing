"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Church,
  Compass,
  Heart,
  MessageCircle,
  User,
} from "lucide-react";
import { ensureGsapRegistered, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { APP_FEATURES, type AppFeatureId } from "@/data/vocare-content";
import {
  CommunityPhoneScreen,
  ConversationsPhoneScreen,
  DiscoverPhoneScreen,
  MatchesPhoneScreen,
  ProfilePhoneScreen,
  VocarePhoneFrame,
} from "@/components/app-preview/VocarePhoneScreens";

const FEATURE_ICONS: Record<AppFeatureId, typeof Compass> = {
  descobrir: Compass,
  matches: Heart,
  conversas: MessageCircle,
  comunidade: Church,
  perfil: User,
};

function renderScreen(id: AppFeatureId) {
  switch (id) {
    case "descobrir":
      return <DiscoverPhoneScreen />;
    case "matches":
      return <MatchesPhoneScreen />;
    case "conversas":
      return <ConversationsPhoneScreen />;
    case "comunidade":
      return <CommunityPhoneScreen />;
    case "perfil":
      return <ProfilePhoneScreen />;
  }
}

export function AppShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const screenWrapRef = useRef<HTMLDivElement>(null);

  // Mobile horizontal peek carousel refs
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = APP_FEATURES[activeIndex];

  // Smooth screen transition on desktop when switching feature
  useEffect(() => {
    const el = screenWrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gsap = ensureGsapRegistered();
    const anim = gsap.fromTo(
      el,
      { opacity: 0.25, y: 10, scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.36,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
    return () => {
      anim.kill();
    };
  }, [activeIndex]);

  // Mobile peek carousel: real-time physical drag depth & active card tracking
  const updateCarouselDepth = useCallback(() => {
    const track = carouselRef.current;
    if (!track || window.innerWidth >= 1024) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const center = track.scrollLeft + track.clientWidth / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = cardCenter - center;
      const absDist = Math.abs(dist);

      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }

      if (!reduced) {
        const norm = Math.min(1, absDist / Math.max(1, card.offsetWidth * 0.95));
        const scale = 1 - norm * 0.085;
        const opacity = 1 - norm * 0.38;
        const translateY = norm * 8;
        card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      } else {
        card.style.transform = "";
        card.style.opacity = "1";
      }
    });

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }, []);

  const scrollCarouselTo = useCallback((idx: number) => {
    const safeIdx = Math.max(0, Math.min(APP_FEATURES.length - 1, idx));
    setActiveIndex(safeIdx);
    const track = carouselRef.current;
    const card = cardRefs.current[safeIdx];
    if (!track || !card) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateCarouselDepth();
      });
    };

    updateCarouselDepth();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCarouselDepth, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCarouselDepth);
    };
  }, [updateCarouselDepth]);

  // Entrance choreography
  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const header = root.querySelector("[data-as-header]");
      const stage = root.querySelector("[data-as-stage]");

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: root, start: "top 78%", once: true },
          }
        );
      }

      if (stage) {
        gsap.fromTo(
          stage,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: root, start: "top 70%", once: true },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const selectById = useCallback((id: AppFeatureId) => {
    const idx = APP_FEATURES.findIndex((f) => f.id === id);
    if (idx !== -1) setActiveIndex(idx);
  }, []);

  return (
    <section
      id="aplicativo"
      ref={sectionRef}
      className="paper-grain relative w-full overflow-x-clip border-t border-stone bg-parchment py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div
          data-as-header
          className="mx-auto max-w-[740px] text-center"
        >
          <p className="type-eyebrow text-gold-ink">
            EXPLORE O APLICATIVO POR DENTRO
          </p>
          <h2 className="type-chapter mt-3 text-evergreen">
            Cada detalhe pensado para relações que{" "}
            <span className="italic">respeitam o tempo.</span>
          </h2>
          <p className="type-body-editorial mt-3.5 text-balance text-muted">
            Navegue pelas cinco áreas reais do aplicativo Vocare. Interaja
            diretamente com as telas ilustrativas abaixo — todos os perfis,
            mensagens e eventos exibidos são sintéticos.
          </p>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP INTERACTIVE SHOWCASE (lg+)                               */}
        {/* ================================================================ */}
        <div
          data-as-stage
          className="mt-14 hidden grid-cols-12 items-center gap-10 lg:grid xl:gap-12"
        >
          {/* LEFT 5 COLS: Architectural Selector Rail */}
          <div
            role="tablist"
            aria-label="Funcionalidades reais do Vocare"
            className="col-span-5 flex flex-col gap-2.5"
          >
            {APP_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.id];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="tab"
                  id={`vocare-tab-${feat.id}`}
                  aria-selected={isActive}
                  aria-controls={`vocare-panel-${feat.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative overflow-hidden rounded-[20px] border text-left transition-all duration-300 ${
                    isActive
                      ? "border-stone-strong bg-alabaster px-5 py-4.5 shadow-editorial"
                      : "border-transparent bg-transparent px-5 py-3.5 hover:border-stone hover:bg-alabaster/60"
                  }`}
                >
                  {/* Gold architectural active accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-gold transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl transition-colors duration-250 ${
                        isActive
                          ? "bg-evergreen text-gold-light"
                          : "bg-ivory text-muted group-hover:bg-olive-soft group-hover:text-evergreen"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-editorial text-[23px] font-medium leading-tight transition-colors ${
                            isActive
                              ? "text-evergreen"
                              : "text-graphite-soft group-hover:text-evergreen"
                          }`}
                        >
                          {feat.tabLabel}
                        </span>
                        <span
                          className={`text-[10.5px] font-semibold tracking-[0.12em] uppercase tabular-nums ${
                            isActive ? "text-gold-ink" : "text-muted/65"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12.5px] text-muted">
                        {feat.eyebrow}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <div className="mt-3 border-t border-stone/70 pt-3">
                      <p className="text-[13.5px] leading-[1.6] text-graphite-soft">
                        {feat.summary}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT 7 COLS: Arch-Framed Smartphone Studio Stage + Highlights */}
          <div
            id={`vocare-panel-${activeFeature.id}`}
            role="tabpanel"
            aria-labelledby={`vocare-tab-${activeFeature.id}`}
            className="col-span-7"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-stone bg-gradient-to-br from-ivory via-alabaster to-olive-soft/45 p-8 shadow-editorial xl:p-10">
              {/* Subtle monumental lancet arch outline behind smartphone */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 520"
                fill="none"
                className="pointer-events-none absolute left-1/2 top-6 h-[500px] w-[420px] -translate-x-1/2 opacity-40"
              >
                <path
                  d="M 40 520 V 210 C 40 100, 128 28, 210 12 C 292 28, 380 100, 380 210 V 520"
                  stroke="#C9A66B"
                  strokeWidth="1.2"
                />
                <path
                  d="M 74 520 V 216 C 74 124, 146 62, 210 46 C 274 62, 346 124, 346 216 V 520"
                  stroke="#193D32"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-12 items-center gap-6">
                {/* Smartphone Hardware */}
                <div className="col-span-7 flex justify-center">
                  <VocarePhoneFrame
                    activeTab={activeFeature.id}
                    onSelectTab={selectById}
                  >
                    <div ref={screenWrapRef} className="h-full w-full">
                      {renderScreen(activeFeature.id)}
                    </div>
                  </VocarePhoneFrame>
                </div>

                {/* Contextual Real-App Highlights */}
                <div className="col-span-5 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="type-eyebrow text-gold-ink">
                      {activeFeature.eyebrow}
                    </p>
                    <h3 className="font-editorial mt-2 text-[28px] font-medium leading-[1.12] text-evergreen">
                      {activeFeature.title}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {activeFeature.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl border border-stone/80 bg-alabaster/90 p-3"
                      >
                        <span className="mt-0.5 font-editorial text-[15px] font-semibold text-gold-ink tabular-nums">
                          0{idx + 1}
                        </span>
                        <p className="text-[12.5px] leading-[1.52] text-graphite-soft">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[11px] leading-snug text-muted">
                    {activeFeature.screenCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* MOBILE HORIZONTAL PEEK CAROUSEL (< lg) — LeadCare-Refined Physics  */}
      {/* Centered main card, neighbor edges visible, drag depth & controls  */}
      {/* ================================================================== */}
      <div className="mt-8 lg:hidden">
        {/* Quick Category Pills (intuitive navigation without relying only on swipe) */}
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto px-5 pb-2 sm:px-8">
          {APP_FEATURES.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={`mob-pill-${feat.id}`}
                type="button"
                onClick={() => scrollCarouselTo(idx)}
                className={`inline-flex h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "border-evergreen bg-evergreen text-ivory shadow-sm"
                    : "border-stone-strong bg-alabaster text-graphite-soft"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{feat.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Carousel with Visible Peeking Neighbor Edges */}
        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Funcionalidades do aplicativo Vocare"
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 pt-2"
          style={{
            paddingInline: "calc(50% - min(40vw, 156px))",
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x pan-y",
          }}
        >
          {APP_FEATURES.map((feat, idx) => (
            <div
              key={`mob-card-${feat.id}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="w-[80vw] max-w-[312px] shrink-0 snap-center will-change-transform"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-stone-strong/80 bg-alabaster p-4 shadow-editorial">
                <div className="flex items-center justify-between gap-2 pb-3">
                  <div>
                    <p className="type-eyebrow text-[10px] text-gold-ink">
                      0{idx + 1} · {feat.tabLabel}
                    </p>
                    <h3 className="font-editorial mt-0.5 text-[22px] font-medium leading-[1.12] text-evergreen">
                      {feat.title}
                    </h3>
                  </div>
                </div>

                {/* Centered Compact High-Fidelity Phone Mockup */}
                <div className="flex justify-center py-1">
                  <VocarePhoneFrame activeTab={feat.id} compact>
                    {renderScreen(feat.id)}
                  </VocarePhoneFrame>
                </div>

                <p className="mt-3.5 text-[13px] leading-[1.58] text-muted">
                  {feat.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-stone/75 pt-3">
                  {feat.highlights.slice(0, 2).map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-[12px] leading-[1.45] text-graphite-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>

        {/* Discreet Progress Indicators + Explicit Previous / Next Controls */}
        <div className="mx-auto mt-2 flex max-w-[324px] items-center justify-between px-4">
          <button
            type="button"
            onClick={() => scrollCarouselTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Funcionalidade anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-strong bg-alabaster text-evergreen transition-colors disabled:opacity-35"
          >
            <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Indicador de funcionalidade"
          >
            {APP_FEATURES.map((feat, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`dot-${feat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Ir para ${feat.tabLabel}`}
                  onClick={() => scrollCarouselTo(idx)}
                  className="flex h-7 items-center justify-center px-0.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-6 bg-evergreen" : "w-1.5 bg-stone-strong"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCarouselTo(activeIndex + 1)}
            disabled={activeIndex === APP_FEATURES.length - 1}
            aria-label="Próxima funcionalidade"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-strong bg-alabaster text-evergreen transition-colors disabled:opacity-35"
          >
            <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 px-6 text-center text-[11px] text-muted">
          Telas ilustrativas com dados exclusivamente sintéticos.
        </p>
      </div>
    </section>
  );
}
