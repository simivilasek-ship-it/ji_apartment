"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { apartmentCards, getDict, getPhotoByFile } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

import "swiper/css";
import "swiper/css/effect-coverflow";

export function Services({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const galleryHref = sectionHref(locale, "galerie");
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const total = apartmentCards.length;

  const onSlideChange = useCallback((instance: SwiperType) => {
    setActive(instance.realIndex);
  }, []);

  return (
    <section id="apartman" className="overflow-x-hidden bg-bg py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeader
          align="center"
          title={t.apartment.title}
          subtitle={t.apartment.subtitle}
          className="mb-6 md:mb-10"
        />

        <Reveal>
          <div className="apartment-coverflow">
            <Swiper
              modules={[EffectCoverflow]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              slideToClickedSlide
              loop
              loopAdditionalSlides={2}
              speed={600}
              coverflowEffect={{
                rotate: 35,
                stretch: 0,
                depth: 220,
                modifier: 1,
                scale: 0.9,
                slideShadows: false,
              }}
              onSwiper={setSwiper}
              onSlideChange={onSlideChange}
              className="apartment-coverflow-swiper"
            >
              {apartmentCards.map((card) => {
                const image = getPhotoByFile(card.photo, locale);

                return (
                  <SwiperSlide key={card.id} className="apartment-coverflow-slide">
                    <Link
                      href={galleryHref}
                      className="apartment-coverflow-card"
                      aria-label={`${card.name[locale]} — ${card.cta[locale]}`}
                      tabIndex={-1}
                    >
                      <div className="apartment-coverflow-photo">
                        <Image
                          src={withBase(image.src)}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          loading="lazy"
                          sizes="(min-width: 768px) 420px, 72vw"
                          className="size-full object-cover"
                        />
                        <span className="apartment-coverflow-dim" aria-hidden="true" />
                        <h3 className="apartment-coverflow-title">{card.name[locale]}</h3>
                      </div>
                    </Link>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            <div className="apartment-coverflow-controls">
              <button
                type="button"
                className="apartment-coverflow-nav"
                aria-label={t.gallery.prev}
                onClick={() => swiper?.slidePrev()}
              >
                ‹
              </button>
              <span className="apartment-coverflow-counter" aria-live="polite">
                {active + 1} / {total}
              </span>
              <button
                type="button"
                className="apartment-coverflow-nav"
                aria-label={t.gallery.next}
                onClick={() => swiper?.slideNext()}
              >
                ›
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
          <ul className="flex list-none flex-col items-center gap-1.5 text-center text-sm leading-relaxed font-medium text-mid sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-2.5 sm:gap-y-1">
            {t.apartment.extras.map((item, idx) => (
              <li key={item} className="flex items-center gap-2.5">
                {idx > 0 ? (
                  <span aria-hidden="true" className="hidden text-soft sm:inline">
                    ·
                  </span>
                ) : null}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
