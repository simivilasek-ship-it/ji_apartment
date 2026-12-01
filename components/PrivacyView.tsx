import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  ctaPrimary,
  EMAIL,
  EMAIL_HREF,
  getDict,
  PHONE_HREF,
  PHONE_LABEL,
} from "@/lib/content";
import { routes, type Locale } from "@/lib/site";

export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <>
      <Header locale={locale} page="privacy" />
      <main>
        <article className="bg-bg px-6 pt-[calc(var(--nav-h)+32px)] pb-20 sm:pt-[calc(var(--nav-h)+56px)] sm:pb-24">
          <div className="mx-auto max-w-[760px]">
            <p className="mb-3 text-xs font-semibold tracking-[2px] text-accent uppercase sm:tracking-[3px]">
              {t.privacy.eyebrow}
            </p>
            <h1 className="relative mb-8 pb-[22px] text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.privacy.title}
              <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-sm bg-accent" />
            </h1>

            <section className="mb-8">
              <p className="text-[15px] leading-[1.8] text-mid">
                {t.privacy.controllerIntro}{" "}
                <a href={EMAIL_HREF} className="font-semibold text-accent underline underline-offset-2">
                  {EMAIL}
                </a>{" "}
                /{" "}
                <a href={PHONE_HREF} className="font-semibold text-accent underline underline-offset-2">
                  {PHONE_LABEL}
                </a>
                .
              </p>
            </section>

            {t.privacy.sections.map((section) => (
              <section key={section.h} className="mb-8">
                <h2 className="mb-3 text-xl font-bold">{section.h}</h2>
                {section.p.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="mb-3 text-[15px] leading-[1.8] text-mid last:mb-0"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="mt-10">
              <Link href={routes.home[locale]} className={ctaPrimary}>
                {t.privacy.backHome}
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
