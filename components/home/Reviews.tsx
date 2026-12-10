import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  BOOKING_RATING,
  BOOKING_URL,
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
      className="border-t border-line bg-bg-alt pt-10 pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[2fr_3fr] md:gap-14 lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.08em] text-soft uppercase">
                {t.reviews.eyebrow}
              </p>
              <h2 className="mb-8 text-[clamp(1.75rem,5vw,3rem)] font-bold text-dark">
                {t.reviews.title}
              </h2>

              <div className="mb-8">
                <p className="m-0 flex items-baseline gap-2 font-semibold tracking-tight text-dark">
                  <span className="text-[72px] leading-none md:text-[88px]">{BOOKING_RATING}</span>
                  <span className="text-2xl text-mid md:text-3xl">/ 10</span>
                </p>
                <p className="mt-3 text-sm leading-snug text-mid">{t.reviews.scoreCaption}</p>
              </div>

              <div className="flex w-full max-w-[280px] flex-col items-start gap-3">
                <Link href={sectionHref(locale, "kontakt")} className={`${ctaPrimary} w-full`}>
                  {t.reviews.ctaBook}
                </Link>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-accent no-underline transition hover:text-accent-lt"
                >
                  {t.reviews.ctaAll}
                </a>
              </div>
            </div>

            <div>
              <ul className="m-0 list-none p-0">
                {guestReviews.map((review, idx) => (
                  <li
                    key={`${review.date}-${idx}`}
                    className="border-b border-line py-7 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <blockquote className="m-0 text-[19px] leading-[1.5] font-normal text-pretty text-dark md:text-[20px]">
                      „{review.text[locale]}“
                    </blockquote>
                    <p className="mt-4 text-[13px] leading-snug text-mid md:text-[14px]">
                      <span className="font-semibold text-dark">{review.name[locale]}</span>
                      <span>
                        {" "}
                        · Booking.com · {review.date}
                      </span>
                      {review.translated[locale] ? (
                        <span className="ml-1">({t.reviews.translatedBadge})</span>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
