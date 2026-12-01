"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getDict, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function MobileStickyBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("uvod");
    if (!hero) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-[900] border-t border-white/10 bg-dark px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.22)] transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={PHONE_HREF}
          tabIndex={visible ? undefined : -1}
          aria-label={`${t.sticky.call} ${PHONE_LABEL}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-bg/70 bg-transparent px-4 text-sm font-semibold text-bg no-underline transition hover:border-bg hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
            <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
          </svg>
          <span>{t.sticky.call}</span>
        </a>
        <Link
          href={sectionHref(locale, "kontakt")}
          tabIndex={visible ? undefined : -1}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-white no-underline transition hover:bg-accent-lt"
        >
          {t.sticky.dates}
        </Link>
      </div>
    </div>
  );
}
