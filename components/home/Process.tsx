import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ctaPrimary, getDict, processSteps } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function Process({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="jak-to-funguje"
      className="border-t border-line bg-card pt-16 pb-12 md:pt-20 md:pb-14 lg:pt-[100px] lg:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          align="left"
          title={t.process.title}
          subtitle={t.process.subtitle}
          className="mb-8 md:mb-12"
        />
        <Reveal>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, stepIndex) => (
              <li key={step.title.cs}>
                <div className="mb-4 flex size-9 items-center justify-center rounded-full bg-dark text-sm font-bold text-white">
                  {stepIndex + 1}
                </div>
                <h3 className="mb-2 text-[1.05rem] font-bold">{step.title[locale]}</h3>
                <p className="text-[15px] leading-[1.75] text-pretty text-mid md:text-[15px]">
                  {step.text[locale]}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-8 md:mt-9">
          <Link href={sectionHref(locale, "kontakt")} className={ctaPrimary}>
            {t.process.cta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
