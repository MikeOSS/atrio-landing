"use client";

import Image from "next/image";
import type { ReactNode } from "react";

export type PhoneMockupSize = "hero-mobile" | "hero-desktop" | "stage" | "showcase" | "carousel";

interface RealisticPhoneMockupProps {
  /** Path to the authentic 3x Retina Flutter capture (390:844 aspect ratio) */
  src?: string;
  /** Accessible alt text for the screen capture */
  alt?: string;
  /** Optional custom layered content (e.g. Scroll-telling screen cross-fades) */
  children?: ReactNode;
  /** Calibrated proportions for each landing context */
  size?: PhoneMockupSize;
  /** Lighting & ambient shadow calibration */
  surface?: "dark" | "light";
  /** Eagerly load above-the-fold hero capture */
  priority?: boolean;
  /** Status bar ink color (matches Flutter top safe area background) */
  statusTone?: "dark-ink" | "light-ink";
  /** Optional transparent bottom-bar interactive tab overlay */
  bottomBarOverlay?: ReactNode;
  className?: string;
}

const SIZE_PRESETS: Record<
  PhoneMockupSize,
  {
    width: string;
    outerRadius: string;
    bezelPadding: string;
    innerRadius: string;
    islandSize: string;
    statusText: string;
    statusPad: string;
    iconScale: string;
    showButtons: boolean;
    sizesAttr: string;
  }
> = {
  "hero-mobile": {
    width: "w-[116px] min-[360px]:w-[152px] min-[390px]:w-[168px]",
    outerRadius: "rounded-[23px] min-[360px]:rounded-[29px]",
    bezelPadding: "p-[3.5px] min-[360px]:p-[4.5px]",
    innerRadius: "rounded-[19.5px] min-[360px]:rounded-[24.5px]",
    islandSize: "h-[9.5px] w-[36px] min-[360px]:h-[12px] min-[360px]:w-[46px]",
    statusText: "text-[6.2px] min-[360px]:text-[7.5px]",
    statusPad: "px-2.5 pt-[4px] min-[360px]:px-3.5 min-[360px]:pt-[6px]",
    iconScale: "h-[6px] min-[360px]:h-[7px] w-auto",
    showButtons: false,
    sizesAttr: "(max-width: 430px) 190px, 240px",
  },
  "hero-desktop": {
    width: "w-[222px] xl:w-[238px]",
    outerRadius: "rounded-[38px] xl:rounded-[40px]",
    bezelPadding: "p-[6px] xl:p-[6.5px]",
    innerRadius: "rounded-[32px] xl:rounded-[33.5px]",
    islandSize: "h-[15px] w-[60px] xl:h-[16px] xl:w-[64px]",
    statusText: "text-[9px] xl:text-[9.5px]",
    statusPad: "px-4 pt-[7px] xl:px-[18px] xl:pt-[8px]",
    iconScale: "h-[8.5px] w-auto",
    showButtons: true,
    sizesAttr: "(min-width: 1280px) 280px, 250px",
  },
  stage: {
    width: "w-[208px] xl:w-[222px]",
    outerRadius: "rounded-[36px] xl:rounded-[38px]",
    bezelPadding: "p-[5.5px] xl:p-[6px]",
    innerRadius: "rounded-[30.5px] xl:rounded-[32px]",
    islandSize: "h-[14px] w-[56px] xl:h-[15px] xl:w-[60px]",
    statusText: "text-[8.5px] xl:text-[9px]",
    statusPad: "px-3.5 pt-[6.5px] xl:px-4 xl:pt-[7px]",
    iconScale: "h-[8px] w-auto",
    showButtons: true,
    sizesAttr: "260px",
  },
  showcase: {
    width: "w-[286px] xl:w-[304px]",
    outerRadius: "rounded-[46px] xl:rounded-[48px]",
    bezelPadding: "p-[7px] xl:p-[7.5px]",
    innerRadius: "rounded-[39px] xl:rounded-[40.5px]",
    islandSize: "h-[18px] w-[76px] xl:h-[19px] xl:w-[82px]",
    statusText: "text-[10.5px] xl:text-[11px]",
    statusPad: "px-5 pt-[9px] xl:px-6 xl:pt-[10px]",
    iconScale: "h-[10px] w-auto",
    showButtons: true,
    sizesAttr: "(min-width: 1280px) 340px, 310px",
  },
  carousel: {
    width: "w-[220px] min-[360px]:w-[238px] min-[390px]:w-[252px]",
    outerRadius: "rounded-[38px] min-[390px]:rounded-[42px]",
    bezelPadding: "p-[5.5px] min-[390px]:p-[6px]",
    innerRadius: "rounded-[32.5px] min-[390px]:rounded-[36px]",
    islandSize: "h-[15px] w-[62px] min-[390px]:h-[16px] min-[390px]:w-[68px]",
    statusText: "text-[9px] min-[390px]:text-[9.5px]",
    statusPad: "px-4 pt-[7.5px] min-[390px]:px-5 min-[390px]:pt-[8.5px]",
    iconScale: "h-[8.5px] w-auto",
    showButtons: true,
    sizesAttr: "(max-width: 480px) 280px, 300px",
  },
};

