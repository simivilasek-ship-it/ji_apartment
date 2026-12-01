import Image from "next/image";
import Link from "next/link";
import { getDict, getPhotoByFile, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

const heroTextShadow = "0 1px 12px rgba(0,0,0,.35)";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const desktopPhoto = getPhotoByFile("10-loznice-manzelska.jpg", locale);
  const mobilePhoto = getPhotoByFile("07-obyvak.jpg", locale);

  return (
    <section
      id="uvod"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-dark md:block md:min-h-0 md:pt-[calc(var(--nav-h)+48px)] md:pb-20 lg:pt-[calc(var(--nav-h)+56px)] lg:pb-24"
      aria-labelledby="hero-heading"
    >
      {/* Mobilni hero pozadi pres celou obrazovku (jako u Nestroje) */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={withBase(mobilePhoto.src)}
          alt={mobilePhoto.alt}
          width={mobilePhoto.width}
          height={mobilePhoto.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          aria-hidden="true"
          style={{
            background: "linear-gradient(180deg, rgba(20,15,10,.45) 0%, rgba(20,15,10,.65) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-6 pt-28 pb-16 md:pt-0 md:pb-0 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p
            className="mb-4 text-xs font-semibold tracking-[0.08em] text-[#f4d9b5] uppercase sm:text-sm md:text-accent-warm"
            style={{ textShadow: heroTextShadow }}
          >
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="max-w-[520px] text-[2rem] leading-[1.08] font-bold tracking-tight text-white! sm:text-5xl md:max-w-[580px] lg:text-[3.25rem]"
            style={{ textShadow: heroTextShadow }}
          >
            {t.hero.title}
          </h1>
          <p
            className="mt-5 max-w-[520px] text-base leading-relaxed font-medium text-pretty text-white/95 sm:text-lg md:max-w-[540px] md:text-white/85"
            style={{ textShadow: heroTextShadow }}
          >
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex max-w-[520px] flex-col items-stretch gap-4 md:flex-row md:items-center">
            <Link
              href={sectionHref(locale, "kontakt")}
              className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-7 py-3.5 text-center text-base font-semibold text-white no-underline transition duration-200 hover:bg-accent-lt md:w-auto"
            >
              {t.hero.ctaDates}
            </Link>

            {/* Mobilni textovy odkaz pod tlacitkem (stejne jako Nestroj) */}
            <Link
              href={sectionHref(locale, "galerie")}
              className="inline-flex w-full items-center justify-center text-center text-base font-medium text-white/90 underline decoration-white/35 underline-offset-4 transition hover:text-white hover:decoration-white md:hidden"
              style={{ textShadow: heroTextShadow }}
            >
              {t.hero.ctaPhotos}
            </Link>

            {/* Desktopove tlacitko Zavolat */}
            <a
              href={PHONE_HREF}
              aria-label={`${t.hero.ctaCall} ${PHONE_LABEL}`}
              className="hidden items-center justify-center gap-2 rounded-lg border-2 border-white/35 bg-transparent px-7 py-3.5 text-center text-base font-semibold text-white no-underline transition duration-200 hover:border-white hover:bg-white/10 md:inline-flex"
            >
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
              </svg>
              <span>{t.hero.ctaCall}</span>
            </a>
          </div>

          {/* Mobilni 2 polozky s fajfkou */}
          <ul className="mt-8 flex max-w-[520px] list-none flex-col gap-2 text-sm font-medium text-white/95 md:hidden">
            <li className="flex items-center gap-2" style={{ textShadow: heroTextShadow }}>
              <svg viewBox="0 0 20 20" className="size-5 shrink-0 fill-[#f4d9b5]" aria-hidden="true">
                <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm4.03 6.78-4.5 5a.75.75 0 0 1-1.09.03l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.93 1.93 3.97-4.4a.75.75 0 1 1 1.13.99Z" />
              </svg>
              <Link
                href={sectionHref(locale, "recenze")}
                className="text-white/95 no-underline transition hover:text-white"
              >
                ★ {t.hero.ratingBar}
              </Link>
            </li>
            <li className="flex items-center gap-2" style={{ textShadow: heroTextShadow }}>
              <svg viewBox="0 0 20 20" className="size-5 shrink-0 fill-[#f4d9b5]" aria-hidden="true">
                <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm4.03 6.78-4.5 5a.75.75 0 0 1-1.09.03l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.93 1.93 3.97-4.4a.75.75 0 1 1 1.13.99Z" />
              </svg>
              {t.hero.bullets[1]}
            </li>
          </ul>

          {/* Desktopove polozky (beze zmeny) */}
          <ul className="mt-8 hidden max-w-[580px] list-none flex-row flex-wrap gap-x-7 gap-y-2.5 text-[15px] font-medium text-white/90 md:flex">
            {t.hero.bullets.map((item) => (
              <li key={item} className="flex items-center gap-2">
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

        {/* Desktopova fotka vpravo (beze zmeny) */}
        <div className="mx-auto hidden w-full max-w-[400px] md:block lg:ml-auto lg:mr-0 lg:max-w-[420px]">
          <div className="overflow-hidden rounded-[14px] border border-white/15 bg-black/20 shadow-[0_12px_36px_rgba(0,0,0,0.3)]">
            <Image
              src={withBase(desktopPhoto.src)}
              alt={desktopPhoto.alt}
              width={desktopPhoto.width}
              height={desktopPhoto.height}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 420px, 400px"
              className="aspect-[3/4] h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
