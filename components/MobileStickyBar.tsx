import Link from "next/link";
import { getDict, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function MobileStickyBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <div className="fixed inset-x-0 bottom-0 z-[900] border-t border-line bg-[rgba(245,239,232,0.97)] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-[12px] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={PHONE_HREF}
          aria-label={`${t.sticky.call} ${PHONE_LABEL}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-accent bg-card px-4 py-2.5 text-sm font-semibold text-accent no-underline transition hover:bg-accent hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
            <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
          </svg>
          <span>{t.sticky.call}</span>
        </a>
        <Link
          href={sectionHref(locale, "kontakt")}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-accent-lt"
        >
          {t.sticky.dates}
        </Link>
      </div>
    </div>
  );
}
