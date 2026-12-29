"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Church,
  Compass,
  Heart,
  KeyRound,
  MessageCircle,
  User,
} from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { GoldenLightCanvas } from "@/components/motion/GoldenLightCanvas";
import { ATRIO_BRAND } from "@/config/brand";

const HEADLINE_WORDS_LINE_1 = ["O", "amor", "também"] as const;
const HEADLINE_WORDS_LINE_2 = ["é", "uma"] as const;

const FLOATING_BADGES = [
  {
    id: "namoro",
    label: "Namoro",
    sub: "Com propósito",
    icon: Heart,
    iconBg: "bg-[#CC6447]/20 text-[#F4A088] ring-[#CC6447]/35",
    desktopPos: "-left-[174px] top-[52px] xl:-left-[186px]",
    mobilePos: "-left-[48px] top-[14px] min-[390px]:-left-[56px]",
    animClass: "animate-atrio-orbit-1",
  },
  {
    id: "conversas",
    label: "Conversas",
    sub: "Sem pressa",
    icon: MessageCircle,
    iconBg: "bg-[#8CE8C6]/18 text-[#8CE8C6] ring-[#8CE8C6]/35",
    desktopPos: "-right-[158px] top-[86px] xl:-right-[172px]",
    mobilePos: "-right-[48px] top-[56px] min-[390px]:-right-[56px]",
    animClass: "animate-atrio-orbit-2",
  },
  {
    id: "comunidade",
    label: "Comunidade",
    sub: "Paróquias e oração",
    icon: Church,
    iconBg: "bg-[#E7B769]/20 text-[#E7B769] ring-[#E7B769]/40",
    desktopPos: "-left-[184px] bottom-[72px] xl:-left-[196px]",
    mobilePos: "-left-[48px] bottom-[44px] min-[390px]:-left-[56px]",
    animClass: "animate-atrio-orbit-3",
  },
  {
    id: "seguranca",
    label: "Segurança",
    sub: "18+ e LGPD",
    icon: KeyRound,
    iconBg: "bg-[#096451]/35 text-[#8CE8C6] ring-[#8CE8C6]/35",
    desktopPos: "-right-[164px] bottom-[56px] xl:-right-[176px]",
    mobilePos: "-right-[48px] bottom-[12px] min-[390px]:-right-[56px]",
    animClass: "animate-atrio-orbit-4",
  },
] as const;

const PHONE_NAV_ICONS = [
  { label: "Descobrir", icon: Compass, active: true },
  { label: "Matches", icon: Heart, active: false },
  { label: "Conversas", icon: MessageCircle, active: false },
  { label: "Comunidade", icon: Church, active: false },
  { label: "Perfil", icon: User, active: false },
] as const;

/**
 * Tilted 3D smartphone displaying the real Flutter dashboard golden capture
 * (`/images/app-dashboard-light.png`) with realistic bezel & bottom navigation.
 */
