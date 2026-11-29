import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || `https://${siteConfig.handle}.com`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Desarrollador full-stack de productos digitales`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seoDescription,
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Desarrollador full-stack de productos digitales`,
    description: siteConfig.seoDescription,
    images: [
      {
        url: "/images/case-fintech-dark.jpg",
        width: 1600,
        height: 900,
        alt: `${siteConfig.name}, desarrollo de productos digitales a medida`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Desarrollador full-stack`,
    description: siteConfig.seoDescription,
    images: ["/images/case-fintech-dark.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-background text-foreground font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
