"use client";

import Link from "next/link";
import { useState } from "react";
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
  const [index, setIndex] = useState(0);
  const total = guestReviews.length;
  const review = guestReviews[index] ?? guestReviews[0];

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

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
            <span className="inline-flex items-center rounded-lg bg-dark px-3 py-1 text-base font-bold text-white">
              9,5 / 10
            </span>
            <span className="text-base font-semibold text-dark">{t.reviews.ratingSummary}</span>
            <span className="text-sm text-soft">· {t.reviews.countLabel}</span>
          </div>
        </SectionHeader>

        <Reveal>
          <figure className="mx-auto max-w-[40ch] md:mx-0">
            <blockquote className="m-0 font-serif text-[28px] leading-[1.35] text-dark">
              „{review.text[locale]}“
            </blockquote>
            <figcaption className="mt-6 text-sm text-mid">
              <span className="font-semibold text-dark">{review.name[locale]}</span>
              <span className="text-soft">
                {" "}
                · Booking.com · {review.date}
                {review.translated[locale] ? ` · ${t.reviews.translatedBadge}` : ""}
              </span>
            </figcaption>
          </figure>

          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.gallery.prev}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-xl text-dark transition hover:border-dark/30"
            >
              ‹
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label={t.reviews.title}>
              {guestReviews.map((_, i) => (
                <button
                  key={guestReviews[i].date + i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${i + 1} / ${total}`}
                  onClick={() => setIndex(i)}
                  className={`size-2.5 rounded-full transition ${
                    i === index ? "bg-dark" : "bg-dark/25 hover:bg-dark/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label={t.gallery.next}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-xl text-dark transition hover:border-dark/30"
            >
              ›
            </button>
          </div>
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
