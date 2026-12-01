import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  BOOKING_URL,
  ctaAccentOutline,
  ctaPrimary,
  getDict,
  guestReviews,
} from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="recenze"
      className="border-t border-line bg-bg-alt py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          align="left"
          eyebrow={t.reviews.eyebrow}
          title={t.reviews.title}
          subtitle={t.reviews.subtitle}
        >
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-lg bg-accent px-3 py-1 text-base font-bold text-white">
              9,5 / 10
            </span>
            <span className="text-base font-semibold text-dark">{t.reviews.ratingSummary}</span>
            <span className="text-sm text-soft">· {t.reviews.countLabel}</span>
          </div>
        </SectionHeader>

        <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {guestReviews.map((review, idx) => (
            <article
              key={`${review.date}-${idx}`}
              className="flex flex-col rounded-[14px] border border-line bg-card px-5 pt-7 pb-6 shadow-[0_2px_8px_rgba(47,35,28,0.07)] sm:px-7 sm:pt-8 sm:pb-7"
            >
              <p className="mb-6 flex-1 text-[15px] leading-[1.8] text-mid">
                „{review.text[locale]}“
              </p>
              <div className="border-t border-line pt-[18px]">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-white">
                    {review.initial}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-dark">{review.name[locale]}</div>
                    <div className="mt-0.5 text-xs text-soft">
                      Booking.com · {review.date}
                      {review.translated[locale] ? ` · ${t.reviews.translatedBadge}` : ""}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={sectionHref(locale, "kontakt")} className={ctaPrimary}>
            {t.reviews.ctaBook}
          </Link>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaAccentOutline}
          >
            {t.reviews.ctaAll}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
