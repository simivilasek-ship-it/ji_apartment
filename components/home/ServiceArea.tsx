import { Reveal } from "@/components/Reveal";
import { IconPlace } from "@/components/icons";
import {
  ADDRESS_FULL,
  distances,
  getDict,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

export function ServiceArea({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="lokalita"
      className="border-t border-line bg-bg-alt py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <h2 className="relative mb-6 pb-[22px] text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.location.title}
              <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-sm bg-accent" />
            </h2>
            <p className="mb-6 text-[15px] leading-[1.8] text-mid">{t.location.subtitle}</p>

            <div className="rounded-[14px] border border-line bg-card px-6 py-6 shadow-[0_2px_8px_rgba(47,35,28,0.07)] sm:px-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(139,94,60,0.12)] text-accent">
                  <IconPlace />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[1px] text-soft uppercase">
                    {t.location.addressLabel}
                  </p>
                  <p className="text-base font-semibold text-dark">{ADDRESS_FULL}</p>
                </div>
              </div>

              <h3 className="mb-3 text-sm font-semibold text-dark">
                {t.location.distancesTitle}
              </h3>
              <dl className="divide-y divide-line">
                {distances.map((item) => (
                  <div
                    key={item.label.cs}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm first:pt-1 last:pb-0"
                  >
                    <dt className="font-medium text-dark">{item.label[locale]}</dt>
                    <dd className="text-mid">{item.value[locale]}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-t border-line pt-4">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-accent no-underline transition hover:text-accent-lt"
                >
                  {t.location.openMap}
                </a>
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] border border-line bg-card shadow-[0_2px_8px_rgba(47,35,28,0.07)]">
            <iframe
              src={GOOGLE_MAPS_EMBED}
              title={t.location.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full border-0 sm:h-[440px] lg:h-[480px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
