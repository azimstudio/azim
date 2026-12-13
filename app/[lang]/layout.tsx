import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import { content, hasLocale, locales } from "./content";
import { Header, Footer } from "./site-chrome";
import PreviewControls from "./preview-controls";
import "../globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

// Aplica el tema guardado (o el del sistema) antes de pintar, para evitar el destello.
const themeScript = `try{var d=document.documentElement;var u=new URLSearchParams(location.search);var q=u.get("palette");if(q&&["amber","blue","slate","red","green","violet","cyan","terracotta"].indexOf(q)>=0)localStorage.setItem("palette",q);var k=u.get("skin");if(k&&["editorial","console","specimen","swiss","academic","geo","brutal"].indexOf(k)>=0){localStorage.setItem("skin",k);if(!q){var r={console:"blue",specimen:"red",swiss:"red",academic:"blue",geo:"terracotta",brutal:"red"}[k];if(r)localStorage.setItem("palette",r)}}var s=localStorage.getItem("skin")||"editorial";var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");d.dataset.theme=t;d.dataset.skin=s;d.dataset.palette=localStorage.getItem("palette")||"amber"}catch(e){}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ec" },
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
    metadataBase: new URL("https://adminzaid.dev"),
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
      className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {lang === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer t={t} />
        <PreviewControls styleLabel={t.nav.style} colorLabel={t.nav.palette} />
      </body>
    </html>
  );
}
