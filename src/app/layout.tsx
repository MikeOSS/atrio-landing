import type { Metadata, Viewport } from "next";
import { Figtree, Lora } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ATRIO_BRAND } from "@/config/brand";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${ATRIO_BRAND.name} — ${ATRIO_BRAND.heroHeadline}`,
  description: `${ATRIO_BRAND.heroSubheadline} ${ATRIO_BRAND.shortDescription}`,
  keywords: [
    ATRIO_BRAND.name,
    "relacionamento católico",
    "comunidade católica",
    "amizade católica",
    "encontros com propósito",
    "pátio da fé",
  ],
  openGraph: {
    title: `${ATRIO_BRAND.name} — ${ATRIO_BRAND.heroHeadline}`,
    description: `${ATRIO_BRAND.slogan} ${ATRIO_BRAND.shortDescription}`,
    locale: "pt_BR",
    type: "website",
    siteName: ATRIO_BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${ATRIO_BRAND.name} — ${ATRIO_BRAND.heroHeadline}`,
    description: ATRIO_BRAND.heroSubheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: ATRIO_BRAND.palette.pineDeep,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${figtree.variable}`}>
      <body className="bg-ivory text-ink antialiased selection:bg-gold/30 selection:text-pine-deep">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Ir para o conteúdo principal
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
