import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree, Lora } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vocare — O amor também é uma vocação",
  description:
    "Conheça pessoas que compartilham sua fé, seus valores e seu propósito de vida. Um ecossistema católico de relacionamentos autênticos, amizade e comunidade.",
  keywords: [
    "Vocare",
    "relacionamento católico",
    "comunidade católica",
    "amizade católica",
    "vocação",
    "encontros com propósito",
  ],
  openGraph: {
    title: "Vocare — O amor também é uma vocação",
    description:
      "Um ecossistema humano fundamentado na fé católica: namoro com propósito, amizades autênticas e vida comunitária.",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vocare — O amor também é uma vocação",
    description:
      "Conheça pessoas que compartilham sua fé, seus valores e seu propósito de vida.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#193D32",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${lora.variable} ${figtree.variable}`}
    >
      <body className="bg-ivory text-graphite antialiased selection:bg-gold/30 selection:text-evergreen">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-evergreen focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory"
        >
          Ir para o conteúdo principal
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
