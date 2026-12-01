import type { Metadata } from "next";

export const SITE_URL = "https://www.jiapartment.cz"; // TODO potvrdit finalni domenu
export const SITE_NAME = "JI APARTMENT";
export const SITE_OG_IMAGE = "/photos/10-loznice-manzelska.jpg";

export const locales = ["cs", "en", "de"] as const;
export type Locale = (typeof locales)[number];
export type PageKey = "home" | "privacy";

export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { cs: "/", en: "/en/", de: "/de/" },
  privacy: {
    cs: "/ochrana-osobnich-udaju/",
    en: "/en/privacy/",
    de: "/de/datenschutz/",
  },
};

export const localeLabels: Record<Locale, { short: string; long: string }> = {
  cs: { short: "CZ", long: "Čeština" },
  en: { short: "EN", long: "English" },
  de: { short: "DE", long: "Deutsch" },
};

export const ogLocale: Record<Locale, string> = {
  cs: "cs_CZ",
  en: "en_GB",
  de: "de_DE",
};

const ogImageAlt: Record<Locale, string> = {
  cs: "Manželská postel v ložnici apartmánu v Modřicích",
  en: "Double bed in the bedroom of JI APARTMENT in Modřice",
  de: "Doppelbett im Schlafzimmer des JI APARTMENT in Modřice",
};

export function sectionHref(locale: Locale, id: string): string {
  const base = routes.home[locale];
  return `${base}#${id}`;
}

export function buildPageMetadata(
  locale: Locale,
  page: PageKey,
  title: string,
  description: string,
): Metadata {
  const path = routes[page][locale];
  const languages: Record<string, string> = {
    cs: routes[page].cs,
    en: routes[page].en,
    de: routes[page].de,
    "x-default": routes[page].cs,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1500,
          height: 2000,
          alt: ogImageAlt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_OG_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}
