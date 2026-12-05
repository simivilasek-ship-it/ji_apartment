import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { getDict, getPhotoByFile } from "@/lib/content";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/lib/site";

export function About({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photo = getPhotoByFile("07-obyvak.jpg", locale);

  return (
    <section id="proc-naprimo" className="border-t border-line bg-bg py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:gap-16">
          <div className="mx-auto w-full max-w-[380px] md:max-w-[420px]">
            <Image
              src={withBase(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              sizes="(min-width: 768px) 420px, 380px"
              className="aspect-[3/4] h-auto w-full rounded-[14px] border border-line object-cover shadow-[0_8px_32px_rgba(37,35,33,0.10)]"
            />
          </div>

          <div>
            <h2 className="mb-6 text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.direct.title}
            </h2>
            <p className="mb-3 text-[15px] leading-[1.8] text-pretty text-mid">{t.direct.p1}</p>
            <p className="mb-7 text-[15px] leading-[1.8] text-pretty text-mid">{t.direct.p2}</p>
            <div className="flex flex-col gap-4">
              {t.direct.points.map((point) => (
                <p key={point.title} className="text-[15px] leading-[1.7] text-pretty text-mid">
                  <strong className="font-semibold text-dark">{point.title}.</strong> {point.text}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
