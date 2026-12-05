import Image from "next/image";
import Link from "next/link";
import { getDict, getPhotoByFile, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photoDesktop = getPhotoByFile("10-loznice-manzelska.jpg", locale);
  const photoMobile = {
    ...getPhotoByFile("10-loznice-manzelska-mobile.jpg", locale),
    alt: photoDesktop.alt,
  };

  const facts = [...t.hero.bullets, t.hero.ratingBar];

  return (
    <section id="uvod" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <Image
          src={withBase(photoMobile.src)}
          alt={photoMobile.alt}
          width={photoMobile.width}
          height={photoMobile.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo hero-photo-mobile"
        />
        <Image
          src={withBase(photoDesktop.src)}
          alt={photoDesktop.alt}
          width={photoDesktop.width}
          height={photoDesktop.height}
          sizes="50vw"
          className="hero-photo hero-photo-desktop"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">{t.hero.eyebrow}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <Link href={sectionHref(locale, "kontakt")} className="hero-btn hero-btn-solid">
              {t.hero.ctaDates}
            </Link>
            <a
              href={PHONE_HREF}
              aria-label={`${t.hero.ctaCall} ${PHONE_LABEL}`}
              className="hero-btn hero-btn-call"
            >
              {t.hero.ctaCall} {PHONE_LABEL}
            </a>
          </div>

          <ul className="hero-facts" aria-label={t.hero.eyebrow}>
            {facts.map((item) => (
              <li key={item}>
                <span className="hero-tick" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
