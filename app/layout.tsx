import type { Metadata } from "next";
import SkipLink from "@/src/components/SkipLink";
import WhatsAppButton from "@/src/components/WhatsAppButton";
import "./globals.css";
import "@fontsource-variable/sora/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";

const BASE_URL = "https://encodev.site";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: "Páginas web en Lima desde S/650 | Encodev",
  description:
    "Páginas web desde S/650, cartas digitales para restaurantes y proyectos a medida para negocios en Lima y todo el Perú.",
  keywords: [
    "páginas web en Lima",
    "desarrollo web Lima",
    "páginas web Perú",
    "sistemas web a medida",
    "carta digital para restaurantes",
  ],
  authors: [{ name: "Encodev", url: BASE_URL }],

  alternates: {
    canonical: BASE_URL,
  },

  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Encodev",
    title: "Páginas web en Lima desde S/650 | Encodev",
    description:
      "Páginas web desde S/650, cartas digitales para restaurantes y proyectos a medida para negocios en Lima y todo el Perú.",
    locale: "es_PE",
    images: [
      {
        url: "/og-encodev.png",
        width: 1200,
        height: 630,
        alt: "Encodev: páginas web para tu negocio, desde S/650",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Páginas web en Lima desde S/650 | Encodev",
    description:
      "Páginas web, cartas digitales para restaurantes y proyectos a medida.",
    images: ["/og-encodev.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      data-scroll-behavior="smooth"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SkipLink />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
