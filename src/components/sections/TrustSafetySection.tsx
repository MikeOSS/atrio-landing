"use client";

import { useRef } from "react";
import { KeyRound, Lock } from "lucide-react";
import { ensureGsapRegistered, useGSAP } from "@/lib/gsap";
import { ATRIO_BRAND } from "@/config/brand";
import { TRUST_PILLARS } from "@/data/atrio-content";

/**
 * Trust & Safety section adhering strictly to Design System rules:
 * Night Petrol (#0B202A) & Pine Deep (#073D36) dark palette, Mint Glow (#8CE8C6)
 * & Liturgical Gold (#E7B769) accents, and warm key/lock metaphors (ZERO shields).
 */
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
          stagger: 0.09,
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
      className="relative w-full overflow-x-clip bg-gradient-to-b from-pine-deep via-[#0A2D2E] to-night py-20 text-ivory sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 44% at 82% 8%, rgba(231, 183, 105, 0.14) 0%, transparent 62%), radial-gradient(ellipse 56% 42% at 12% 92%, rgba(140, 232, 198, 0.10) 0%, transparent 58%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-ivory/12 pb-10 lg:grid-cols-12 lg:pb-12">
          <div data-trust-item className="lg:col-span-7">
            <p className="type-eyebrow inline-flex items-center gap-2 text-gold">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SEGURANÇA, PRIVACIDADE E DIGNIDADE</span>
            </p>
            <h2 className="type-chapter mt-3 text-ivory">
              Confiança construída na{" "}
              <span className="italic text-gold">arquitetura</span>, não apenas
              no discurso.
            </h2>
          </div>

          <div data-trust-item className="lg:col-span-5">
            <p className="type-body-editorial text-secondary-dark">
              Segurança, bloqueio, denúncia e direitos do titular são sempre
              gratuitos no {ATRIO_BRAND.name}. Nenhuma funcionalidade é liberada
              para o público sem revisão rigorosa de privacidade e proteção.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              data-trust-item
              className="group relative flex flex-col justify-between rounded-[22px] border border-divider-dark bg-night-surface/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-gold/50 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="type-eyebrow text-mint">
                    {pillar.eyebrow}
                  </span>
                  <span className="font-editorial text-[24px] leading-none text-ivory/28 tabular-nums transition-colors group-hover:text-gold/75">
                    {pillar.code}
                  </span>
                </div>

                <h3 className="font-editorial mt-3.5 text-[24px] font-semibold leading-[1.2] text-ivory">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.66] text-secondary-dark">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/40 via-divider-dark to-transparent" />
            </article>
          ))}
        </div>

        <div
          data-trust-item
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-gold/30 bg-night/75 px-6 py-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <Lock
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold"
              aria-hidden="true"
            />
            <p className="text-[13.5px] leading-[1.58] text-ivory/86">
              <strong className="font-bold text-ivory">
                Compromisso de transparência:
              </strong>{" "}
              esta página não coleta dados pessoais, não utiliza cookies de
              rastreamento publicitário e mantém qualquer lista de espera
              desativada até a aprovação formal da infraestrutura e do RIPD.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-mint uppercase">
            LGPD · Privacidade primeiro
          </span>
        </div>
      </div>
    </section>
  );
}
