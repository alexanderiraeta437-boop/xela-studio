import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { XelaAuthProvider } from "@/context/XelaAuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { XelaIdModal } from "@/components/XelaIdModal";
import { CookieConsent } from "@/components/CookieConsent";
import { ConditionalAnalytics } from "@/components/ConditionalAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xela-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Xela Studio | Aplicaciones y Software",
    template: "%s | Xela Studio",
  },
  description:
    "Portal oficial de Xela Studio: conoce nuestro ecosistema tecnológico, descarga APKs oficiales de Duelo Extremo (Duelix), Radio Hosanna FM y Xelarm, y sincroniza tu cuenta única Xela ID.",
  keywords: [
    "Xela Studio",
    "Xela",
    "Xela ID",
    "Xela Store",
    "Duelo Extremo",
    "Duelix",
    "Radio Hosanna FM",
    "Xelarm",
    "Aplicaciones y Software",
    "Alex Portillo",
    "Desarrollo de Software El Salvador",
  ],
  authors: [{ name: "Alex Portillo", url: siteUrl }],
  creator: "Xela Studio",
  publisher: "Xela Studio",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/logo-xela.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/logo-xela.png",
  },
  openGraph: {
    type: "website",
    locale: "es_SV",
    url: siteUrl,
    siteName: "Xela Studio",
    title: "Xela Studio | Aplicaciones y Software",
    description:
      "Ecosistema oficial de aplicaciones y software de Xela Studio: Duelo Extremo, Radio Hosanna FM, Xelarm y cuenta única Xela ID.",
    images: [
      {
        url: "/images/icondejuego.png",
        width: 512,
        height: 512,
        alt: "Xela Studio Ecosistema de Aplicaciones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xela Studio | Aplicaciones y Software",
    description:
      "Descarga APKs oficiales, juega Duelo Extremo y sincroniza tu ecosistema con Xela ID.",
    images: ["/images/icondejuego.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased">
        <XelaAuthProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <XelaIdModal />
          <CookieConsent />
          <ConditionalAnalytics />
        </XelaAuthProvider>
      </body>
    </html>
  );
}
