"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ctaAccentOutline,
  FEATURED_GALLERY_COUNT,
  getDict,
  getGalleryImages,
} from "@/lib/content";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/lib/site";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const allImages = getGalleryImages(locale);
  const featured = allImages.slice(0, FEATURED_GALLERY_COUNT);
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="galerie" className="border-t border-line bg-bg py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeader
          align="left"
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
          className="mb-8 md:mb-12"
        />

        <Reveal>
          <ul className="grid list-none grid-cols-2 auto-rows-[160px] gap-3 sm:auto-rows-[210px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[230px]">
            {featured.map((image, index) => {
              const isHeroTile = index === 0;
              return (
                <li
                  key={image.src}
                  className={isHeroTile ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(index)}
                    aria-label={`${t.gallery.zoom}: ${image.alt}`}
                    className="group relative block size-full cursor-pointer overflow-hidden rounded-xl border border-line bg-dark/10 p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Image
                      src={withBase(image.src)}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      sizes={
                        isHeroTile
                          ? "(min-width: 1024px) 570px, 94vw"
                          : "(min-width: 1024px) 280px, 46vw"
                      }
                      className="size-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => setLightbox(0)}
            className={`${ctaAccentOutline} cursor-pointer`}
          >
            {t.gallery.showAll}
          </button>
        </Reveal>
      </div>

      <Lightbox
        images={allImages}
        start={lightbox}
        onClose={() => setLightbox(null)}
        labels={{ close: t.gallery.close, prev: t.gallery.prev, next: t.gallery.next }}
      />
    </section>
  );
}
