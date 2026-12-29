import React from "react";
import { ATRIO_BRAND } from "@/config/brand";

interface AtrioSymbolProps {
  /**
   * "medallion" uses the original solar-gold Logo 05 medallion (ideal on light Ivory surfaces
   * so the pure ivory doves stand out crisply).
   * "dark-cutout" uses the transparent cutout with Liturgical Gold halo (ideal on Night Petrol / Pine Deep).
   * "cutout" uses the exact original transparent cutout.
   */
  variant?: "medallion" | "dark-cutout" | "cutout";
  className?: string;
  size?: number;
  alt?: string;
}

/**
 * Official Átrio brand symbol: exclusively Logo 05 — Pombas em Aliança
 * sourced directly from docs/branding/moodboard/assets/logo_5_coram.webp.
 */
export function AtrioSymbol({
  variant = "medallion",
  className = "h-9 w-9",
  size = 64,
  alt = "",
}: AtrioSymbolProps) {
  if (variant === "medallion") {
    return (
      <span
        className={`relative inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-[#073D36]/15 shadow-[0_6px_16px_-6px_rgba(7,61,54,0.28)] ${className}`}
      >
        <img
          src={ATRIO_BRAND.assets.logoMedallion}
          alt={alt}
          width={size}
          height={size}
          className="h-full w-full scale-[1.04] object-cover"
        />
      </span>
    );
  }

  const src =
    variant === "dark-cutout"
      ? ATRIO_BRAND.assets.logoDarkCutout
      : ATRIO_BRAND.assets.logoCutout;

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

interface AtrioLogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export function AtrioLogo({
  inverted = false,
  compact = false,
  className = "",
}: AtrioLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AtrioSymbol
        variant={inverted ? "dark-cutout" : "medallion"}
        className={compact ? "h-8 w-8" : "h-9 w-9"}
        size={72}
      />
      {!compact && (
        <span
          className={`font-editorial text-[1.45rem] font-semibold leading-none tracking-[-0.015em] ${
            inverted ? "text-ivory" : "text-ink"
          }`}
        >
          {ATRIO_BRAND.name}
        </span>
      )}
    </span>
  );
}
