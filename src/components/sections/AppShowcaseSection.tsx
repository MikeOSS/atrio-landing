"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Church,
  Compass,
  Heart,
  LayoutDashboard,
  MessageCircle,
  User,
} from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { ATRIO_BRAND } from "@/config/brand";
import { APP_FEATURES, type AppFeatureId } from "@/data/atrio-content";
import { RealisticPhoneMockup } from "@/components/app-preview/RealisticPhoneMockup";

const FEATURE_ICONS: Record<AppFeatureId, typeof Compass> = {
  dashboard: LayoutDashboard,
  descobrir: Compass,
  matches: Heart,
  conversas: MessageCircle,
  comunidade: Church,
  perfil: User,
};

/** Interactive invisible hotzones mapped directly onto Flutter's real 5-tab pill nav bar */
const FLUTTER_NAV_HOTZONES: { id: AppFeatureId; label: string }[] = [
  { id: "dashboard", label: "Ver tela Início / Descobrir" },
  { id: "matches", label: "Ver tela Matches" },
  { id: "conversas", label: "Ver tela Conversas" },
  { id: "comunidade", label: "Ver tela Comunidade" },
  { id: "perfil", label: "Ver tela Perfil" },
];

export function AppShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const screenWrapRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [showSecondaryChat, setShowSecondaryChat] = useState(false);

  const activeFeature = APP_FEATURES[activeIndex];
  const hasSecondary = Boolean(activeFeature.secondaryScreenImage);
  const currentDesktopScreen =
    hasSecondary && showSecondaryChat
      ? activeFeature.secondaryScreenImage!
      : activeFeature.screenImage;

  const handleSelectIndex = useCallback((idx: number) => {
    setActiveIndex(idx);
    setShowSecondaryChat(false);
  }, []);

  // Crisp subtle scale + fade reveal when switching authentic captures
  useEffect(() => {
    const el = screenWrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gsap = ensureGsapRegistered();
    const anim = gsap.fromTo(
      el,
      { opacity: 0.3, scale: 1.018 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.36,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
    return () => {
      anim.kill();
    };
  }, [activeIndex, showSecondaryChat]);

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

  const selectById = useCallback(
    (id: AppFeatureId) => {
      const idx = APP_FEATURES.findIndex((f) => f.id === id);
      if (idx !== -1) handleSelectIndex(idx);
    },
    [handleSelectIndex]
  );

  const showNavHotzones =
    activeFeature.id !== "descobrir" &&
    !(activeFeature.id === "conversas" && showSecondaryChat);

  return (
    <section
      id="aplicativo"
      ref={sectionRef}
      className="paper-grain relative w-full overflow-x-clip border-t border-divider bg-ivory-warm py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <div data-as-header className="mx-auto max-w-[740px] text-center">
          <p className="type-eyebrow text-gold-ink">
            EXPLORE O {ATRIO_BRAND.name.toUpperCase()} POR DENTRO
          </p>
          <h2 className="type-chapter mt-3 text-ink">
            Cada detalhe pensado para relações que{" "}
            <span className="italic text-pine">respeitam o tempo.</span>
          </h2>
          <p className="type-body-editorial mt-3.5 text-balance text-muted">
            Navegue pelas interfaces reais do aplicativo {ATRIO_BRAND.name}.
            Todas as capturas abaixo vêm diretamente do aplicativo em
            desenvolvimento, preenchidas exclusivamente com dados sintéticos.
          </p>
        </div>

        {/* DESKTOP INTERACTIVE SHOWCASE (lg+) */}
        <div
          data-as-stage
          className="mt-14 hidden grid-cols-12 items-center gap-10 lg:grid xl:gap-12"
        >
          <div
            role="tablist"
            aria-label={`Funcionalidades reais do ${ATRIO_BRAND.name}`}
            className="col-span-5 flex flex-col gap-2"
          >
            {APP_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.id];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="tab"
                  id={`atrio-tab-${feat.id}`}
                  aria-selected={isActive}
                  aria-controls={`atrio-panel-${feat.id}`}
                  onClick={() => handleSelectIndex(idx)}
                  className={`group relative overflow-hidden rounded-[22px] border text-left transition-all duration-250 ${
                    isActive
                      ? "border-divider bg-surface px-5 py-4 shadow-editorial"
                      : "border-transparent bg-transparent px-5 py-3 hover:border-divider hover:bg-surface/70"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-pine transition-opacity duration-250 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isActive
                          ? "bg-pine text-white"
                          : "bg-muted-botanical text-muted group-hover:bg-pine-soft group-hover:text-pine-deep"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-editorial text-[20px] font-semibold leading-tight transition-colors ${
                            isActive
                              ? "text-ink"
                              : "text-ink-soft group-hover:text-pine-deep"
                          }`}
                        >
                          {feat.tabLabel}
                        </span>
                        <span
                          className={`text-[10.5px] font-bold tracking-[0.12em] uppercase tabular-nums ${
                            isActive ? "text-gold-ink" : "text-muted/65"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] font-medium text-muted">
                        {feat.eyebrow}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <div className="mt-2.5 border-t border-divider pt-2.5">
                      <p className="text-[13px] leading-[1.58] text-muted">
                        {feat.summary}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div
            id={`atrio-panel-${activeFeature.id}`}
            role="tabpanel"
            aria-labelledby={`atrio-tab-${activeFeature.id}`}
            className="col-span-7"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-divider bg-gradient-to-br from-ivory via-surface to-pine-soft/45 p-8 shadow-editorial xl:p-10">
              {/* Soft liturgical gold studio light behind smartphone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[34%] top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(231,183,105,0.22) 0%, rgba(9,100,81,0.08) 52%, transparent 74%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[34%] top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25"
              />

              <div className="relative z-10 grid grid-cols-12 items-center gap-6">
                <div className="col-span-7 flex flex-col items-center justify-center">
                  {/* Subtle 3D product poise that settles flat on hover */}
                  <div className="transition-transform duration-500 ease-out [transform:perspective(1400px)_rotateY(-3.5deg)_rotateX(1.5deg)] hover:[transform:perspective(1400px)_rotateY(0deg)_rotateX(0deg)]">
                    <RealisticPhoneMockup
                      size="showcase"
                      surface="light"
                      bottomBarOverlay={
                        showNavHotzones ? (
                          <div className="absolute inset-x-[3%] bottom-[2.2%] z-20 grid h-[7.2%] grid-cols-5">
                            {FLUTTER_NAV_HOTZONES.map((zone) => (
                              <button
                                key={zone.id}
                                type="button"
                                onClick={() => selectById(zone.id)}
                                aria-label={zone.label}
                                className="h-full w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-pine"
                              />
                            ))}
                          </div>
                        ) : undefined
                      }
                    >
                      <div
                        ref={screenWrapRef}
                        className="relative h-full w-full bg-[#FFFCF6]"
                      >
                        <Image
                          key={currentDesktopScreen}
                          src={currentDesktopScreen}
                          alt={activeFeature.screenAlt}
                          fill
                          sizes="(min-width: 1280px) 340px, 310px"
                          quality={95}
                          className="object-cover object-top"
                        />
                      </div>
                    </RealisticPhoneMockup>
                  </div>

                  {/* Secondary view toggle (e.g., Conversas Lista <-> Chat aberto) */}
                  {hasSecondary && (
                    <div
                      role="group"
                      aria-label="Alternar visualização de conversa"
                      className="mt-4 inline-flex items-center gap-1 rounded-full border border-divider bg-surface/95 p-1 shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setShowSecondaryChat(false)}
                        className={`rounded-full px-3.5 py-1 text-[11.5px] font-bold transition-colors ${
                          !showSecondaryChat
                            ? "bg-pine text-white"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {activeFeature.primaryScreenLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSecondaryChat(true)}
                        className={`rounded-full px-3.5 py-1 text-[11.5px] font-bold transition-colors ${
                          showSecondaryChat
                            ? "bg-pine text-white"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {activeFeature.secondaryScreenLabel}
                      </button>
                    </div>
                  )}
                </div>

                <div className="col-span-5 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="type-eyebrow text-gold-ink">
                      {activeFeature.eyebrow}
                    </p>
                    <h3 className="font-editorial mt-2 text-[25px] font-semibold leading-[1.16] text-ink">
                      {activeFeature.title}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {activeFeature.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-[18px] border border-divider bg-surface/95 p-3"
                      >
                        <span className="mt-0.5 font-editorial text-[14px] font-bold text-pine tabular-nums">
                          0{idx + 1}
                        </span>
                        <p className="text-[12.5px] leading-[1.52] text-ink-soft">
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

      {/* MOBILE HORIZONTAL PEEK CAROUSEL (< lg) — Authentic 3x Retina Captures */}
      <div className="mt-8 lg:hidden">
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto px-5 pb-2 sm:px-8">
          {APP_FEATURES.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={`mob-pill-${feat.id}`}
                type="button"
                onClick={() => scrollCarouselTo(idx)}
                className={`inline-flex h-[42px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold transition-colors ${
                  isActive
                    ? "border-pine bg-pine text-white shadow-sm"
                    : "border-divider bg-surface text-ink-soft"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{feat.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={`Funcionalidades do aplicativo ${ATRIO_BRAND.name}`}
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
              <article className="flex h-full flex-col overflow-hidden rounded-[26px] border border-divider bg-surface p-4 shadow-editorial">
                <div className="pb-3">
                  <p className="type-eyebrow text-[10px] text-gold-ink">
                    0{idx + 1} · {feat.tabLabel}
                  </p>
                  <h3 className="font-editorial mt-1 text-[20px] font-semibold leading-[1.16] text-ink">
                    {feat.title}
                  </h3>
                </div>

                <div className="flex justify-center py-1">
                  <RealisticPhoneMockup
                    src={feat.screenImage}
                    alt={feat.screenAlt}
                    size="carousel"
                    surface="light"
                  />
                </div>

                <p className="mt-3.5 text-[13px] leading-[1.58] text-muted">
                  {feat.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-divider pt-3">
                  {feat.highlights.slice(0, 2).map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-[12px] leading-[1.45] text-ink-soft"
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

        <div className="mx-auto mt-2 flex max-w-[312px] items-center justify-between px-4">
          <button
            type="button"
            onClick={() => scrollCarouselTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Funcionalidade anterior"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-divider bg-surface text-ink transition-colors disabled:opacity-35"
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
                      active ? "w-6 bg-pine" : "w-1.5 bg-divider"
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
            className="flex h-12 w-12 items-center justify-center rounded-full border border-divider bg-surface text-ink transition-colors disabled:opacity-35"
          >
            <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 px-6 text-center text-[11px] text-muted">
          Capturas reais do aplicativo em desenvolvimento com dados sintéticos.
        </p>
      </div>
    </section>
  );
}
