"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUp, Compass, ShieldCheck } from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { VocareMark } from "@/components/brand/VocareMark";
import { GoldenLightCanvas } from "@/components/motion/GoldenLightCanvas";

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

export function ClosingFinaleSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const reveals = root.querySelectorAll<HTMLElement>("[data-fin-reveal]");
      gsap.fromTo(
        reveals,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.84,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            once: true,
          },
        }
      );

      const bgPhoto = root.querySelector<HTMLElement>("[data-fin-bg]");
      if (bgPhoto && window.innerWidth >= 1024) {
        gsap.fromTo(
          bgPhoto,
          { scale: 1.09 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.7,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="proposito"
      ref={sectionRef}
      data-header-dark
      className="relative w-full overflow-hidden bg-vespers text-ivory"
    >
      {/* Full-Bleed Atmospheric Cloister Arches Photograph echoing Hero Light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-fin-bg className="relative h-full w-full">
          <Image
            src="/images/sacred-arch-finale.jpg"
            alt="Raios dourados de luz natural atravessando arcos de pedra de um claustro em penumbra serena"
            fill
            sizes="100vw"
            quality={88}
            className="object-cover object-center opacity-55"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 29, 24, 0.86) 0%, rgba(16, 42, 34, 0.62) 38%, rgba(11, 29, 24, 0.88) 78%, rgba(11, 29, 24, 0.98) 100%)",
          }}
        />
        {/* Golden bottom horizon aura echoing the Hero sunrise */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[52vh]"
          style={{
            background:
              "radial-gradient(ellipse 68% 42% at 50% 100%, rgba(201, 166, 107, 0.24) 0%, rgba(82, 117, 101, 0.12) 45%, transparent 78%)",
          }}
        />
      </div>

      {/* Echoing Hero's subtle golden dust motes */}
      <GoldenLightCanvas density={26} tone="vespers" interactive />

      {/* Echoing Hero's converging pathways golden SVG hairline framed cleanly around the arch */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-22"
      >
        <path
          d="M 40 760 C 160 520, 260 320, 410 140"
          stroke="#E2C58E"
          strokeWidth="1"
        />
        <path
          d="M 1400 760 C 1280 520, 1180 320, 1030 140"
          stroke="#E2C58E"
          strokeWidth="1"
        />
      </svg>

      {/* Main Emotional Finale Content */}
      <div className="relative z-10 mx-auto max-w-[1340px] px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <div
            data-fin-reveal
            className="flex h-[96px] w-[82px] items-center justify-center rounded-t-full border border-gold/45 bg-vespers/40 backdrop-blur-md"
          >
            <VocareMark
              className="h-12 w-10"
              strokeColor="#F5EFE4"
              accentColor="#E2C58E"
            />
          </div>

          <p data-fin-reveal className="type-eyebrow mt-7 text-gold-light">
            CAPÍTULO FINAL · O PROPÓSITO
          </p>

          <h2
            data-fin-reveal
            className="font-editorial mt-4 text-[clamp(2.45rem,5.4vw,4.5rem)] font-medium leading-[1.01] tracking-[-0.024em] text-ivory"
          >
            Onde dois caminhos se reconhecem na{" "}
            <span className="italic text-gold-light">mesma direção.</span>
          </h2>

          <p
            data-fin-reveal
            className="mt-5 max-w-[54ch] text-balance text-[15.5px] leading-[1.68] text-ivory/82 sm:text-[16.5px]"
          >
            O Vocare está sendo preparado com responsabilidade técnica, cuidado
            pastoral e respeito integral à privacidade antes de abrir suas
            portas ao público.
          </p>

          {/* Transparent Pre-Launch Status Card (Strict Launch Restraint Compliance) */}
          <div
            data-fin-reveal
            className="mt-9 w-full max-w-[600px] rounded-[26px] border border-gold/30 bg-vespers/75 p-6 text-left backdrop-blur-md sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-gold-light uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold-light"
                  aria-hidden="true"
                />
                <span>Em preparação · Sem lançamento público ainda</span>
              </span>
              <span className="text-[11.5px] text-ivory/65">
                Piloto adulto 18+ · Campinas e RMC
              </span>
            </div>

            <p className="mt-4 text-[14px] leading-[1.64] text-ivory/84">
              O aplicativo ainda não está disponível na App Store nem no Google
              Play. A lista de espera permanece desativada até a conclusão da
              infraestrutura de produção, dos termos aprovados e da revisão
              jurídica LGPD — nenhum dado pessoal é coletado nesta página.
            </p>

            <div className="mt-5 flex flex-col gap-3 border-t border-ivory/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2 text-[12.5px] text-ivory/75">
                <ShieldCheck
                  className="h-4 w-4 text-gold-light"
                  aria-hidden="true"
                />
                <span>Zero coleta de dados · Conteúdo demonstrativo sintético</span>
              </span>
              <a
                href="#aplicativo"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-ivory px-5 text-[13px] font-medium text-evergreen transition-colors hover:bg-gold-mist"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rever o aplicativo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Vocare Brand Signature */}
        <footer className="mt-20 sm:mt-24">
          <div
            data-fin-reveal
            className="flex flex-col items-center justify-center pb-10 sm:pb-12"
          >
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <VocareMark
                className="h-[54px] w-[46px] shrink-0 sm:h-[84px] sm:w-[70px] lg:h-[108px] lg:w-[90px]"
                strokeColor="#F5EFE4"
                accentColor="#DFC08A"
              />
              <span
                className="font-editorial text-[clamp(4.1rem,14vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.025em] text-ivory"
                style={{
                  textShadow: "0 16px 48px rgba(0, 0, 0, 0.35)",
                }}
              >
                Vocare
              </span>
            </div>
          </div>

          {/* Minimalist Editorial Footer Rail Below Monumental Wordmark */}
          <div className="grid grid-cols-1 gap-8 border-t border-ivory/12 pt-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-[22px] text-ivory">
                O amor também é uma vocação.
              </p>
              <p className="mt-2 max-w-[38ch] text-[13px] leading-[1.64] text-ivory/68">
                Ecossistema católico de relacionamentos autênticos, amizades
                sólidas e vida comunitária em preparação para adultos em
                Campinas e região.
              </p>
            </div>

            <nav
              aria-label="Navegação do rodapé"
              className="grid grid-cols-2 gap-8 md:col-span-5"
            >
              {FOOTER_NAV.map((col) => (
                <div key={col.title}>
                  <p className="type-eyebrow text-gold-light">{col.title}</p>
                  <ul className="mt-3 space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[13.5px] text-ivory/74 transition-colors hover:text-ivory"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="flex items-start md:col-span-2 md:justify-end">
              <a
                href="#inicio"
                aria-label="Voltar ao topo da página"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-ivory/20 px-4 text-[12.5px] font-medium text-ivory/82 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <span>Topo</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-ivory/10 pt-5 text-[11.5px] text-ivory/56 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Vocare. Todos os direitos reservados.</p>
            <p className="tracking-[0.04em] uppercase">
              Pré-lançamento · Dados demonstrativos sintéticos · Sem coleta de
              dados
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
