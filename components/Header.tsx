"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { getDict, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import {
  localeLabels,
  locales,
  routes,
  sectionHref,
  type Locale,
  type PageKey,
} from "@/lib/site";

export function Header({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = getDict(locale);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const links: { href: string; id: string; label: string }[] = [
    { href: sectionHref(locale, "apartman"), id: "apartman", label: t.nav.apartment },
    { href: sectionHref(locale, "galerie"), id: "galerie", label: t.nav.gallery },
    { href: sectionHref(locale, "jak-to-funguje"), id: "jak-to-funguje", label: t.nav.process },
    { href: sectionHref(locale, "cenik"), id: "cenik", label: t.nav.pricing },
    { href: sectionHref(locale, "recenze"), id: "recenze", label: t.nav.reviews },
    { href: sectionHref(locale, "faq"), id: "faq", label: t.nav.faq },
    { href: sectionHref(locale, "kontakt"), id: "kontakt", label: t.nav.contact },
  ];

  const solid = page !== "home" || scrolled || open;
  const light = !solid;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(page === "home" ? y > 24 : true);
      let id = "";
      document.querySelectorAll("section[id]").forEach((section) => {
        const el = section as HTMLElement;
        if (y >= el.offsetTop - 120) id = el.id;
      });
      setCurrent(id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, [page]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-[1000] h-[var(--nav-h)] border-0 transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-out ${
        light
          ? "site-header--light bg-transparent shadow-none backdrop-blur-0"
          : "bg-white/90 shadow-[0_8px_24px_rgba(37,35,33,0.08)] backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-6">
        <Link
          href={routes.home[locale]}
          className="flex shrink-0 items-center no-underline"
          onClick={() => setOpen(false)}
          aria-label="JI APARTMENT"
        >
          <BrandLogo
            priority
            light={light}
            className={light ? "drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]" : ""}
          />
        </Link>

        <ul className={`nav-menu flex list-none items-center gap-0.5 ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition duration-200 xl:px-3 ${
                  light
                    ? current === link.id
                      ? "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]"
                      : "text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] hover:bg-white/10 hover:text-white"
                    : current === link.id
                      ? "text-dark hover:bg-[rgba(37,35,33,0.06)]"
                      : "text-mid hover:bg-[rgba(37,35,33,0.06)] hover:text-dark"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="lg:ml-2">
            <div
              role="group"
              aria-label={t.nav.language}
              className="flex items-center justify-center gap-1 py-2 lg:py-0"
            >
              {locales.map((l) => (
                <Link
                  key={l}
                  href={routes[page][l]}
                  hrefLang={l}
                  lang={l}
                  onClick={() => setOpen(false)}
                  aria-current={l === locale ? "page" : undefined}
                  className={`rounded-md px-2 py-1 text-xs font-semibold no-underline transition ${
                    l === locale
                      ? "bg-accent text-white"
                      : light
                        ? "text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] hover:text-white"
                        : "text-mid hover:text-dark"
                  }`}
                >
                  {localeLabels[l].short}
                </Link>
              ))}
            </div>
          </li>

          <li>
            <a
              href={PHONE_HREF}
              onClick={() => setOpen(false)}
              aria-label={`${t.nav.call} ${PHONE_LABEL}`}
              className="nav-cta ml-2 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-[9px] text-sm font-semibold text-white! no-underline transition duration-200 hover:-translate-y-px hover:bg-accent-lt xl:px-5"
            >
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
              </svg>
              <span>{t.nav.call}</span>
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={PHONE_HREF}
            aria-label={`${t.nav.call} ${PHONE_LABEL}`}
            className="inline-flex size-11 items-center justify-center rounded-lg bg-accent text-white no-underline"
          >
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current" aria-hidden="true">
              <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
            </svg>
          </a>
          <button
            type="button"
            className={`menu-toggle -mr-2 flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-0 ${open ? "is-open" : ""} ${light ? "menu-toggle--light" : ""}`}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`block h-0.5 w-6 rounded-sm transition-colors duration-300 ${light ? "bg-[#f5f2ef]" : "bg-dark"}`}
              />
            ))}
          </button>
        </div>
      </nav>
    </header>
  );
}
