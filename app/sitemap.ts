import type { MetadataRoute } from "next";
import { locales, routes, SITE_URL, type PageKey } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-12");
  const pages: { key: PageKey; priority: number }[] = [
    { key: "home", priority: 1 },
    { key: "privacy", priority: 0.3 },
  ];

  return pages.flatMap(({ key, priority }) =>
    locales.map((l) => ({
      url: `${SITE_URL}${routes[key][l]}`,
      lastModified,
      changeFrequency: key === "home" ? ("monthly" as const) : ("yearly" as const),
      priority: l === "cs" ? priority : priority * 0.85,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((lang) => [lang, `${SITE_URL}${routes[key][lang]}`]),
          ),
          "x-default": `${SITE_URL}${routes[key].cs}`,
        },
      },
    })),
  );
}
