export const ATRIO_BRAND = {
  name: "Átrio",
  legalName: "Átrio",
  slogan: "Do pátio da fé ao encontro diário.",
  heroHeadline: "O amor também é uma vocação.",
  heroSubheadline:
    "Conheça pessoas que compartilham sua fé, seus valores e seu propósito de vida.",
  shortDescription:
    "Um ecossistema católico de relacionamentos autênticos, amizades sólidas e vida comunitária.",
  pilotRegion: "Campinas e região",
  pilotBadge: "Piloto adulto (18+) em preparação · Campinas e região",
  pilotBadgeCompact: "Piloto adulto (18+) · Campinas e região",
  storeLinks: {
    appStore: null as string | null,
    googlePlay: null as string | null,
  },
  domain: "https://atrio.app",
  assets: {
    /** Official Logo 05 — Pombas em Aliança (original medallion from docs/branding/moodboard/assets/logo_5_coram.webp) */
    logoMedallion: "/brand/atrio-logo-05.webp",
    /** Pixel-exact transparent cutout extracted directly from Logo 05 */
    logoCutout: "/brand/atrio-logo-05-cutout.png",
    /** Pixel-exact dark-surface Logo 05 cutout (Liturgical Gold halo + Ivory doves + Mint-Pine olive branch + Terracotta berry) */
    logoDarkCutout: "/brand/atrio-logo-05-dark.png",
    /** Authentic Flutter golden dashboard captures */
    dashboardLight: "/images/app-dashboard-light.png",
    dashboardDark: "/images/app-dashboard-dark.png",
  },
  palette: {
    pine: "#096451",
    pineDeep: "#073D36",
    pineContainerLight: "#D9EFE9",
    night: "#0B202A",
    nightSurface: "#14313B",
    nightElevated: "#204450",
    gold: "#E7B769",
    goldDeep: "#CA852C",
    goldInk: "#825600",
    mint: "#8CE8C6",
    ivory: "#FFFCF6",
    ivoryWarm: "#F7F5EB",
    mutedLight: "#F0F3EC",
    ink: "#122F33",
    secondaryLight: "#4D6268",
    secondaryDark: "#B9CED1",
    terracotta: "#CC6447",
    dividerLight: "#D9E3DA",
    dividerDark: "#284C60",
  },
} as const;