const SHADOW_BY_SURFACE = {
  dark:
    "shadow-[0_38px_82px_-16px_rgba(4,12,16,0.82),0_18px_38px_-12px_rgba(7,61,54,0.48),0_2px_8px_rgba(0,0,0,0.42)]",
  light:
    "shadow-[0_34px_70px_-18px_rgba(11,32,42,0.28),0_14px_28px_-12px_rgba(7,61,54,0.18),0_2px_6px_rgba(11,32,42,0.08)]",
} as const;

function StatusIcons({
  tone,
  className,
}: {
  tone: "dark-ink" | "light-ink";
  className: string;
}) {
  const fill = tone === "dark-ink" ? "#122F33" : "#FFFCF6";
  return (
    <span className="inline-flex items-center gap-[4px]" aria-hidden="true">
      {/* Cellular 4 bars */}
      <svg
        viewBox="0 0 16 11"
        fill="none"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0.5" y="7" width="2.5" height="3.5" rx="0.8" fill={fill} />
        <rect x="4.5" y="5" width="2.5" height="5.5" rx="0.8" fill={fill} />
        <rect x="8.5" y="2.8" width="2.5" height="7.7" rx="0.8" fill={fill} />
        <rect x="12.5" y="0.6" width="2.5" height="9.9" rx="0.8" fill={fill} />
      </svg>
      {/* Battery */}
      <svg
        viewBox="0 0 23 11"
        fill="none"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="0.75"
          y="0.75"
          width="18.5"
          height="9.5"
          rx="2.6"
          stroke={fill}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect x="2.4" y="2.4" width="14.5" height="6.2" rx="1.4" fill={fill} />
        <path
          d="M20.6 3.7C21.45 4.05 22 4.72 22 5.5C22 6.28 21.45 6.95 20.6 7.3V3.7Z"
          fill={fill}
          fillOpacity="0.5"
        />
      </svg>
    </span>
  );
}

/**
 * Industrial-grade smartphone presentation hardware calibrated to the exact
 * 390:844 aspect ratio of the authentic 3x Retina Flutter captures (1170x2532).
 */