function HeroDashboardPhone({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative select-none rounded-[36px] border border-gold/35 bg-gradient-to-b from-[#1D3E48] via-[#0F2833] to-[#08171F] shadow-[0_34px_76px_-16px_rgba(7,20,26,0.72),0_12px_28px_-10px_rgba(7,61,54,0.45),inset_0_1px_0_rgba(255,252,246,0.28)] ${
        compact
          ? "w-[132px] rounded-[24px] p-[4px] min-[360px]:w-[152px] min-[360px]:rounded-[26px] min-[360px]:p-[4.5px] min-[390px]:w-[168px]"
          : "w-[224px] p-[6.5px] xl:w-[238px]"
      }`}
    >
      {/* Inner OLED Display */}
      <div
        className={`relative flex flex-col overflow-hidden bg-[#FFFCF6] ${
          compact ? "rounded-[21px]" : "rounded-[29px]"
        }`}
      >
        {/* Subtle studio diagonal glass specular reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(126deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 26%, transparent 52%)",
          }}
        />

        {/* Realistic Status Bar + Dynamic Island */}
        <div
          className={`flex shrink-0 items-center justify-between bg-[#F7F5EB] font-semibold text-[#122F33] tabular-nums ${
            compact
              ? "px-2.5 pb-0.5 pt-1 text-[7px]"
              : "px-4 pb-1 pt-2 text-[9px]"
          }`}
        >
          <span>9:41</span>
          <span
            aria-hidden="true"
            className={`rounded-full bg-[#122F33] ${
              compact ? "h-2.5 w-10" : "h-3.5 w-14"
            }`}
          />
          <span className="text-[#4D6268]">5G</span>
        </div>

        {/* Authentic Flutter Golden Capture of the Átrio Discover Dashboard */}
        <div
          className={`relative w-full overflow-hidden bg-[#F7F5EB] ${
            compact ? "aspect-[9/16.4]" : "aspect-[9/16.6]"
          }`}
        >
          <Image
            src={ATRIO_BRAND.assets.dashboardLight}
            alt={`Painel Descobrir do aplicativo ${ATRIO_BRAND.name} com dados sintéticos`}
            fill
            priority
            sizes={compact ? "180px" : "260px"}
            quality={90}
            className="object-cover object-top"
          />
        </div>

        {/* Authentic 5-Destination Bottom Navigation Rail */}
        <div
          className={`flex shrink-0 items-center justify-between border-t border-[#D9E3DA] bg-[#FFFCF6] ${
            compact ? "px-1.5 py-1" : "px-2 pb-2 pt-1.5"
          }`}
        >
          {PHONE_NAV_ICONS.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.label}
                className="flex flex-1 flex-col items-center gap-0.5"
              >
                <span
                  className={`flex items-center justify-center rounded-full ${
                    compact ? "h-3.5 w-5" : "h-5 w-8"
                  } ${
                    tab.active
                      ? "bg-[#D9EFE9] text-[#096451]"
                      : "text-[#4D6268]"
                  }`}
                >
                  <Icon
                    className={compact ? "h-2.5 w-2.5" : "h-3 w-3"}
                    aria-hidden="true"
                  />
                </span>
                {!compact && (
                  <span
                    className={`text-[7.5px] font-bold tracking-[-0.01em] ${
                      tab.active ? "text-[#096451]" : "text-[#4D6268]"
                    }`}
                  >
                    {tab.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopBgRef = useRef<HTMLDivElement>(null);
  const desktopPhoneTiltRef = useRef<HTMLDivElement>(null);
  const desktopOrbitRef = useRef<HTMLDivElement>(null);
  const mobileRootRef = useRef<HTMLDivElement>(null);

  // Desktop subtle pointer-driven depth parallax for background, 3D phone & floating icons
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;

      if (desktopBgRef.current) {
        desktopBgRef.current.style.transform = `translate3d(${(-curX * 12).toFixed(2)}px, ${(-curY * 9).toFixed(2)}px, 0) scale(1.07)`;
      }
      if (desktopPhoneTiltRef.current) {
        const rotY = -9 + curX * 4.5;
        const rotX = 4 - curY * 3.5;
        const tx = curX * 9;
        const ty = curY * 6;
        desktopPhoneTiltRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) perspective(1200px) rotateZ(-5.6deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }
      if (desktopOrbitRef.current) {
        desktopOrbitRef.current.style.transform = `translate3d(${(curX * 14).toFixed(2)}px, ${(curY * 10).toFixed(2)}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // GSAP choreographed typographic & 3D smartphone reveal
  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const mm = gsap.matchMedia();

      // Desktop choreography (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        const eyebrow = root.querySelector("[data-dh-eyebrow]");
        const words = root.querySelectorAll("[data-dh-word]");
        const sub = root.querySelector("[data-dh-sub]");
        const actions = root.querySelector("[data-dh-actions]");
        const phoneStage = root.querySelector("[data-dh-phone-stage]");
        const badges = root.querySelectorAll("[data-dh-badge]");
        const footer = root.querySelector("[data-dh-footer]");
        const photoWrap = root.querySelector("[data-dh-parallax]");

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.68, clearProps: "transform" },
            0.1
          );
        }

        if (words.length) {
          tl.fromTo(
            words,
            { yPercent: 112, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.92,
              stagger: 0.064,
              clearProps: "transform",
            },
            0.2
          );
        }

        if (sub) {
          tl.fromTo(
            sub,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.78, clearProps: "transform" },
            0.6
          );
        }

        if (actions) {
          tl.fromTo(
            actions,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
            0.74
          );
        }

        if (phoneStage) {
          tl.fromTo(
            phoneStage,
            { opacity: 0, y: 34, scale: 0.93 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.0,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.34
          );
        }

        if (badges.length) {
          tl.fromTo(
            badges,
            { opacity: 0, scale: 0.86, y: 12 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.76
          );
        }

        if (footer) {
          tl.fromTo(
            footer,
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            0.94
          );
        }

        if (photoWrap) {
          gsap.to(photoWrap, {
            yPercent: 11,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      });

      // Mobile choreography (< 1024px)
      mm.add("(max-width: 1023px)", () => {
        const mob = mobileRootRef.current;
        if (!mob) return;
        const eyebrow = mob.querySelector("[data-mh-eyebrow]");
        const headline = mob.querySelector("[data-mh-headline]");
        const phone = mob.querySelector("[data-mh-phone]");
        const bottom = mob.querySelector("[data-mh-bottom]");

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
            0.06
          );
        }
        if (headline) {
          tl.fromTo(
            headline,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.72, clearProps: "transform" },
            0.16
          );
        }
        if (phone) {
          tl.fromTo(
            phone,
            { opacity: 0, y: 20, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.82, clearProps: "transform" },
            0.28
          );
        }
        if (bottom) {
          tl.fromTo(
            bottom,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
            0.44
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      data-header-dark
      className="relative w-full overflow-hidden bg-night text-ivory"
    >
      {/* ================================================================== */}
      {/* DESKTOP HERO (lg+) — Preserved Golden Landscape + Tilted 3D Phone  */}
      {/* ================================================================== */}
      <div className="relative hidden min-h-[710px] h-[100dvh] max-h-[1060px] w-full flex-col justify-between lg:flex">
        {/* Layer 1: PRESERVED Golden-Hour Converging Pathways Photograph */}
        <div
          data-dh-parallax
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            ref={desktopBgRef}
            className="relative h-full w-full will-change-transform"
            style={{ transform: "scale(1.07)" }}
          >
            <Image
              src="/images/hero-landscape.jpg"
              alt="Dois caminhos ensolarados entre oliveiras que se encontram em direção a uma capela na colina ao amanhecer"
              fill
              priority
              sizes="100vw"
              quality={90}
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Layer 2: Balanced Night Petrol & Pine Deep Editorial Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(11, 32, 42, 0.86) 0%, rgba(7, 61, 54, 0.64) 38%, rgba(11, 32, 42, 0.24) 68%, rgba(11, 32, 42, 0.48) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 32, 42, 0.56) 0%, rgba(11, 32, 42, 0.05) 26%, rgba(11, 32, 42, 0.14) 66%, rgba(11, 32, 42, 0.88) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="animate-atrio-breathe pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 42% at 62% 24%, rgba(231, 183, 105, 0.22) 0%, rgba(231, 183, 105, 0.06) 48%, transparent 76%)",
          }}
        />

        {/* Layer 3: Discreet Luminous Dust Motes */}
        <GoldenLightCanvas density={30} tone="warm" interactive />

        {/* Layer 4: Asymmetric Hero Content + Tilted 3D Dashboard Smartphone */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1340px] flex-1 items-center px-8 pt-[82px]">
          <div className="grid w-full grid-cols-12 items-center gap-8">
            {/* LEFT 6 COLS: Editorial Copy & Clear Primary CTA */}
            <div className="col-span-6 max-w-[600px]">
              <div
                data-dh-eyebrow
                className="inline-flex items-center gap-3 text-gold"
              >
                <span className="h-px w-8 bg-gold/75" aria-hidden="true" />
                <span className="type-eyebrow">
                  {ATRIO_BRAND.name.toUpperCase()} · DO PÁTIO DA FÉ AO ENCONTRO
                </span>
              </div>

              <h1
                aria-label={ATRIO_BRAND.heroHeadline}
                className="type-hero mt-5 text-ivory"
              >
                <span className="block">
                  {HEADLINE_WORDS_LINE_1.map((word, idx) => (
                    <span
                      key={`h1-${idx}`}
                      className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
                    >
                      <span
                        data-dh-word
                        className="inline-block will-change-transform"
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
                <span className="block">
                  {HEADLINE_WORDS_LINE_2.map((word, idx) => (
                    <span
                      key={`h2-${idx}`}
                      className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom"
                    >
                      <span
                        data-dh-word
                        className="inline-block will-change-transform"
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                  <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span
                      data-dh-word
                      className="inline-block italic text-gold will-change-transform"
                    >
                      vocação.
                    </span>
                  </span>
                </span>
              </h1>

              <p
                data-dh-sub
                className="mt-5 max-w-[46ch] text-[16.5px] leading-[1.66] text-ivory/88"
              >
                {ATRIO_BRAND.heroSubheadline}
              </p>

              <div
                data-dh-actions
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#jornada"
                  className="group inline-flex h-[54px] items-center gap-3 rounded-full bg-mint px-7 text-[15px] font-bold text-ink shadow-[0_18px_38px_-12px_rgba(0,0,0,0.48)] transition-all duration-300 hover:bg-ivory hover:shadow-[0_22px_44px_-12px_rgba(140,232,198,0.42)] active:scale-[0.98]"
                >
                  <span>Iniciar a jornada</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#aplicativo"
                  className="group inline-flex h-[54px] items-center gap-2 rounded-full border border-ivory/28 bg-night/45 px-6 text-[14.5px] font-semibold text-ivory backdrop-blur-md transition-all duration-300 hover:border-gold/65 hover:bg-night/65"
                >
                  <span>Ver o aplicativo por dentro</span>
                </a>
              </div>
            </div>

            {/* RIGHT 6 COLS: Balanced Tilted 3D Dashboard Smartphone + Non-Overlapping Floating Icons */}
            <div className="col-span-6 flex items-center justify-center pl-10 pt-4 xl:pl-14">
              <div
                data-dh-phone-stage
                className="relative flex items-center justify-center"
              >
                {/* Soft liturgical gold + mint atmospheric halo behind phone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(231, 183, 105, 0.24) 0%, rgba(9, 100, 81, 0.22) 48%, transparent 76%)",
                  }}
                />

                {/* Grounded ambient depth shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-7 left-1/2 h-9 w-[200px] -translate-x-1/2 rounded-full bg-[#061218]/65 blur-xl"
                />

                {/* Smooth Float Wrapper -> Mouse 3D Tilt Wrapper -> Dashboard Phone */}
                <div className="animate-atrio-float">
                  <div
                    ref={desktopPhoneTiltRef}
                    className="will-change-transform"
                    style={{
                      transform:
                        "perspective(1200px) rotateZ(-5.6deg) rotateY(-9deg) rotateX(4deg)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <HeroDashboardPhone />
                  </div>
                </div>

                {/* 4 Independent Floating Pillar Medallions — Strictly OUTSIDE phone screen */}
                <div
                  ref={desktopOrbitRef}
                  className="pointer-events-none absolute inset-0 z-30 will-change-transform"
                >
                  {FLOATING_BADGES.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={badge.id}
                        data-dh-badge
                        className={`absolute ${badge.desktopPos}`}
                      >
                        <div
                          className={`${badge.animClass} flex items-center gap-2.5 rounded-2xl border border-ivory/18 bg-night/78 px-3 py-2 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.52)] backdrop-blur-xl`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ring-1 ${badge.iconBg}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="pr-1 text-left">
                            <p className="text-[12px] font-bold leading-tight text-ivory">
                              {badge.label}
                            </p>
                            <p className="text-[10px] font-medium leading-tight text-secondary-dark">
                              {badge.sub}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 5: Quiet Bottom Rail — Pre-Launch Context & Scroll Thread */}
        <div
          data-dh-footer
          className="relative z-20 mx-auto flex w-full max-w-[1340px] items-end justify-between px-8 pb-7"
        >
          <div className="flex items-center gap-3 text-[12.5px] text-ivory/78">
            <span
              className="h-2 w-2 rounded-full bg-gold"
              aria-hidden="true"
            />
            <span>{ATRIO_BRAND.pilotBadge}</span>
          </div>

          <a
            href="#jornada"
            aria-label="Rolar para o primeiro capítulo"
            className="group flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] text-ivory/76 uppercase transition-colors hover:text-gold"
          >
            <span>Continuar</span>
            <span className="relative flex h-8 w-[1.5px] overflow-hidden bg-ivory/20">
              <span className="animate-atrio-scroll-pulse h-1/2 w-full bg-gold" />
            </span>
          </a>
        </div>
      </div>

      {/* ================================================================== */}
      {/* DEDICATED MOBILE HERO (< lg) — Preserved Arch Photo + 3D Phone     */}
      {/* Carefully proportional for 320px, 360px, 390px and 430px viewports */}
      {/* ================================================================== */}
      <div
        ref={mobileRootRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden lg:hidden"
      >
        {/* PRESERVED 9:16 vertical arch photograph */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-mobile.jpg"
            alt="Arco de pedra emoldurando um caminho ensolarado entre oliveiras que leva a uma capela ao amanhecer"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11, 32, 42, 0.88) 0%, rgba(11, 32, 42, 0.56) 24%, rgba(11, 32, 42, 0.24) 50%, rgba(11, 32, 42, 0.64) 74%, rgba(11, 32, 42, 0.96) 100%)",
            }}
          />
        </div>

        {/* Lightweight mobile golden dust particles */}
        <GoldenLightCanvas density={14} tone="warm" interactive={false} />

        {/* TOP ZONE: Eyebrow + Lora Headline */}
        <div className="relative z-20 mx-auto w-full max-w-[430px] px-5 pt-[76px] text-center sm:px-7">
          <p
            data-mh-eyebrow
            className="type-eyebrow inline-flex items-center justify-center gap-2 text-gold"
          >
            <span className="h-px w-4 bg-gold/65" aria-hidden="true" />
            <span>{ATRIO_BRAND.name.toUpperCase()} · PÁTIO DA FÉ</span>
            <span className="h-px w-4 bg-gold/65" aria-hidden="true" />
          </p>

          <h1
            data-mh-headline
            className="font-editorial mt-2.5 text-[clamp(2.05rem,9.4vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.024em] text-ivory"
          >
            O amor também é uma{" "}
            <span className="italic text-gold">vocação.</span>
          </h1>
        </div>

        {/* CENTER STAGE: Proportional Tilted 3D Dashboard Phone + 4 Non-Overlapping Icon Satellites */}
        <div
          data-mh-phone
          className="relative z-20 mx-auto my-2.5 flex w-full max-w-[360px] items-center justify-center px-4 min-[360px]:my-4"
        >
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(231, 183, 105, 0.25) 0%, rgba(9, 100, 81, 0.22) 55%, transparent 78%)",
              }}
            />

            <div className="animate-atrio-float">
              <div
                style={{
                  transform:
                    "perspective(900px) rotateZ(-5.2deg) rotateY(-7deg) rotateX(3deg)",
                }}
              >
                <HeroDashboardPhone compact />
              </div>
            </div>

            {/* 4 Compact Satellite Icon Medallions Strictly Outside Phone Bezel */}
            <div className="pointer-events-none absolute inset-0 z-30">
              {FLOATING_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={`mob-b-${badge.id}`}
                    className={`absolute ${badge.mobilePos}`}
                  >
                    <div
                      className={`${badge.animClass} flex h-9 w-9 items-center justify-center rounded-xl border border-ivory/20 bg-night/82 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md min-[390px]:h-10 min-[390px]:w-10`}
                    >
                      <span
                        className={`flex h-6.5 w-6.5 items-center justify-center rounded-lg ring-1 ${badge.iconBg}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM ZONE: Subheadline + Clear Primary CTA */}
        <div
          data-mh-bottom
          className="relative z-20 mx-auto flex w-full max-w-[430px] flex-col items-center px-5 pb-[max(20px,env(safe-area-inset-bottom))] text-center sm:px-7"
        >
          <p className="max-w-[33ch] text-balance text-[14.5px] leading-[1.56] text-ivory/90 min-[390px]:text-[15px]">
            {ATRIO_BRAND.heroSubheadline}
          </p>

          <a
            href="#jornada"
            className="mt-4 inline-flex h-[52px] w-full max-w-[320px] items-center justify-center gap-2.5 rounded-full bg-mint px-6 text-[15px] font-bold text-ink shadow-[0_16px_34px_-10px_rgba(0,0,0,0.52)] transition-transform duration-150 active:scale-[0.97]"
          >
            <span>Iniciar a jornada</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#aplicativo"
            className="mt-2 inline-flex h-[38px] items-center gap-1.5 text-[13.5px] font-semibold text-ivory/84 transition-colors hover:text-gold"
          >
            <span>Ver o aplicativo por dentro</span>
            <ArrowDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          </a>

          <p className="mt-2.5 text-[10.5px] tracking-[0.03em] text-ivory/65 min-[360px]:text-[11px]">
            {ATRIO_BRAND.pilotBadgeCompact}
          </p>
        </div>
      </div>
    </section>
  );
}
