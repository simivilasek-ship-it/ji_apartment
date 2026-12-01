import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { apartmentCards, getDict, getPhotoByFile } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function Services({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section id="apartman" className="bg-bg-alt py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeader
          align="left"
          title={t.apartment.title}
          subtitle={t.apartment.subtitle}
          className="mb-8 md:mb-12"
        />

        {/* 4 karty s fotkou */}
        <Reveal className="grid grid-cols-2 items-stretch gap-3 md:gap-6 lg:grid-cols-4">
          {apartmentCards.map((card) => {
            const image = getPhotoByFile(card.photo, locale);
            const href = sectionHref(locale, "galerie");

            return (
              <article
                key={card.id}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-card shadow-[0_2px_10px_rgba(47,35,28,0.06)] transition duration-200 hover:border-[rgba(139,94,60,0.3)] hover:shadow-[0_10px_28px_rgba(47,35,28,0.1)]"
              >
                <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-bg" tabIndex={-1}>
                  <Image
                    src={withBase(image.src)}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    sizes="(min-width: 1024px) 275px, 46vw"
                    className="size-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </Link>
                <div className="flex flex-1 flex-col px-2.5 pt-2.5 pb-3 md:px-5 md:pt-5 md:pb-6">
                  <h3 className="mb-1 text-sm leading-tight font-bold md:mb-2 md:text-[1.15rem]">
                    {card.name[locale]}
                  </h3>
                  <p className="mb-3 flex-1 text-[11px] leading-snug text-mid sm:text-xs md:mb-4 md:text-sm md:leading-[1.5]">
                    {card.text[locale]}
                  </p>
                  <Link
                    href={href}
                    className="mt-auto inline-flex w-fit items-center text-[12px] leading-tight font-semibold tracking-[0.3px] text-accent no-underline transition-colors duration-200 hover:text-accent-lt md:text-[13px]"
                  >
                    {card.cta[locale]}
                  </Link>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* Tenky textovy pruh bez ramecku a bez ikon */}
        <Reveal className="mt-7 md:mt-9">
          <ul className="flex list-none flex-col gap-1.5 text-sm leading-relaxed font-medium text-mid sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:gap-y-1">
            {t.apartment.extras.map((item, idx) => (
              <li key={item} className="flex items-center gap-2.5">
                {idx > 0 ? (
                  <span aria-hidden="true" className="hidden text-accent sm:inline">
                    ·
                  </span>
                ) : null}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
