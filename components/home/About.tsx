import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ctaPrimary, getDict, getPhotoByFile } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionHref, type Locale } from "@/lib/site";

export function About({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photo = getPhotoByFile("07-obyvak.jpg", locale);

  return (
    <section
      id="proc-naprimo"
      className="border-t border-line bg-bg pt-16 pb-10 md:pt-20 md:pb-12 lg:pt-[100px] lg:pb-12"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:gap-16">
          <div className="mx-auto w-full max-w-[420px] md:mx-0">
            <Image
              src={withBase(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 420px, 100vw"
              className="aspect-[4/5] h-auto w-full rounded-[14px] border border-line object-cover shadow-[0_8px_32px_rgba(37,35,33,0.10)]"
            />
          </div>

          <div>
            <h2 className="mb-5 text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.direct.title}
            </h2>
            <p className="mb-8 max-w-[52ch] text-[15px] leading-[1.8] text-wrap-balance text-mid">
              {t.direct.p1}
            </p>

            <ul className="mb-8 list-none p-0">
              {t.direct.points.map((point) => (
                <li
                  key={point.title}
                  className="border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <p className="m-0 text-[15px] font-semibold text-dark">{point.title}</p>
                  <p className="mt-1.5 m-0 text-[15px] leading-[1.6] text-mid">{point.text}</p>
                </li>
              ))}
            </ul>

            <Link href={sectionHref(locale, "kontakt")} className={ctaPrimary}>
              {t.direct.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
