"use client";

import { useRef } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { TRUST_PILLARS } from "@/data/vocare-content";

export function TrustSafetySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const gsap = ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = root.querySelectorAll<HTMLElement>("[data-trust-item]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 74%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="confianca"
      ref={sectionRef}
      data-header-dark
      className="relative w-full overflow-x-clip bg-evergreen py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Subtle overhead sanctuary golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 0%, rgba(201, 166, 107, 0.14) 0%, rgba(11, 29, 24, 0.4) 68%, rgba(11, 29, 24, 0.72) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-ivory/12 pb-10 lg:grid-cols-12 lg:pb-12">
          <div data-trust-item className="lg:col-span-7">
            <p className="type-eyebrow inline-flex items-center gap-2 text-gold-light">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SEGURANÇA, PRIVACIDADE E DIGNIDADE</span>
            </p>
            <h2 className="type-chapter mt-3 text-ivory">
              Confiança construída na{" "}
              <span className="italic text-gold-light">arquitetura</span>, não
              apenas no discurso.
            </h2>
          </div>

          <div data-trust-item className="lg:col-span-5">
            <p className="type-body-editorial text-ivory/78">
              Segurança, bloqueio, denúncia e direitos do titular são sempre
              gratuitos no Vocare. Nenhuma funcionalidade é liberada para o
              público sem revisão rigorosa de privacidade e proteção.
            </p>
          </div>
        </div>

        {/* Editorial 2x2 Architectural Trust Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              data-trust-item
              className="group relative flex flex-col justify-between rounded-[24px] border border-ivory/12 bg-sanctuary/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-gold/45 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="type-eyebrow text-gold-light">
                    {pillar.eyebrow}
                  </span>
                  <span className="font-editorial text-[26px] leading-none text-ivory/28 tabular-nums transition-colors group-hover:text-gold-light/70">
                    {pillar.code}
                  </span>
                </div>

                <h3 className="font-editorial mt-3.5 text-[27px] font-medium leading-[1.15] text-ivory">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.66] text-ivory/76">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/35 via-ivory/10 to-transparent" />
            </article>
          ))}
        </div>

        {/* Quiet Transparency Strip */}
        <div
          data-trust-item
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-gold/28 bg-vespers/65 px-6 py-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <Lock
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-light"
              aria-hidden="true"
            />
            <p className="text-[13.5px] leading-[1.58] text-ivory/84">
              <strong className="font-semibold text-ivory">
                Compromisso de transparência:
              </strong>{" "}
              esta página não coleta dados pessoais, não utiliza cookies de
              rastreamento publicitário e mantém qualquer lista de espera
              desativada até a aprovação formal da infraestrutura e do RIPD.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-ivory/18 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-gold-light uppercase">
            LGPD · Privacidade primeiro
          </span>
        </div>
      </div>
    </section>
  );
}
