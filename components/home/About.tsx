import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { getDict, getPhotoByFile } from "@/lib/content";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/lib/site";

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
              className="aspect-[3/4] h-auto w-full rounded-[14px] border border-line object-cover shadow-[0_8px_32px_rgba(47,35,28,0.10)]"
            />
          </div>

          <div>
            <h2 className="relative mb-6 pb-[22px] text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.direct.title}
              <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-sm bg-accent" />
            </h2>
            <p className="mb-3 text-[15px] leading-[1.8] text-pretty text-mid">{t.direct.p1}</p>
            <p className="mb-7 text-[15px] leading-[1.8] text-pretty text-mid">{t.direct.p2}</p>
            <ul className="flex flex-col gap-4">
              {t.direct.points.map((point) => (
                <li key={point.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[rgba(139,94,60,0.12)] text-accent">
                    <IconCheck />
                  </span>
                  <span className="text-[15px] leading-[1.6] text-mid">
                    <strong className="font-semibold text-dark">{point.title}</strong>
                    <br />
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
