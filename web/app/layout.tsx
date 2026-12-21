import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";

import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/ui/JsonLd";
import { getHomeData, getSiteData } from "@/lib/data";
import { env } from "@/lib/env";
import { urlForImage } from "@/lib/sanity/image";
import { getVisibleSections } from "@/lib/sections";
import { absoluteUrl, FALLBACK, siteDescription, siteTitle } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#0c0d10",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getSiteData();
  const title = siteTitle(settings, profile);
  const description = siteDescription(settings);
  const ogImage = urlForImage(
    settings?.ogImage ?? profile?.profileImage,
    1200,
    630,
  );

  return {
    metadataBase: new URL(`${env.siteUrl}${env.basePath}/`),
    title: {
      default: title,
      template: `%s — ${profile?.fullName || FALLBACK.name}`,
    },
    description,
    keywords: settings?.keywords ?? undefined,
    authors: [
      { name: profile?.fullName || FALLBACK.name, url: absoluteUrl("/") },
    ],
    creator: profile?.fullName || FALLBACK.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: absoluteUrl("/"),
      siteName: profile?.fullName || FALLBACK.name,
      title,
      description,
      locale: "en_US",
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: settings?.ogImage?.alt ?? title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: { index: true, follow: true },
    formatDetection: { email: false, telephone: false, address: false },
  };
}

/** Adds `js-motion` before first paint so reveal targets start hidden only when animations will run. */
const motionBootstrap = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('js-motion')},2500)}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [{ settings, profile }, home] = await Promise.all([
    getSiteData(),
    getHomeData(),
  ]);
  const name = profile?.fullName || FALLBACK.name;
  const brand = settings?.brand || FALLBACK.brand;
  const sameAs = (profile?.socialLinks ?? [])
    .map((link) => link?.url)
    .filter((url): url is string => Boolean(url && url.startsWith("http")));
  if (profile?.primaryWebsite) sameAs.push(profile.primaryWebsite);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: absoluteUrl("/"),
    jobTitle: profile?.headline || FALLBACK.headline,
    ...(profile?.intro ? { description: profile.intro } : {}),
    ...(profile?.email ? { email: `mailto:${profile.email}` } : {}),
    ...(profile?.profileImage?.asset
      ? { image: urlForImage(profile.profileImage, 800) }
      : {}),
    ...(profile?.location
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: profile.location,
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    knowsAbout: home.skills
      .flatMap((category) => category.skills ?? [])
      .slice(0, 30),
  };

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body id="top">
        <JsonLd data={person} />
        <Navbar
          brand={brand}
          items={getVisibleSections(home)}
          availability={profile?.availability ?? null}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer
          name={name}
          brand={brand}
          note={settings?.footerNote}
          profile={profile}
        />
      </body>
    </html>
  );
}
