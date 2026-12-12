import Image from "next/image";
import Link from "next/link";
import { getDict, getPhotoByFile, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photoDesktop = getPhotoByFile("04-exterier-vchod.jpg", locale);
  const photoMobile = getPhotoByFile("04-exterier-vchod-mobile.jpg", locale);
  const facts = [...t.hero.bullets, t.hero.ratingBar, t.hero.priceLine];

  return (
    <section id="uvod" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={withBase(photoMobile.src)}
          alt=""
          width={photoMobile.width}
          height={photoMobile.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo hero-photo--mobile"
        />
        <Image
          src={withBase(photoDesktop.src)}
          alt=""
          width={photoDesktop.width}
          height={photoDesktop.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo hero-photo--desktop"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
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

          <ul className="hero-facts">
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
