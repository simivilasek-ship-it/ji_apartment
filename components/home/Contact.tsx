import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/home/ContactForm";
import { IconWhatsApp } from "@/components/icons";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  ctaPrimary,
  getDict,
  PHONE_HREF,
  PHONE_LABEL,
  PHONE_SECONDARY_HREF,
  PHONE_SECONDARY_LABEL,
  whatsappHref,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

function ContactLine({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="m-0 text-[11px] font-semibold tracking-[1px] text-soft uppercase">{label}</p>
      <div className="mt-1.5 text-[15px] leading-snug font-semibold text-dark">{children}</div>
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="kontakt"
      className="border-t border-line bg-bg pt-10 pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div>
            <p className="mb-3 block text-[11px] font-semibold tracking-[0.08em] text-soft uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="mb-6 text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.contact.title}
            </h2>
            <p className="mb-8 text-[15px] leading-[1.8] text-pretty text-mid">
              {t.contact.subtitle}
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <p className="m-0 text-[11px] font-semibold tracking-[1px] text-soft uppercase">
                  {t.contact.phonePrimary}
                </p>
                <a
                  href={PHONE_HREF}
                  className="mt-1.5 inline-block text-[28px] leading-tight font-semibold text-dark no-underline transition hover:text-accent"
                >
                  {PHONE_LABEL}
                </a>
              </div>

              <a
                href={whatsappHref(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaPrimary} gap-2.5 max-md:w-full`}
              >
                <IconWhatsApp className="size-5 shrink-0" />
                <span>{t.contact.whatsappCta}</span>
              </a>

              <ContactLine label={t.contact.phoneSecondary}>
                <a
                  href={PHONE_SECONDARY_HREF}
                  className="text-[15px] font-medium text-mid no-underline transition hover:text-accent"
                >
                  {PHONE_SECONDARY_LABEL}
                </a>
              </ContactLine>

              <ContactLine label={t.contact.email}>
                <a
                  href={EMAIL_HREF}
                  className="break-all text-dark no-underline transition hover:text-accent"
                >
                  {EMAIL}
                </a>
              </ContactLine>

              <ContactLine label={t.contact.address}>
                <p className="m-0 text-pretty">{ADDRESS_FULL}</p>
              </ContactLine>
            </div>
          </div>

          <ContactForm locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
