import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Share_Tech_Mono } from "next/font/google";
import { content, hasLocale, locales } from "./content";
import { Header, Footer } from "./site-chrome";
import ScrollReveal from "./scroll-reveal";
import "../globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const mono = Share_Tech_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://azimstudio.vercel.app";

const themeScript = `try{var t=new URLSearchParams(location.search).get("theme");if(t==="light"||t==="dark")localStorage.setItem("theme",t);document.documentElement.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#130b0d" },
    { media: "(prefers-color-scheme: light)", color: "#f3e9ea" },
  ],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = content[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { es: "/es", en: "/en" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      siteName: "AZIM",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "AZIM · Admin Zaid Ibáñez Martínez",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = content[lang];
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${display.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.type-live{visibility:visible!important}.type-ghost{visibility:hidden!important}section:not(.hero){opacity:1!important;transform:none!important}.card,.tl>li,.skill-group{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip" href="#main">
          {lang === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <ScrollReveal />
        <Footer t={t} />
      </body>
    </html>
  );
}
