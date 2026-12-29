"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { GoldenLightCanvas } from "@/components/motion/GoldenLightCanvas";

const HEADLINE_WORDS_LINE_1 = ["O", "amor", "também"] as const;
const HEADLINE_WORDS_LINE_2 = ["é", "uma"] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopBgRef = useRef<HTMLDivElement>(null);
  const desktopArchRef = useRef<HTMLDivElement>(null);
  const mobileRootRef = useRef<HTMLDivElement>(null);

  // Desktop subtle pointer-driven depth parallax (smooth lerp, zero scroll jank)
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
      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;

      if (desktopBgRef.current) {
        desktopBgRef.current.style.transform = `translate3d(${(-curX * 14).toFixed(2)}px, ${(-curY * 10).toFixed(2)}px, 0) scale(1.07)`;
      }
      if (desktopArchRef.current) {
        desktopArchRef.current.style.transform = `translate3d(${(curX * 10).toFixed(2)}px, ${(curY * 7).toFixed(2)}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // GSAP choreographed typographic reveal & controlled scroll parallax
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
        const footer = root.querySelector("[data-dh-footer]");
        const photoWrap = root.querySelector("[data-dh-parallax]");
        const pathLines = root.querySelectorAll<SVGPathElement>(
          "[data-dh-converge]"
        );

        pathLines.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.72, clearProps: "transform" },
            0.12
          );
        }

        if (words.length) {
          tl.fromTo(
            words,
            { yPercent: 112, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.96,
              stagger: 0.068,
              clearProps: "transform",
            },
            0.22
          );
        }

        if (sub) {
          tl.fromTo(
            sub,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
            0.66
          );
        }

        if (actions) {
          tl.fromTo(
            actions,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.72, clearProps: "transform" },
            0.8
          );
        }

        if (pathLines.length) {
          tl.to(
            pathLines,
            {
              strokeDashoffset: 0,
              duration: 1.65,
              stagger: 0.12,
              ease: "power2.inOut",
            },
            0.4
          );
        }

        if (footer) {
          tl.fromTo(
            footer,
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            0.96
          );
        }

        // Gentle vertical scroll parallax on background photography
        if (photoWrap) {
          gsap.to(photoWrap, {
            yPercent: 12,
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
        const bottom = mob.querySelector("[data-mh-bottom]");

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.58, clearProps: "transform" },
            0.08
          );
        }
        if (headline) {
          tl.fromTo(
            headline,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.78, clearProps: "transform" },
            0.18
          );
        }
        if (bottom) {
          tl.fromTo(
            bottom,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.72, clearProps: "transform" },
            0.38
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
      className="relative w-full overflow-hidden bg-vespers text-ivory"
    >
      {/* ================================================================== */}
      {/* DESKTOP HERO (lg+) — Full-Bleed Cinematic Editorial Composition    */}
      {/* ================================================================== */}
      <div className="relative hidden min-h-[700px] h-[100dvh] max-h-[1080px] w-full flex-col justify-between lg:flex">
        {/* Layer 1: Parallax Fine-Art Golden-Hour Converging Pathways Photo */}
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

        {/* Layer 2: Cinematic Editorial Vignette & Natural Light Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(11, 29, 24, 0.84) 0%, rgba(16, 42, 34, 0.62) 38%, rgba(16, 42, 34, 0.18) 68%, rgba(11, 29, 24, 0.34) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 29, 24, 0.56) 0%, rgba(11, 29, 24, 0.06) 28%, rgba(11, 29, 24, 0.12) 66%, rgba(11, 29, 24, 0.86) 100%)",
          }}
        />
        {/* Warm natural golden sunbeam sweeping softly from upper-center */}
        <div
          aria-hidden="true"
          className="animate-vocare-breathe pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 48% 42% at 62% 24%, rgba(226, 197, 142, 0.22) 0%, rgba(201, 166, 107, 0.06) 48%, transparent 76%)",
          }}
        />

        {/* Layer 3: Subtle Architectural Converging Pathways Golden Hairline */}
        <div
          ref={desktopArchRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-55"
          >
            <defs>
              <linearGradient
                id="hero-gold-thread"
                x1="0"
                y1="900"
                x2="1100"
                y2="180"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C9A66B" stopOpacity="0" />
                <stop offset="45%" stopColor="#E2C58E" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#F5EFE4" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Delicate left & right converging curves echoing the hillside paths */}
            <path
              data-dh-converge
              d="M 110 900 C 310 660, 560 540, 886 356"
              stroke="url(#hero-gold-thread)"
              strokeWidth="1.15"
            />
            <path
              data-dh-converge
              d="M 1340 900 C 1180 680, 1040 530, 886 356"
              stroke="url(#hero-gold-thread)"
              strokeWidth="1.15"
            />
            {/* Whisper-thin lancet arch horizon framing the right composition */}
            <path
              data-dh-converge
              d="M 620 900 V 380 C 620 212, 748 110, 886 84 C 1024 110, 1152 212, 1152 380 V 900"
              stroke="#E2C58E"
              strokeOpacity="0.22"
              strokeWidth="0.95"
            />
          </svg>
        </div>

        {/* Layer 4: Discreet Luminous Dust Motes */}
        <GoldenLightCanvas density={34} tone="warm" interactive />

        {/* Layer 5: Editorial Typography & Single Clear Primary Action */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1340px] flex-1 items-center px-8 pt-[86px]">
          <div className="max-w-[650px]">
            <div
              data-dh-eyebrow
              className="inline-flex items-center gap-3 text-gold-light"
            >
              <span
                className="h-px w-8 bg-gold-light/70"
                aria-hidden="true"
              />
              <span className="type-eyebrow">
                VOCARE · FÉ, ENCONTRO E COMUNIDADE
              </span>
            </div>

            <h1
              aria-label="O amor também é uma vocação."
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
                    className="inline-block italic text-gold-light will-change-transform"
                  >
                    vocação.
                  </span>
                </span>
              </span>
            </h1>

            <p
              data-dh-sub
              className="mt-6 max-w-[46ch] text-[17px] leading-[1.66] text-ivory/86"
            >
              Conheça pessoas que compartilham sua fé, seus valores e seu
              propósito de vida.
            </p>

            <div
              data-dh-actions
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <a
                href="#jornada"
                className="group inline-flex h-[54px] items-center gap-3 rounded-full bg-ivory px-7 text-[15px] font-medium text-evergreen shadow-[0_18px_38px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-gold-mist hover:shadow-[0_22px_44px_-12px_rgba(201,166,107,0.38)]"
              >
                <span>Iniciar a jornada</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#aplicativo"
                className="group inline-flex h-[54px] items-center gap-2 rounded-full border border-ivory/25 bg-vespers/30 px-6 text-[14.5px] font-medium text-ivory/92 backdrop-blur-md transition-all duration-300 hover:border-gold-light/60 hover:bg-vespers/50 hover:text-ivory"
              >
                <span>Ver o aplicativo por dentro</span>
              </a>
            </div>
          </div>
        </div>

        {/* Layer 6: Quiet Bottom Rail — Pre-Launch Context & Scroll Thread */}
        <div
          data-dh-footer
          className="relative z-20 mx-auto flex w-full max-w-[1340px] items-end justify-between px-8 pb-8"
        >
          <div className="flex items-center gap-3 text-[12.5px] text-ivory/74">
            <span
              className="h-1.5 w-1.5 rounded-full bg-gold-light"
              aria-hidden="true"
            />
            <span>
              Em preparação · Piloto adulto (18+) para Campinas e região
            </span>
          </div>

          <a
            href="#jornada"
            aria-label="Rolar para o primeiro capítulo"
            className="group flex items-center gap-3 text-[11.5px] font-medium tracking-[0.16em] text-ivory/72 uppercase transition-colors hover:text-gold-light"
          >
            <span>Continuar</span>
            <span className="relative flex h-9 w-[1.5px] overflow-hidden bg-ivory/20">
              <span className="animate-vocare-scroll-pulse h-1/2 w-full bg-gold-light" />
            </span>
          </a>
        </div>
      </div>

      {/* ================================================================== */}
      {/* DEDICATED MOBILE HERO (< lg) — Crafted Specifically for 320–430px  */}
      {/* Stone archway frames the golden path; clean upper/lower legibility */}
      {/* ================================================================== */}
      <div
        ref={mobileRootRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden lg:hidden"
      >
        {/* Full-bleed 9:16 vertical arch photograph */}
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
          {/* Controlled upper & lower scrim leaving the central sunlit arch radiant */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11, 29, 24, 0.84) 0%, rgba(11, 29, 24, 0.56) 27%, rgba(11, 29, 24, 0.14) 50%, rgba(11, 29, 24, 0.56) 72%, rgba(11, 29, 24, 0.94) 100%)",
            }}
          />
        </div>

        {/* Lightweight mobile golden dust particles */}
        <GoldenLightCanvas density={16} tone="warm" interactive={false} />

        {/* TOP ZONE: Eyebrow + Monumental Editorial Headline */}
        <div className="relative z-20 mx-auto w-full max-w-[430px] px-5 pt-[88px] text-center sm:px-7">
          <p
            data-mh-eyebrow
            className="type-eyebrow inline-flex items-center justify-center gap-2 text-gold-light"
          >
            <span className="h-px w-4 bg-gold-light/65" aria-hidden="true" />
            <span>VOCARE · FÉ E PROPÓSITO</span>
            <span className="h-px w-4 bg-gold-light/65" aria-hidden="true" />
          </p>

          <h1
            data-mh-headline
            className="font-editorial mt-3.5 text-[clamp(2.45rem,11.2vw,3.3rem)] font-medium leading-[1.01] tracking-[-0.025em] text-ivory"
          >
            O amor também é uma{" "}
            <span className="italic text-gold-light">vocação.</span>
          </h1>
        </div>

        {/* MIDDLE BREATHING WINDOW: Lets the sunlit stone arch & golden path shine */}
        <div className="min-h-[150px] flex-1 sm:min-h-[210px]" aria-hidden="true" />

        {/* BOTTOM ZONE: Subheadline, Single Clear Primary CTA & Quiet Status */}
        <div
          data-mh-bottom
          className="relative z-20 mx-auto flex w-full max-w-[430px] flex-col items-center px-5 pb-[max(26px,env(safe-area-inset-bottom))] text-center sm:px-7"
        >
          <p className="max-w-[32ch] text-balance text-[15px] leading-[1.6] text-ivory/90 min-[390px]:text-[15.5px]">
            Conheça pessoas que compartilham sua fé, seus valores e seu
            propósito de vida.
          </p>

          <a
            href="#jornada"
            className="mt-5 inline-flex h-[52px] w-full max-w-[320px] items-center justify-center gap-2.5 rounded-full bg-ivory px-6 text-[15px] font-medium text-evergreen shadow-[0_16px_34px_-10px_rgba(0,0,0,0.5)] transition-transform duration-200 active:scale-[0.98]"
          >
            <span>Iniciar a jornada</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#aplicativo"
            className="mt-2.5 inline-flex h-[40px] items-center gap-1.5 text-[13.5px] font-medium text-ivory/82 transition-colors hover:text-gold-light"
          >
            <span>Ver o aplicativo por dentro</span>
            <ArrowDown className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
          </a>

          <p className="mt-3.5 text-[10.5px] tracking-[0.03em] text-ivory/62 min-[360px]:text-[11px]">
            Piloto adulto (18+) · Campinas e região
          </p>
        </div>
      </div>
    </section>
  );
}
