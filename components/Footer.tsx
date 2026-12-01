import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ADDRESS_FULL,
  BOOKING_URL,
  COMPANY_ICO,
  EMAIL,
  EMAIL_HREF,
  getDict,
  OPERATOR_NAME,
  PHONE_HREF,
  PHONE_LABEL,
  PHONE_SECONDARY_HREF,
  PHONE_SECONDARY_LABEL,
  whatsappHref,
} from "@/lib/content";
import { routes, sectionHref, type Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  const links = [
    { href: sectionHref(locale, "apartman"), label: t.nav.apartment },
    { href: sectionHref(locale, "galerie"), label: t.nav.gallery },
    { href: sectionHref(locale, "jak-to-funguje"), label: t.nav.process },
    { href: sectionHref(locale, "cenik"), label: t.nav.pricing },
    { href: sectionHref(locale, "recenze"), label: t.nav.reviews },
    { href: sectionHref(locale, "faq"), label: t.nav.faq },
    { href: sectionHref(locale, "lokalita"), label: t.nav.location },
    { href: sectionHref(locale, "kontakt"), label: t.nav.contact },
    { href: routes.privacy[locale], label: t.footer.privacy },
  ];

  return (
    <footer className="bg-dark pt-16 pb-24 text-white/65 max-lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.1fr_auto_auto] lg:gap-[60px]">
          <div>
            <BrandLogo light className="mb-4" size="sm" />
            <p className="max-w-sm text-[13px] leading-[1.75] text-white/60">
              {t.footer.description}
              <br />
              {t.footer.operator}: {OPERATOR_NAME}
              {/* TODO zobrazit ICO az ho majitelka potvrdi */}
              {COMPANY_ICO ? (
                <>
                  <br />
                  IČO: {COMPANY_ICO}
                </>
              ) : null}
              <br />
              {ADDRESS_FULL}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:flex-col sm:gap-2.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1.5 text-sm text-white/65 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={PHONE_HREF}
              className="py-1 text-sm text-white/75 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
            >
              {PHONE_LABEL}
            </a>
            <a
              href={PHONE_SECONDARY_HREF}
              className="py-1 text-sm text-white/65 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
            >
              {PHONE_SECONDARY_LABEL}
            </a>
            <a
              href={EMAIL_HREF}
              className="py-1 text-sm text-white/75 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
            >
              {EMAIL}
            </a>
            <a
              href={whatsappHref(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-sm text-white/65 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
            >
              WhatsApp
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-sm text-white/65 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
            >
              {t.footer.booking}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-[13px] text-white/60">
            © 2026 JI APARTMENT. {t.footer.rights}
          </p>
          <p className="text-[13px] text-white/65">
            {t.footer.madeBy}{" "}
            <a
              href="https://simivilasek.cz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/85 no-underline underline-offset-2 transition-colors duration-200 hover:text-accent-warm hover:underline"
            >
              Simon Vilášek
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
