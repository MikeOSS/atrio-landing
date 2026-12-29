"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, Menu, X } from "lucide-react";
import { AtrioLogo } from "@/components/brand/AtrioBrand";
import { ATRIO_BRAND } from "@/config/brand";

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
    window.addEventListener("atrio:header-refresh", schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("atrio:header-refresh", schedule);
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
      ? "header-glass-dark border-b border-ivory/10 shadow-[0_8px_30px_rgba(0,0,0,0.28)]"
      : "border-b border-transparent bg-transparent"
    : "header-glass-light border-b border-divider shadow-[0_4px_24px_rgba(7,61,54,0.06)]";

  return (
    <header
      data-header-theme={isDarkZone ? "dark" : "light"}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${surfaceClass}`}
    >
      <div className="mx-auto flex h-[62px] max-w-[1340px] items-center justify-between px-5 sm:px-8 lg:h-[74px]">
        <a
          href="#inicio"
          aria-label={`${ATRIO_BRAND.name}, voltar ao início`}
          className="group inline-flex items-center rounded-full py-1 transition-opacity duration-200 hover:opacity-90"
        >
          <AtrioLogo inverted={isDarkZone} />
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
                className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
                  isDarkZone
                    ? active
                      ? "text-ivory"
                      : "text-ivory/76 hover:bg-ivory/[0.06] hover:text-ivory"
                    : active
                      ? "text-pine-deep"
                      : "text-muted hover:bg-pine/[0.06] hover:text-pine-deep"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full transition-all duration-300 ${
                    isDarkZone ? "bg-mint" : "bg-pine"
                  } ${active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#proposito"
            className={`group hidden h-9.5 items-center gap-1.5 rounded-full border px-4 text-[13px] font-semibold transition-all duration-250 sm:inline-flex ${
              isDarkZone
                ? "border-gold/50 bg-night/45 text-ivory backdrop-blur-md hover:border-gold hover:bg-gold/18"
                : "border-pine bg-pine text-white hover:bg-pine-hover"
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
            aria-controls="atrio-mobile-nav"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isDarkZone
                ? "border-ivory/22 bg-night/55 text-ivory backdrop-blur-md hover:border-gold/60"
                : "border-divider bg-surface text-ink hover:border-pine/45"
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
            className="fixed inset-0 top-[62px] z-40 bg-night/50 backdrop-blur-[4px] lg:hidden"
          />
          <div
            id="atrio-mobile-nav"
            className={`relative z-50 border-t px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden ${
              isDarkZone
                ? "border-ivory/10 bg-night/96 text-ivory shadow-[0_24px_48px_rgba(0,0,0,0.48)]"
                : "border-divider bg-ivory/98 text-ink shadow-[0_24px_48px_rgba(7,61,54,0.12)]"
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
                    className={`flex min-h-[48px] items-center justify-between rounded-2xl px-3.5 text-[15.5px] font-semibold transition-colors ${
                      isDarkZone
                        ? active
                          ? "bg-ivory/10 text-mint"
                          : "text-ivory/82 hover:bg-ivory/[0.06]"
                        : active
                          ? "bg-pine-soft text-pine-deep"
                          : "text-ink-soft hover:bg-muted-botanical"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isDarkZone ? "bg-mint" : "bg-pine"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div
              className={`mt-4 border-t pt-4 ${
                isDarkZone ? "border-ivory/10" : "border-divider"
              }`}
            >
              <a
                href="#proposito"
                onClick={() => setMobileOpen(false)}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-bold transition-colors ${
                  isDarkZone
                    ? "bg-mint text-ink hover:bg-ivory"
                    : "bg-pine text-white hover:bg-pine-hover"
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
