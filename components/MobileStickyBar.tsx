"use client";

import { useEffect, useState } from "react";
import { getDict, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function MobileStickyBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById("kontakt"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={PHONE_HREF}
      aria-label={`${t.sticky.call} ${PHONE_LABEL}`}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] z-[900] hidden size-14 items-center justify-center rounded-full bg-accent text-white no-underline shadow-[0_6px_24px_rgba(168,131,79,0.4)] transition-[opacity,transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-accent-lt hover:shadow-[0_10px_30px_rgba(168,131,79,0.5)] max-lg:flex ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
        <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
      </svg>
    </a>
  );
}
