import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ctaPrimary, formatPrice, getDict, pricingRows } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section id="cenik" className="border-t border-line bg-bg-alt py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          align="left"
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
          className="mb-8 md:mb-12"
        />

        <Reveal className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Cenik */}
          <div className="rounded-[14px] border border-line bg-card px-6 py-7 shadow-[0_2px_8px_rgba(37,35,33,0.07)] sm:px-8 sm:py-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.pricing.pricesHeading}</h3>
            <div className="divide-y divide-line">
              {pricingRows.map((row) => (
                <div
                  key={row.label.cs}
                  className="flex flex-wrap items-baseline justify-between gap-4 py-4 first:pt-2"
                >
                  <span className="text-[15px] font-semibold text-dark">{row.label[locale]}</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-dark">
                      {formatPrice(row.price, locale)} {t.pricing.currency}
                    </span>
                    <span className="ml-1.5 text-sm text-soft">/ {row.unit[locale]}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-line pt-5 text-sm leading-[1.7] text-mid">
              {t.pricing.note}
            </p>
            <div className="mt-6">
              <Link href={sectionHref(locale, "kontakt")} className={ctaPrimary}>
                {t.pricing.cta}
              </Link>
            </div>
          </div>

          {/* Podminky pobytu */}
          <div className="rounded-[14px] border border-line bg-card px-6 py-7 shadow-[0_2px_8px_rgba(37,35,33,0.07)] sm:px-8 sm:py-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.pricing.termsHeading}</h3>
            <dl className="divide-y divide-line">
              {t.pricing.terms.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-baseline justify-between gap-3 py-3.5 first:pt-2 last:pb-0"
                >
                  <dt className="text-sm text-mid">{item.label}</dt>
                  <dd className="text-right text-[15px] font-semibold text-dark">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="mt-7 rounded-[14px] border border-line bg-card px-6 py-7 shadow-[0_2px_8px_rgba(37,35,33,0.07)] sm:mt-10 sm:px-8 sm:py-8">
          <h3 className="mb-3 text-lg font-semibold text-dark">{t.pricing.corporateTitle}</h3>
          <p className="m-0 max-w-[60ch] text-[15px] leading-[1.7] text-mid">{t.pricing.corporateText}</p>
        </Reveal>
      </div>
    </section>
  );
}