export function RealisticPhoneMockup({
  src,
  alt = "",
  children,
  size = "showcase",
  surface = "light",
  priority = false,
  statusTone = "dark-ink",
  bottomBarOverlay,
  className = "",
}: RealisticPhoneMockupProps) {
  const preset = SIZE_PRESETS[size];
  const shadow = SHADOW_BY_SURFACE[surface];

  return (
    <div
      className={`relative mx-auto select-none ${preset.width} ${className}`}
    >
      {/* Physical titanium side hardware buttons */}
      {preset.showButtons && (
        <>
          {/* Action / Silent button */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-[15.5%] h-[18px] w-[2.5px] rounded-l-[2px] bg-gradient-to-b from-[#55717B] via-[#26404A] to-[#12252D]"
          />
          {/* Volume Up */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-[23%] h-[34px] w-[2.5px] rounded-l-[2px] bg-gradient-to-b from-[#55717B] via-[#26404A] to-[#12252D]"
          />
          {/* Volume Down */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-[31.5%] h-[34px] w-[2.5px] rounded-l-[2px] bg-gradient-to-b from-[#55717B] via-[#26404A] to-[#12252D]"
          />
          {/* Power / Side button */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[2px] top-[25%] h-[48px] w-[2.5px] rounded-r-[2px] bg-gradient-to-b from-[#55717B] via-[#26404A] to-[#12252D]"
          />
        </>
      )}

      {/* Outer machined titanium anodized frame */}
      <div
        className={`relative ${preset.outerRadius} ${shadow} p-[1.5px]`}
        style={{
          background:
            surface === "dark"
              ? "linear-gradient(142deg, rgba(231,183,105,0.42) 0%, rgba(112,146,158,0.52) 18%, rgba(28,53,63,0.92) 48%, rgba(12,26,33,0.98) 78%, rgba(231,183,105,0.28) 100%)"
              : "linear-gradient(142deg, rgba(145,168,176,0.78) 0%, rgba(46,72,82,0.94) 24%, rgba(18,36,44,0.98) 58%, rgba(11,24,31,1) 84%, rgba(122,144,152,0.55) 100%)",
        }}
      >
        {/* Slim matte-obsidian OLED bezel */}
        <div
          className={`relative bg-[#070B0E] ${preset.outerRadius} ${preset.bezelPadding}`}
          style={{
            boxShadow:
              "inset 0 0 0 0.75px rgba(255,252,246,0.12), inset 0 1px 2px rgba(255,255,255,0.08)",
          }}
        >
          {/* Exact 390:844 OLED Viewport (zero crop / zero stretch) */}
          <div
            className={`relative aspect-[390/844] w-full overflow-hidden bg-[#FFFCF6] ${preset.innerRadius}`}
          >
            {/* Primary real Flutter capture or custom layered screen */}
            {children ? (
              <div className="relative h-full w-full">{children}</div>
            ) : src ? (
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes={preset.sizesAttr}
                quality={95}
                className="object-cover object-top"
              />
            ) : null}

            {/* Authentic iOS Status Bar + Dynamic Island inside Flutter's top 44pt safe area */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between ${preset.statusPad}`}
            >
              <span
                className={`font-sans font-semibold leading-none tracking-[-0.02em] tabular-nums ${preset.statusText} ${
                  statusTone === "dark-ink" ? "text-[#122F33]" : "text-[#FFFCF6]"
                }`}
              >
                9:41
              </span>

              {/* Dynamic Island capsule with optical camera glint */}
              <span
                className={`relative flex items-center justify-end rounded-full bg-[#070B0E] pr-[5px] shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.08)] ${preset.islandSize}`}
              >
                <span
                  className="block h-[44%] aspect-square rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 38% 35%, rgba(114,164,218,0.65) 0%, rgba(25,44,68,0.92) 52%, #05080B 100%)",
                  }}
                />
              </span>

              <StatusIcons tone={statusTone} className={preset.iconScale} />
            </div>

            {/* Subtle iOS Home Indicator in bottom safe area */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[4px] z-20 flex justify-center"
            >
              <span className="h-[3px] w-[32%] rounded-full bg-[#122F33]/24" />
            </div>

            {/* Optional interactive bottom tab hotzone overlay */}
            {bottomBarOverlay}

            {/* Subtle natural optical glass reflection + hairline screen edge */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-30 ${preset.innerRadius}`}
              style={{
                background:
                  "linear-gradient(128deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.025) 22%, transparent 45%)",
                boxShadow: "inset 0 0 0 0.75px rgba(18,47,51,0.12)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
