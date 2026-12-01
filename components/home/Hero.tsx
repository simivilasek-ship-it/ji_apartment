import Image from "next/image";
import Link from "next/link";
import { getDict, getPhotoByFile, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const heroPhoto = getPhotoByFile("10-loznice-manzelska.jpg", locale);

  return (
    <section
      id="uvod"
      className="relative bg-dark pt-[var(--nav-h)] pb-10 md:pt-[calc(var(--nav-h)+48px)] md:pb-20 lg:pt-[calc(var(--nav-h)+56px)] lg:pb-24"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-0 md:gap-10 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div className="px-6 pt-6 md:px-0 md:pt-0">
          <p className="mb-2.5 text-xs font-semibold tracking-[0.08em] text-accent-warm uppercase md:mb-4 md:text-sm">
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="max-w-[580px] text-[28px] leading-[1.12] font-bold tracking-tight text-white! md:text-5xl md:leading-[1.1] lg:text-[3.25rem]"
          >
            {t.hero.title}
          </h1>
          <p className="mt-3 max-w-[540px] text-[15px] leading-relaxed font-medium text-pretty text-white/85 md:mt-5 md:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 hidden max-w-[520px] flex-col items-stretch gap-3.5 md:flex md:flex-row md:items-center md:gap-4">
            <Link
              href={sectionHref(locale, "kontakt")}
              className="inline-flex items-center justify-center rounded-lg bg-accent px-7 py-3.5 text-center text-base font-semibold text-white no-underline transition duration-200 hover:bg-accent-lt"
            >
              {t.hero.ctaDates}
            </Link>
            <a
              href={PHONE_HREF}
              aria-label={`${t.hero.ctaCall} ${PHONE_LABEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/35 bg-transparent px-7 py-3.5 text-center text-base font-semibold text-white no-underline transition duration-200 hover:border-white hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
              </svg>
              <span>{t.hero.ctaCall}</span>
            </a>
          </div>

          <ul className="mt-4 flex max-w-[580px] list-none flex-col gap-2.5 text-sm font-medium text-white/90 md:mt-8 md:flex-row md:flex-wrap md:gap-x-7 md:gap-y-2.5 md:text-[15px]">
            {t.hero.bullets.map((item) => (
              <li key={item} className="hidden items-center gap-2 md:flex">
                <svg viewBox="0 0 20 20" className="size-5 shrink-0 fill-accent-warm" aria-hidden="true">
                  <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm4.03 6.78-4.5 5a.75.75 0 0 1-1.09.03l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.93 1.93 3.97-4.4a.75.75 0 1 1 1.13.99Z" />
                </svg>
                {item}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="size-5 shrink-0 fill-accent-warm" aria-hidden="true">
                <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.8Z" />
              </svg>
              <Link
                href={sectionHref(locale, "recenze")}
                className="text-white/90 no-underline transition hover:text-white"
              >
                {t.hero.ratingBar}
              </Link>
            </li>
          </ul>
        </div>

        <div className="order-first w-full md:order-last md:mx-auto md:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[420px]">
          <div className="overflow-hidden bg-black/20 md:rounded-[14px] md:border md:border-white/15 md:shadow-[0_12px_36px_rgba(0,0,0,0.3)]">
            <Image
              src={withBase(heroPhoto.src)}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 400px, 100vw"
              className="h-[260px] w-full object-cover object-[center_60%] md:aspect-[3/4] md:h-auto md:object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
