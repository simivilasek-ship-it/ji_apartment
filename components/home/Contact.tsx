import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/home/ContactForm";
import { IconMail, IconPhone, IconPlace, IconWhatsApp } from "@/components/icons";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  getDict,
  PHONE_HREF,
  PHONE_LABEL,
  PHONE_SECONDARY_HREF,
  PHONE_SECONDARY_LABEL,
  whatsappHref,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

function ContactCard({
  href,
  icon,
  label,
  value,
  external,
}: {
  href?: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  const className =
    "flex items-center gap-[18px] rounded-[14px] border border-line bg-card px-6 py-4 shadow-[0_2px_8px_rgba(47,35,28,0.07)]";
  const body = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(139,94,60,0.12)] text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="mb-0.5 block text-[11px] font-semibold tracking-[1px] text-soft uppercase">
          {label}
        </span>
        <span
          className={`block truncate text-[15px] font-semibold text-dark ${href ? "group-hover:text-accent" : ""}`}
        >
          {value}
        </span>
      </span>
    </>
  );

  if (!href) return <div className={className}>{body}</div>;

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group ${className} no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[rgba(139,94,60,0.3)] hover:shadow-[0_8px_24px_rgba(47,35,28,0.10)]`}
    >
      {body}
    </a>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="kontakt"
      className="border-t border-line bg-bg py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div>
            <p className="mb-3 block text-[11px] font-semibold tracking-[0.08em] text-accent uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="relative mb-6 pb-[22px] text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.contact.title}
              <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-sm bg-accent" />
            </h2>
            <p className="mb-8 text-[15px] leading-[1.8] text-pretty text-mid">
              {t.contact.subtitle}
            </p>
            <div className="grid grid-cols-1 gap-3.5">
              <ContactCard
                href={PHONE_HREF}
                icon={<IconPhone />}
                label={t.contact.phonePrimary}
                value={PHONE_LABEL}
              />
              <ContactCard
                href={PHONE_SECONDARY_HREF}
                icon={<IconPhone />}
                label={t.contact.phoneSecondary}
                value={PHONE_SECONDARY_LABEL}
              />
              <ContactCard
                href={whatsappHref(locale)}
                icon={<IconWhatsApp />}
                label={t.contact.whatsapp}
                value={PHONE_LABEL}
                external
              />
              <ContactCard
                href={EMAIL_HREF}
                icon={<IconMail />}
                label={t.contact.email}
                value={EMAIL}
              />
              <ContactCard
                icon={<IconPlace />}
                label={t.contact.address}
                value={ADDRESS_FULL}
              />
            </div>
          </div>

          <ContactForm locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
