"use client";

import { useRef } from "react";
import Image from "next/image";
import { Calendar, Church, HeartHandshake } from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import {
  SYNTHETIC_EVENTS,
  SYNTHETIC_PARISHES,
  SYNTHETIC_PRAYERS,
} from "@/data/vocare-content";

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = root.querySelectorAll<HTMLElement>("[data-comm-reveal]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
        }
      );

      const photo = root.querySelector<HTMLElement>("[data-comm-photo]");
      if (photo && window.innerWidth >= 1024) {
        gsap.fromTo(
          photo,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: photo,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="comunidade"
      ref={sectionRef}
      className="paper-grain relative w-full overflow-x-clip border-t border-stone bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Top Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div data-comm-reveal className="lg:col-span-7">
            <p className="type-eyebrow text-gold-ink">
              ALÉM DO ENCONTRO A DOIS
            </p>
            <h2 className="type-chapter mt-3 text-evergreen">
              Uma comunidade viva que{" "}
              <span className="italic">acolhe fora da tela.</span>
            </h2>
          </div>

          <div data-comm-reveal className="lg:col-span-5">
            <p className="type-body-editorial text-muted">
              A vida cristã nunca foi pensada para ser vivida sozinha. No
              Vocare, eventos presenciais, paróquias e pedidos de oração
              convivem em harmonia — abertos inclusive para quem escolhe manter
              o perfil de descoberta privado.
            </p>
          </div>
        </div>

        {/* Full-Bleed Architectural Photograph with Cloister Framing */}
        <div
          data-comm-reveal
          className="relative mt-10 overflow-hidden rounded-[28px] border border-stone-strong/70 bg-evergreen shadow-editorial sm:mt-12 sm:rounded-[34px]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8.2]">
            <div data-comm-photo className="relative h-full w-full">
              <Image
                src="/images/community-cloister.jpg"
                alt="Jovens adultos reunidos ao ar livre em um claustro paroquial ensolarado compartilhando café, conversa e leitura"
                fill
                sizes="(max-width: 1024px) 100vw, 1300px"
                quality={88}
                className="object-cover object-center"
              />
            </div>

            {/* Subtle warm vignette for caption clarity */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vespers/80 via-vespers/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-5 text-ivory sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-[54ch]">
                <p className="type-eyebrow text-gold-light">
                  VIDA PARTILHADA · CAMPINAS E REGIÃO
                </p>
                <p className="font-editorial mt-1.5 text-[24px] leading-[1.15] sm:text-[32px]">
                  Encontros reais em paróquias, movimentos e momentos de oração.
                </p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-ivory/25 bg-vespers/50 px-3.5 py-1.5 text-[11.5px] font-medium text-ivory/90 backdrop-blur-md">
                Aberto mesmo com perfil privado
              </span>
            </div>
          </div>
        </div>

        {/* Three Editorial Community Pillars (Events · Parishes · Prayer) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
          {/* Pillar 1: Agenda de eventos */}
          <article
            data-comm-reveal
            className="flex flex-col justify-between rounded-[24px] border border-stone bg-alabaster p-6 transition-colors duration-300 hover:border-gold/55"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-evergreen text-gold-light">
                <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <p className="type-eyebrow mt-4 text-gold-ink">
                AGENDA DE EVENTOS
              </p>
              <h3 className="font-editorial mt-1.5 text-[26px] font-medium leading-[1.15] text-evergreen">
                Encontros presenciais com organização clara
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.62] text-muted">
                Veja data, local e organizador aprovado, faça sua inscrição ou
                entre na fila de espera — sem expor automaticamente sua presença
                para outros participantes.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-stone/80 bg-ivory/75 p-3.5">
              <p className="text-[11px] font-bold text-evergreen">
                Exemplo sintético · {SYNTHETIC_EVENTS[1].date}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-graphite">
                {SYNTHETIC_EVENTS[1].title}
              </p>
              <p className="text-[12px] text-muted">
                {SYNTHETIC_EVENTS[1].venue}
              </p>
            </div>
          </article>

          {/* Pillar 2: Paróquias e movimentos */}
          <article
            data-comm-reveal
            className="flex flex-col justify-between rounded-[24px] border border-stone bg-alabaster p-6 transition-colors duration-300 hover:border-gold/55"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-olive-soft text-evergreen">
                <Church className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <p className="type-eyebrow mt-4 text-gold-ink">
                PARÓQUIAS E MOVIMENTOS
              </p>
              <h3 className="font-editorial mt-1.5 text-[26px] font-medium leading-[1.15] text-evergreen">
                Comunidades locais aprovadas e próximas de você
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.62] text-muted">
                Descubra paróquias, grupos de jovens adultos, pastorais e
                movimentos em sua região para aprofundar a convivência na vida
                real.
              </p>
            </div>
            <div className="mt-5 space-y-2 rounded-2xl border border-stone/80 bg-ivory/75 p-3.5">
              {SYNTHETIC_PARISHES.slice(0, 2).map((p) => (
                <div key={p.id} className="text-[12px]">
                  <p className="font-semibold text-graphite">{p.name}</p>
                  <p className="text-muted">{p.address}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Pillar 3: Mural de Oração */}
          <article
            data-comm-reveal
            className="flex flex-col justify-between rounded-[24px] border border-stone bg-alabaster p-6 transition-colors duration-300 hover:border-gold/55"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-mist text-gold-ink">
                <HeartHandshake className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <p className="type-eyebrow mt-4 text-gold-ink">
                MURAL DE ORAÇÃO
              </p>
              <h3 className="font-editorial mt-1.5 text-[26px] font-medium leading-[1.15] text-evergreen">
                Intercessão simples, discreta e sem rankings
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.62] text-muted">
                Partilhe uma intenção com seu nome ou de forma anônima e una-se
                em oração pelos irmãos com um gesto discreto de carinho.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-gold/35 bg-[#FFFDF8] p-3.5">
              <p className="font-app-serif text-[13px] italic leading-[1.52] text-graphite">
                “{SYNTHETIC_PRAYERS[2].text}”
              </p>
              <p className="mt-2 text-[11px] font-semibold text-evergreen">
                Anônimo · Rezei ({SYNTHETIC_PRAYERS[2].initialCount})
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
