import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Portfolio } from "@/components/home/Portfolio";
import { Pricing } from "@/components/home/Pricing";
import { Process } from "@/components/home/Process";
import { Reviews } from "@/components/home/Reviews";
import { ServiceArea } from "@/components/home/ServiceArea";
import { Services } from "@/components/home/Services";
import { buildSiteJsonLd } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function HomeView({ locale }: { locale: Locale }) {
  const jsonLd = buildSiteJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header locale={locale} page="home" />
      <main className="pb-[72px] lg:pb-0">
        <Hero locale={locale} />
        <Services locale={locale} />
        <Portfolio locale={locale} />
        <Process locale={locale} />
        <Pricing locale={locale} />
        <About locale={locale} />
        <Reviews locale={locale} />
        <Faq locale={locale} />
        <ServiceArea locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <MobileStickyBar locale={locale} />
    </>
  );
}
