"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/vocare-content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="perguntas"
      className="paper-grain relative w-full border-t border-stone bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="type-eyebrow text-gold-ink">PERGUNTAS FREQUENTES</p>
            <h2 className="type-chapter mt-3 text-evergreen">
              Respostas claras sobre o{" "}
              <span className="italic">propósito</span> e o momento atual.
            </h2>
            <p className="type-body-editorial mt-4 text-muted">
              Acreditamos que confiança começa pela franqueza: aqui explicamos o
              que já está desenhado no aplicativo e o que permanece fechado até
              a autorização do piloto.
            </p>
          </div>

          {/* Right Refined Editorial Accordion */}
          <div className="divide-y divide-stone border-y border-stone lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `vocare-faq-panel-${idx}`;
              const btnId = `vocare-faq-btn-${idx}`;

              return (
                <div key={item.question} className="py-1">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-editorial text-[22px] font-medium leading-[1.22] text-evergreen transition-colors group-hover:text-olive-deep sm:text-[24px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-evergreen bg-evergreen text-ivory"
                            : "border-stone-strong bg-alabaster text-evergreen group-hover:border-evergreen/45"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-[15px] leading-[1.68] text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
