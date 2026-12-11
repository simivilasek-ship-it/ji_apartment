import Image from "next/image";
import Link from "next/link";
import { getDict, getPhotoByFile, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photo = getPhotoByFile("04-exterier-vchod.jpg", locale);
  const facts = [...t.hero.bullets, t.hero.ratingBar];

  return (
    <section id="uvod" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <Image
          src={withBase(photo.src)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="hero-photo"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">{t.hero.eyebrow}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.subtitle}</p>
          <p className="hero-sub hero-price">{t.hero.priceLine}</p>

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
