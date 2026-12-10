"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconWhatsApp } from "@/components/icons";
import { getDict, whatsappHref } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function MobileStickyBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("uvod");
    const menu = document.querySelector(".nav-menu");
    const bottomTargets = [
      document.getElementById("kontakt"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];

    let heroVisible = Boolean(hero);
    let bottomVisible = false;
    let menuOpen = Boolean(menu?.classList.contains("is-open"));

    const update = () => setHidden(heroVisible || bottomVisible || menuOpen);

    const heroObserver = hero
      ? new IntersectionObserver(
          ([entry]) => {
            heroVisible = entry.isIntersecting;
            update();
          },
          { threshold: 0 },
        )
      : null;

    const bottomObserver =
      bottomTargets.length > 0
        ? new IntersectionObserver(
            (entries) => {
              bottomVisible = entries.some((entry) => entry.isIntersecting);
              update();
            },
            { threshold: 0, rootMargin: "0px 0px -12% 0px" },
          )
        : null;

    const menuObserver = menu
      ? new MutationObserver(() => {
          menuOpen = menu.classList.contains("is-open");
          update();
        })
      : null;

    if (hero && heroObserver) heroObserver.observe(hero);
    bottomTargets.forEach((el) => bottomObserver?.observe(el));
    if (menu && menuObserver) {
      menuObserver.observe(menu, { attributes: true, attributeFilter: ["class"] });
    }
    update();

    return () => {
      heroObserver?.disconnect();
      bottomObserver?.disconnect();
      menuObserver?.disconnect();
    };
  }, []);

  const inert = hidden ? true : undefined;

  return (
    <div
      className={`fixed inset-x-4 bottom-4 z-[900] hidden items-center gap-2 max-lg:flex ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={hidden}
      inert={inert}
    >
      <Link
        href={sectionHref(locale, "kontakt")}
        className="inline-flex h-14 min-w-0 flex-1 items-center justify-center rounded-lg bg-accent px-4 text-[15px] font-semibold text-white no-underline"
      >
        {t.sticky.dates}
      </Link>
      <a
        href={whatsappHref(locale)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.sticky.whatsapp}
        className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-bg text-accent no-underline"
      >
        <IconWhatsApp className="size-6" />
      </a>
    </div>
  );
}
