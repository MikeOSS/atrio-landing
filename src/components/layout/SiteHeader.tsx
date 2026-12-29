"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, Menu, X } from "lucide-react";
import { VocareLogo } from "@/components/brand/VocareMark";

type NavId =
  | "jornada"
  | "aplicativo"
  | "comunidade"
  | "confianca"
  | "perguntas";

const NAV_ITEMS: { id: NavId; label: string; href: string }[] = [
  { id: "jornada", label: "A Jornada", href: "#jornada" },
  { id: "aplicativo", label: "O Aplicativo", href: "#aplicativo" },
  { id: "comunidade", label: "Comunidade", href: "#comunidade" },
  { id: "confianca", label: "Confiança", href: "#confianca" },
  { id: "perguntas", label: "Perguntas", href: "#perguntas" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [isDarkZone, setIsDarkZone] = useState(true);
  const [activeNav, setActiveNav] = useState<NavId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 28);

      const darkSections = document.querySelectorAll<HTMLElement>(
        "[data-header-dark]"
      );
      let inDark = false;
      const probeY = window.innerWidth >= 1024 ? 56 : 44;

      for (const el of darkSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          inDark = true;
          break;
        }
      }
      setIsDarkZone((prev) => (prev === inDark ? prev : inDark));

      let current: NavId | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 160 && r.bottom > 90) {
          current = item.id;
        }
      }
      setActiveNav((prev) => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("vocare:header-refresh", schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("vocare:header-refresh", schedule);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const surfaceClass = isDarkZone
    ? scrolled
      ? "header-glass-dark border-b border-ivory/10 shadow-[0_8px_30px_rgba(0,0,0,0.22)]"
      : "border-b border-transparent bg-transparent"
    : "header-glass-light border-b border-stone/90 shadow-[0_4px_24px_rgba(25,61,50,0.05)]";

  return (
    <header
      data-header-theme={isDarkZone ? "dark" : "light"}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${surfaceClass}`}
    >
      <div className="mx-auto flex h-[62px] max-w-[1340px] items-center justify-between px-5 sm:px-8 lg:h-[74px]">
        <a
          href="#inicio"
          aria-label="Vocare, voltar ao início"
          className="group inline-flex items-center rounded-full py-1 transition-opacity duration-200 hover:opacity-90"
        >
          <VocareLogo inverted={isDarkZone} />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? "location" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                  isDarkZone
                    ? active
                      ? "text-ivory"
                      : "text-ivory/74 hover:bg-ivory/[0.06] hover:text-ivory"
                    : active
                      ? "text-evergreen"
                      : "text-muted hover:bg-evergreen/[0.05] hover:text-evergreen"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-1 left-1/2 h-[1.5px] w-4 -translate-x-1/2 rounded-full transition-all duration-300 ${
                    isDarkZone ? "bg-gold-light" : "bg-gold-ink"
                  } ${active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#proposito"
            className={`group hidden h-9.5 items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium transition-all duration-250 sm:inline-flex ${
              isDarkZone
                ? "border-gold/45 bg-ivory/[0.06] text-ivory backdrop-blur-sm hover:border-gold-light hover:bg-gold/15"
                : "border-evergreen/20 bg-evergreen text-ivory hover:bg-evergreen-hover"
            }`}
          >
            <span>Sobre o piloto</span>
            <ArrowDownRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="vocare-mobile-nav"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isDarkZone
                ? "border-ivory/20 bg-vespers/40 text-ivory backdrop-blur-md hover:border-gold/50"
                : "border-stone-strong bg-parchment text-evergreen hover:border-evergreen/40"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[62px] z-40 bg-vespers/45 backdrop-blur-[4px] lg:hidden"
          />
          <div
            id="vocare-mobile-nav"
            className={`relative z-50 border-t px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden ${
              isDarkZone
                ? "border-ivory/10 bg-vespers/96 text-ivory shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                : "border-stone bg-parchment/98 text-evergreen shadow-[0_24px_48px_rgba(16,42,34,0.12)]"
            }`}
          >
            <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeNav === item.id;
                return (
                  <a
                    key={`mob-${item.id}`}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-[15.5px] font-medium transition-colors ${
                      isDarkZone
                        ? active
                          ? "bg-ivory/10 text-gold-light"
                          : "text-ivory/82 hover:bg-ivory/[0.06]"
                        : active
                          ? "bg-evergreen/10 text-evergreen"
                          : "text-graphite-soft hover:bg-evergreen/[0.05]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div
              className={`mt-4 border-t pt-4 ${
                isDarkZone ? "border-ivory/10" : "border-stone"
              }`}
            >
              <a
                href="#proposito"
                onClick={() => setMobileOpen(false)}
                className={`flex h-11.5 w-full items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-medium transition-colors ${
                  isDarkZone
                    ? "bg-gold text-vespers hover:bg-gold-light"
                    : "bg-evergreen text-ivory hover:bg-evergreen-hover"
                }`}
              >
                <span>Conhecer o momento do piloto</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
