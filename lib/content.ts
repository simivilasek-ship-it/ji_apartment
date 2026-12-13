import { imageSize } from "@/lib/image-sizes";
import { SITE_NAME, SITE_URL, routes, type Locale } from "@/lib/site";

export type L = Record<Locale, string>;

/* ---------------------------------------------------------------------------
 *  Kontakty a zakladni udaje
 * ------------------------------------------------------------------------- */
export const OPERATOR_NAME = "Jan Skalník";
export const OWNERS_LABEL = "Rodina Skalníkova";

export const PHONE_LABEL = "+420 775 191 239";
export const PHONE_HREF = "tel:+420775191239";

export const PHONE_SECONDARY_LABEL = "+420 737 423 496";
export const PHONE_SECONDARY_HREF = "tel:+420737423496";

export const EMAIL = "skaalnik@gmail.com";
export const EMAIL_HREF = "mailto:skaalnik@gmail.com";

export const WHATSAPP_NUMBER = "420737423496";

export const COMPANY_ICO = "70493286";

/** Adresa apartmánu (příjezd hostů). */
export const ADDRESS_STREET = "Střední 801";
export const ADDRESS_ZIP = "664 42";
export const ADDRESS_CITY = "Modřice";
export const ADDRESS_FULL = `${ADDRESS_STREET}, ${ADDRESS_ZIP} ${ADDRESS_CITY}`;
export const GEO = { lat: 49.125658, lng: 16.618033 };

/** Sídlo provozovatele (právní / GDPR). */
export const OPERATOR_STREET = "Sokolská 736";
export const OPERATOR_ZIP = "664 42";
export const OPERATOR_CITY = "Modřice";
export const OPERATOR_ADDRESS_FULL = `${OPERATOR_STREET}, ${OPERATOR_ZIP} ${OPERATOR_CITY}`;

export const BOOKING_URL =
  "https://www.booking.com/hotel/cz/j-amp-i-apartment-crossroads-d1-d2-d52.cs.html";

export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=St%C5%99edn%C3%AD+801%2C+664+42+Mod%C5%99ice&hl=cs&z=16&output=embed";
export const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=St%C5%99edn%C3%AD+801%2C+664+42+Mod%C5%99ice";

export const MAX_GUESTS = 7;
export const ROOMS_COUNT = 3;
export const BATHROOMS_COUNT = 2;
export const AREA_M2 = 60;
export const MIN_NIGHTS = 2;
export const CHECK_IN = "16:00–21:00";
export const CHECK_OUT = "11:00";
export const PETS_ALLOWED = false;

export const BOOKING_RATING = "9,5";
export const BOOKING_REVIEW_COUNT = 15;

export function whatsappHref(locale: Locale): string {
  const texts: L = {
    cs: "Dobrý den, mám zájem o ubytování v JI APARTMENT. Máte prosím volný termín?",
    en: "Hello, I would like to ask about availability at JI APARTMENT.",
    de: "Guten Tag, ich möchte gern nach der Verfügbarkeit im JI APARTMENT fragen.",
  };
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texts[locale])}`;
}

/* ---------------------------------------------------------------------------
 *  Sdileny styl tlacitek
 * ------------------------------------------------------------------------- */
export const ctaPrimary =
  "box-border inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border-2 border-transparent bg-accent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-white no-underline transition duration-200 hover:bg-accent-lt max-md:w-full";

export const ctaAccentOutline =
  "box-border inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border-2 border-accent bg-transparent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-accent no-underline transition duration-200 hover:bg-accent hover:text-white max-md:w-full";
/* ---------------------------------------------------------------------------
 *  Fotografie (galerie + images/, prvni 9 v mrizce)
 * ------------------------------------------------------------------------- */
export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type RawPhoto = { file: string; alt: L; src?: string };

const rawPhotos: RawPhoto[] = [
  {
    file: "hala-podkrovi.webp",
    src: "/images/hala-podkrovi.webp",
    alt: {
      cs: "Vstupní hala v podkroví",
      en: "Attic entrance hall",
      de: "Eingangshalle im Dachgeschoss",
    },
  },
  {
    file: "07-obyvak.jpg",
    alt: {
      cs: "Obývací kout s pohovkou a konferenčním stolkem v apartmánu v Modřicích",
      en: "Living area with sofa and coffee table in JI APARTMENT Modřice",
      de: "Wohnbereich mit Sofa und Couchtisch im JI APARTMENT Modřice",
    },
  },
  {
    file: "10-loznice-manzelska.jpg",
    alt: {
      cs: "Manželská postel v ložnici apartmánu v Modřicích",
      en: "Double bed in the bedroom of JI APARTMENT in Modřice",
      de: "Doppelbett im Schlafzimmer des JI APARTMENT in Modřice",
    },
  },
  {
    file: "06-loznice-2-luzka-skrin.jpg",
    alt: {
      cs: "Podkrovní ložnice se dvěma jednolůžky a skříní v apartmánu v Modřicích",
      en: "Attic bedroom with two single beds and wardrobe",
      de: "Dachgeschoss-Schlafzimmer mit zwei Einzelbetten und Schrank",
    },
  },
  {
    file: "19-kuchyn.jpg",
    alt: {
      cs: "Kuchyňka s dřezem, rychlovarnou konvicí a digestoří v apartmánu",
      en: "Kitchenette with sink, electric kettle and extractor hood",
      de: "Kochnische mit Spüle, Wasserkocher und Dunstabzug",
    },
  },
  {
    file: "16-jidelna.jpg",
    alt: {
      cs: "Jídelní stůl se čtyřmi židlemi u okna v apartmánu v Modřicích",
      en: "Dining table with four chairs by the window",
      de: "Esstisch mit vier Stühlen am Fenster",
    },
  },
  {
    file: "12-koupelna-2.jpg",
    alt: {
      cs: "Druhá koupelna se sprchovým koutem v apartmánu v Modřicích",
      en: "Second bathroom with shower cabin",
      de: "Zweites Badezimmer mit Duschkabine",
    },
  },
  {
    file: "04-exterier-vchod.jpg",
    alt: {
      cs: "Vstupní branka a vchod do rodinného domu v Modřicích",
      en: "Front gate and entrance to the family house in Modřice",
      de: "Eingangstor und Haustür in Modřice",
    },
  },
  {
    file: "05-vstupni-dvere.jpg",
    alt: {
      cs: "Vchodové dveře domu s apartmánem na ulici Střední v Modřicích",
      en: "Front door of the apartment house on Střední Street in Modřice",
      de: "Haustür der Wohnung in der Straße Střední in Modřice",
    },
  },
  {
    file: "01-loznice-2-luzka.jpg",
    alt: {
      cs: "Ložnice se dvěma jednolůžky v podkroví apartmánu",
      en: "Attic bedroom with two single beds",
      de: "Dachgeschoss-Schlafzimmer mit zwei Einzelbetten",
    },
  },
  {
    file: "08-loznice-2-luzka-b.jpg",
    alt: {
      cs: "Druhá ložnice se dvěma samostatnými postelemi",
      en: "Second bedroom with two single beds",
      de: "Zweites Schlafzimmer mit zwei Einzelbetten",
    },
  },
  {
    file: "11-koupelna-1.jpg",
    alt: {
      cs: "Koupelna se sprchou, umyvadlem a střešním oknem",
      en: "Bathroom with shower, sink and skylight",
      de: "Badezimmer mit Dusche, Waschbecken und Dachfenster",
    },
  },
  {
    file: "03-exterier.jpg",
    alt: {
      cs: "Rodinný dům s apartmánem a parkováním v Modřicích u Brna",
      en: "Family house with apartment and parking in Modřice near Brno",
      de: "Einfamilienhaus mit Ferienwohnung und Parkplatz in Modřice bei Brünn",
    },
  },
  {
    file: "02-kuchynsky-kout-chodba.jpg",
    alt: {
      cs: "Kuchyňský kout s lednicí, mikrovlnkou a kávovarem v chodbě",
      en: "Kitchenette with fridge, microwave and coffee maker in the hallway",
      de: "Kochnische mit Kühlschrank, Mikrowelle und Kaffeemaschine im Flur",
    },
  },
  {
    file: "18-chodba-kuchyn.jpg",
    alt: {
      cs: "Chodba v patře s průhledem do kuchyňky",
      en: "Upstairs hallway leading to the kitchenette",
      de: "Flur im Obergeschoss mit Blick in die Kochnische",
    },
  },
  {
    file: "09-loznice-2-luzka-b-skrin.jpg",
    alt: {
      cs: "Druhá ložnice se šatní skříní a jednolůžky",
      en: "Second bedroom with wardrobe and single beds",
      de: "Zweites Schlafzimmer mit Kleiderschrank und Einzelbetten",
    },
  },
  {
    file: "15-loznice-b-sezeni.jpg",
    alt: {
      cs: "Posezení v ložnici s vlastní koupelnou",
      en: "Seating area in the bedroom with private bathroom",
      de: "Sitzecke im Schlafzimmer mit eigenem Bad",
    },
  },
  {
    file: "17-jidelni-stul.jpg",
    alt: {
      cs: "Prostřený jídelní stůl v podkroví apartmánu",
      en: "Set dining table in the attic",
      de: "Gedeckter Esstisch im Dachgeschoss",
    },
  },
  {
    file: "20-kuchyn-varic.jpg",
    alt: {
      cs: "Kuchyňská linka s elektrickým vařičem a nádobím",
      en: "Kitchen counter with electric hob and utensils",
      de: "Küchenzeile mit elektrischer Kochplatte und Geschirr",
    },
  },
  {
    file: "13-koupelna-rucniky.jpg",
    alt: {
      cs: "Sprchový kout a umyvadlo v podkrovní koupelně",
      en: "Shower cabin and sink in the attic bathroom",
      de: "Duschkabine und Waschbecken im Dachgeschoss-Bad",
    },
  },
  {
    file: "21-predsin.jpg",
    alt: {
      cs: "Předsíň s věšákem a botníkem u vstupu do apartmánu",
      en: "Hallway with coat rack and shoe rack",
      de: "Diele mit Garderobe und Schuhregal",
    },
  },
  {
    file: "14-koupelna-detail.jpg",
    alt: {
      cs: "Základní toaletní potřeby připravené v koupelně",
      en: "Basic toiletries prepared in the bathroom",
      de: "Pflegeprodukte im Badezimmer",
    },
  },
];

export const FEATURED_GALLERY_COUNT = 9;

export function getGalleryImages(locale: Locale): GalleryImage[] {
  return rawPhotos.map((item) => {
    const src = item.src ?? `/photos/${item.file}`;
    const { width, height } = imageSize(src);
    return {
      src,
      alt: item.alt[locale],
      width,
      height,
    };
  });
}

export function getPhotoByFile(file: string, locale: Locale): GalleryImage {
  const found = rawPhotos.find((p) => p.file === file || p.src === file || p.src === `/images/${file}`);
  const src = found?.src ?? `/photos/${file}`;
  const { width, height } = imageSize(src);
  return {
    src,
    alt: found ? found.alt[locale] : SITE_NAME,
    width,
    height,
  };
}

/* ---------------------------------------------------------------------------
 *  Sekce 2: Co v apartmanu najdete (4 karty s fotkou + textovy pruh)
 * ------------------------------------------------------------------------- */
export const apartmentCards: {
  id: string;
  photo: string;
  name: L;
  text: L;
  cta: L;
}[] = [
  {
    id: "hala",
    photo: "hala-podkrovi.webp",
    name: {
      cs: "Vstupní hala v podkroví",
      en: "Attic entrance hall",
      de: "Eingangshalle im Dachgeschoss",
    },
    text: {
      cs: "Do patra sejdete po schodech. Vstupní hala spojuje ložnice, koupelny a kuchyňku.",
      en: "You reach the floor by stairs. The entrance hall connects the bedrooms, bathrooms and kitchenette.",
      de: "Ins Obergeschoss gelangen Sie über die Treppe. Die Eingangshalle verbindet Schlafzimmer, Bäder und Kochnische.",
    },
    cta: { cs: "Fotky →", en: "Photos →", de: "Fotos →" },
  },
  {
    id: "loznice",
    photo: "01-loznice-2-luzka.jpg",
    name: { cs: "Ložnice", en: "Bedrooms", de: "Schlafzimmer" },
    text: {
      cs: "Tři samostatné pokoje až pro 7 lidí. Ložní prádlo je nachystané.",
      en: "Three separate rooms for up to 7 guests. Bed linen is ready.",
      de: "Drei separate Zimmer für bis zu 7 Gäste. Bettwäsche liegt bereit.",
    },
    cta: { cs: "Fotky →", en: "Photos →", de: "Fotos →" },
  },
  {
    id: "koupelny",
    photo: "11-koupelna-1.jpg",
    name: { cs: "Koupelny", en: "Bathrooms", de: "Badezimmer" },
    text: {
      cs: "Dvě koupelny se sprchou. Ručníky a fén máte připravené.",
      en: "Two bathrooms with showers. Towels and hairdryer are on site.",
      de: "Zwei Bäder mit Dusche. Handtücher und Föhn sind vor Ort.",
    },
    cta: { cs: "Fotky →", en: "Photos →", de: "Fotos →" },
  },
  {
    id: "kuchynka",
    photo: "19-kuchyn.jpg",
    name: { cs: "Kuchyňka", en: "Kitchenette", de: "Kochnische" },
    text: {
      cs: "Lednice, mikrovlnka, elektrický vařič, konvice a základní nádobí.",
      en: "Fridge, microwave, electric hob, kettle and basic crockery.",
      de: "Kühlschrank, Mikrowelle, Kochplatte, Wasserkocher und Geschirr.",
    },
    cta: { cs: "Fotky →", en: "Photos →", de: "Fotos →" },
  },
  {
    id: "jidelni-kout",
    photo: "16-jidelna.jpg",
    name: { cs: "Jídelní kout", en: "Dining area", de: "Essbereich" },
    text: {
      cs: "Stůl se židlemi, pohovka a výhled do zahrady.",
      en: "Table with chairs, sofa and a garden view.",
      de: "Tisch mit Stühlen, Sofa und Blick in den Garten.",
    },
    cta: { cs: "Fotky →", en: "Photos →", de: "Fotos →" },
  },
];

/* ---------------------------------------------------------------------------
 *  Sekce 4: Jak rezervace probiha (4 kroky)
 * ------------------------------------------------------------------------- */
export const processSteps: { title: L; text: L }[] = [
  {
    title: { cs: "Poptávka", en: "Enquiry", de: "Anfrage" },
    text: {
      cs: "Napište termín a počet osob přes formulář, telefon nebo WhatsApp.",
      en: "Send your dates and guest count via form, phone or WhatsApp.",
      de: "Senden Sie Termin und Personenzahl per Formular, Telefon oder WhatsApp.",
    },
  },
  {
    title: { cs: "Potvrzení", en: "Confirmation", de: "Bestätigung" },
    text: {
      cs: "Ozveme se obvykle do pár hodin s potvrzením a cenou.",
      en: "We usually reply within a few hours with confirmation and price.",
      de: "Wir melden uns meist innerhalb weniger Stunden mit Preis und Bestätigung.",
    },
  },
  {
    title: { cs: "Příjezd 16:00–21:00", en: "Arrival 16:00–21:00", de: "Anreise 16:00–21:00" },
    text: {
      cs: "Klíče předáme u domu. Pozdější příjezd stačí napsat předem.",
      en: "Keys are handed over at the house. Just message us for a late arrival.",
      de: "Schlüsselübergabe am Haus. Späte Anreise bitte vorher kurz melden.",
    },
  },
  {
    title: { cs: "Odjezd do 11:00", en: "Departure by 11:00", de: "Abreise bis 11:00" },
    text: {
      cs: "Apartmán stačí nechat v běžném pořádku.",
      en: "Just leave the apartment tidy.",
      de: "Hinterlassen Sie die Wohnung einfach ordentlich.",
    },
  },
];

/* ---------------------------------------------------------------------------
 *  Sekce 5: Cenik a podminky
 * ------------------------------------------------------------------------- */
// TODO potvrdit finalni ceny u majitelky
export const pricingRows: { label: L; price: number; unit: L }[] = [
  {
    label: { cs: "1–2 osoby", en: "1–2 guests", de: "1–2 Personen" },
    price: 1800,
    unit: { cs: "za noc", en: "per night", de: "pro Nacht" },
  },
  {
    label: { cs: "3–4 osoby", en: "3–4 guests", de: "3–4 Personen" },
    price: 2300,
    unit: { cs: "za noc", en: "per night", de: "pro Nacht" },
  },
  {
    label: { cs: "5–7 osob", en: "5–7 guests", de: "5–7 Personen" },
    price: 2800,
    unit: { cs: "za noc", en: "per night", de: "pro Nacht" },
  },
];

/* ---------------------------------------------------------------------------
 *  Sekce 7: Recenze hostu (Booking.com)
 * ------------------------------------------------------------------------- */
// TODO doplnit dalsi recenze z Booking.com nebo Google
export const guestReviews: {
  initial: string;
  name: L;
  date: string;
  translated: Record<Locale, boolean>;
  text: L;
}[] = [
  {
    initial: "C",
    name: { cs: "Chris", en: "Chris", de: "Chris" },
    date: "2026",
    translated: { cs: true, en: false, de: true },
    text: {
      cs: "Prostorný a pohodlný apartmán na dobrém místě. Velmi vstřícní a ochotní majitelé.",
      en: "Spacious and comfortable with good location. Very welcoming and helpful host.",
      de: "Geräumige und komfortable Wohnung in guter Lage. Sehr gastfreundliche und hilfsbereite Gastgeber.",
    },
  },
  {
    initial: "H",
    name: { cs: "Host z Booking.com", en: "Booking.com guest", de: "Gast auf Booking.com" },
    date: "2021",
    translated: { cs: true, en: false, de: true },
    text: {
      cs: "Prostorný a čistý apartmán v klidné čtvrti, výborné na přespání cestou do nebo z Chorvatska. Majitelka byla velmi milá.",
      en: "Spacious and clean apartment in quiet area, perfect for night stop from/to Croatia. Host very kind.",
      de: "Geräumige und saubere Wohnung in ruhiger Gegend, gut für eine Zwischenübernachtung Richtung Kroatien. Sehr nette Gastgeberin.",
    },
  },
  {
    initial: "H",
    name: { cs: "Host z Booking.com", en: "Booking.com guest", de: "Gast auf Booking.com" },
    date: "2021",
    translated: { cs: true, en: false, de: true },
    text: {
      cs: "Hostitelé jsou velmi pozorní. Po příjezdu na nás čekala vychlazená mátová voda a místní rajčata. Pro děti je tu samostatný pokoj a pokoje jsou prostorné. Doporučujeme.",
      en: "The hosts are very attentive. When we arrived there was cold peppermint water and local tomatoes. There is a separate room for kids and rooms are spacious. Recommended.",
      de: "Die Gastgeber sind sehr aufmerksam. Bei unserer Ankunft warteten gekühltes Minzwasser und heimische Tomaten. Für Kinder gibt es ein eigenes Zimmer und viel Platz. Empfehlenswert.",
    },
  },
];

/* ---------------------------------------------------------------------------
 *  Sekce 8: FAQ
 * ------------------------------------------------------------------------- */
export const faqItems: { q: L; a: L }[] = [
  {
    q: {
      cs: "Je parkování zdarma?",
      en: "Is parking free?",
      de: "Ist der Parkplatz kostenlos?",
    },
    a: {
      cs: "Parkování zdarma pro maximálně dvě osobní auta přímo na našem pozemku u domu. V okolí jsou placené modré zóny.",
      en: "Free parking for up to two cars on our property by the house. Paid blue zones nearby.",
      de: "Kostenloses Parken für maximal zwei Pkw direkt auf unserem Grundstück am Haus. In der Umgebung gibt es gebührenpflichtige blaue Zonen.",
    },
  },
  {
    q: {
      cs: "Můžu přijet po 21:00?",
      en: "Can I arrive after 21:00?",
      de: "Kann ich nach 21:00 ankommen?",
    },
    a: {
      cs: "Ano, stačí dát vědět předem, abychom se domluvili na klíčích.",
      en: "Yes, just let us know in advance so we can arrange the keys.",
      de: "Ja, geben Sie einfach vorher Bescheid wegen der Schlüssel.",
    },
  },
  {
    q: {
      cs: "Jsou povolená zvířata?",
      en: "Are pets allowed?",
      de: "Sind Haustiere erlaubt?",
    },
    a: {
      cs: "Ne, apartmán je bez zvířat a nekuřácký.",
      en: "No, the apartment is pet-free and non-smoking.",
      de: "Nein, die Wohnung ist ohne Haustiere und Nichtraucher.",
    },
  },
  {
    q: {
      cs: "Je apartmán vhodný pro děti?",
      en: "Is the apartment suitable for children?",
      de: "Ist die Wohnung für Kinder geeignet?",
    },
    a: {
      cs: "Ano, jsou tu tři ložnice. Vybavení pro děti (židlička, postýlka) na místě nemáme.",
      en: "Yes, there are three bedrooms. We do not provide children’s equipment (high chair, cot).",
      de: "Ja, es gibt drei Schlafzimmer. Kinderausstattung (Hochstuhl, Reisebett) haben wir nicht vor Ort.",
    },
  },
  {
    q: {
      cs: "Jak se platí?",
      en: "How do I pay?",
      de: "Wie bezahle ich?",
    },
    a: {
      cs: "Převodem na fakturu.",
      en: "By bank transfer against invoice.",
      de: "Per Überweisung auf Rechnung.",
    },
  },
  {
    q: {
      cs: "Jak daleko je centrum Brna a dálnice?",
      en: "How far are Brno centre and the motorways?",
      de: "Wie weit sind Brünn und die Autobahn?",
    },
    a: {
      cs: "Do centra Brna asi 10 až 15 minut autem, na výstaviště 10 minut. Dálnice D1, D2 a D52 jsou pár minut od domu.",
      en: "Brno centre is 10 to 15 minutes by car, Exhibition Centre 10 minutes. Motorways D1, D2 and D52 are minutes away.",
      de: "Ins Zentrum von Brünn 10 bis 15 Minuten mit dem Auto, zur Messe 10 Minuten. D1, D2 und D52 sind wenige Minuten entfernt.",
    },
  },
];

/* ---------------------------------------------------------------------------
 *  Sekce 9: Lokalita - vzdalenosti
 * ------------------------------------------------------------------------- */
export const distances: { label: L; value: L }[] = [
  {
    label: { cs: "Centrum Brna", en: "Brno centre", de: "Zentrum Brünn" },
    value: { cs: "10–15 min autem", en: "10–15 min by car", de: "10–15 Min. mit dem Auto" },
  },
  {
    label: { cs: "Výstaviště Brno", en: "Brno Exhibition Centre", de: "Messe Brünn" },
    value: { cs: "10 min autem", en: "10 min by car", de: "10 Min. mit dem Auto" },
  },
  {
    label: { cs: "Dálnice D1, D2, D52", en: "Motorways D1, D2, D52", de: "Autobahnen D1, D2, D52" },
    value: { cs: "pár minut autem", en: "a few minutes by car", de: "wenige Minuten mit dem Auto" },
  },
  {
    label: { cs: "Obchod", en: "Shop", de: "Geschäft" },
    value: { cs: "pár minut pěšky", en: "a few minutes on foot", de: "wenige Minuten zu Fuß" },
  },
  {
    label: { cs: "Zastávka", en: "Bus / train stop", de: "Haltestelle" },
    value: { cs: "pár minut pěšky", en: "a few minutes on foot", de: "wenige Minuten zu Fuß" },
  },
];

/* ---------------------------------------------------------------------------
 *  Slovnik textu (CZ / EN / DE)
 * ------------------------------------------------------------------------- */
const cs = {
  meta: {
    title: "Apartmán Modřice u Brna | JI APARTMENT, ubytování až pro 7 osob",
    description:
      "Apartmán v Modřicích na rozcestí D1, D2 a D52 až pro 7 osob od 1 800 Kč za noc. Firemní ubytování od 750 Kč za osobu a noc při pobytu od 7 nocí (4–7 osob). Tři ložnice, dvě koupelny, parkování zdarma u domu.",
    privacyTitle: "Ochrana osobních údajů | JI APARTMENT",
    privacyDescription: "Informace o zpracování osobních údajů pro poptávku ubytování JI APARTMENT.",
  },
  nav: {
    apartment: "Apartmán",
    gallery: "Fotografie",
    process: "Rezervace",
    pricing: "Ceník",
    reviews: "Recenze",
    faq: "FAQ",
    location: "Lokalita",
    contact: "Kontakt",
    call: "Zavolat",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
    language: "Jazyk",
  },
  hero: {
    eyebrow: "Střední 801, Modřice",
    title: "Apartmán v Modřicích\nu křižovatky D1, D2 a D52",
    subtitle:
      "Celé podkrovní patro rodinného domu s výhledem do klidné ulice i zahrady.",
    priceLine: "Od 1 800 Kč za noc",
    ctaDates: "Poptat termín",
    ctaCall: "Zavolat",
    ctaPhotos: "Prohlédnout fotky",
    bullets: ["3 ložnice, 2 koupelny, kuchyňka"],
    ratingBar: "9,5/10 na Booking.com",
    factsLinePrimary: "3 ložnice, 2 koupelny, kuchyňka",
    factsLineSecondary: "9,5/10 na Booking.com",
  },
  apartment: {
    title: "Co v apartmánu najdete",
    subtitle: "Horní patro domu pro vás. Tři ložnice, dvě koupelny a kuchyňka.",
    extras: [
      "Parkování zdarma pro maximálně dvě osobní auta přímo na našem pozemku u domu. V okolí jsou placené modré zóny.",
      "Wi-Fi zdarma",
    ],
  },
  gallery: {
    title: "Fotografie",
    subtitle: "Kliknutím na fotku otevřete prohlížeč se všemi snímky.",
    showAll: "Zobrazit všech 22 fotek",
    close: "Zavřít",
    prev: "Předchozí fotografie",
    next: "Další fotografie",
    zoom: "Zvětšit",
  },
  process: {
    title: "Jak rezervace probíhá",
    subtitle: "Napíšete termín, ozveme se zpět a klíče předáme u domu.",
    cta: "Poptat termín",
  },
  pricing: {
    title: "Ceník a podmínky",
    subtitle: "Ceny jsou za celý apartmán a noc podle počtu hostů.",
    currency: "Kč",
    pricesHeading: "Cena za noc",
    termsHeading: "Podmínky pobytu",
    note: "V ceně je ložní prádlo, ručníky i úklid. Platí se převodem na fakturu.",
    terms: [
      { label: "Minimální pobyt", value: "2 noci" },
      { label: "Příjezd (check-in)", value: "16:00–21:00" },
      { label: "Odjezd (check-out)", value: "do 11:00" },
      { label: "Domácí mazlíčci", value: "Bez zvířat" },
      { label: "Platba", value: "Převodem na fakturu" },
    ],
    cta: "Ověřit termín a cenu",
    corporateTitle: "Firemní ubytování",
    corporateText:
      "Od 750 Kč za osobu a noc při pobytu od 7 nocí a obsazení 4–7 osobami. Přesná cena se řeší individuálně.",
  },
  direct: {
    title: "Proč rezervovat napřímo",
    p1: "Bydlíme v přízemí, apartmán je v patře. Máme pouze společný vstup do domu. Vše domluvíme společně.",
    p2: "",
    points: [
      {
        title: "Domluva přímo s majiteli",
        text: "Pozdější či dřívější příjezdy řešíme i přes klíčový trezor, ve většině případů osobně.",
      },
      {
        title: "Rychlá odpověď",
        text: "Ozveme se obvykle do pár hodin.",
      },
      {
        title: "Česky, německy i anglicky",
        text: "Domluvíme se česky, německy i anglicky.",
      },
    ],
    cta: "Rezervovat napřímo",
  },
  reviews: {
    eyebrow: "Booking.com",
    title: "Co píšou hosté",
    subtitle: "",
    ratingSummary: "9,5 z 10 na Booking.com",
    scoreValue: "9,5",
    scoreCaption: "15 recenzí na Booking.com",
    countLabel: "15 recenzí",
    translatedBadge: "přeloženo",
    ctaAll: "Všechny recenze na Booking.com →",
    ctaBook: "Poptat termín",
  },
  faq: {
    title: "Časté otázky",
    subtitle: "Krátké odpovědi k parkování, příjezdu a platbě.",
  },
  location: {
    title: "Lokalita",
    subtitle: "Střední 801, Modřice. Klidná ulice na jižním okraji Brna, kousek od D1, D2 a D52.",
    addressLabel: "Adresa",
    distancesTitle: "Vzdálenosti",
    openMap: "Otevřít v Google Mapách →",
    mapTitle: "Mapa s polohou JI APARTMENT, Střední 801, Modřice",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Poptávka termínu",
    subtitle: "Zavolejte, napište na WhatsApp nebo pošlete krátkou poptávku.",
    phonePrimary: "Telefon (Jan Skalník)",
    phoneSecondary: "Telefon (Iva)",
    whatsapp: "WhatsApp",
    whatsappCta: "Napsat na WhatsApp",
    email: "E-mail",
    address: "Adresa",
    formTitle: "Poptat termín",
    formRequiredHint: "Pole s * jsou povinná.",
    name: "Jméno *",
    namePlaceholder: "Jan Novák",
    contactField: "Telefon nebo e-mail *",
    contactPlaceholder: "Telefon nebo e-mail",
    arrival: "Příjezd *",
    departure: "Odjezd *",
    guests: "Počet osob *",
    guestsUnit: (n: number) => (n === 1 ? "1 osoba" : n < 5 ? `${n} osoby` : `${n} osob`),
    message: "Poznámka",
    messageOptional: "(nepovinná)",
    messagePlaceholder: "Čas příjezdu, počet osob, přání...",
    gdprPrefix: "Souhlasím se",
    gdprLink: "zpracováním osobních údajů",
    submit: "Odeslat poptávku",
    sending: "Odesílám...",
    underButton: "Ozveme se obvykle do pár hodin.",
    success: "Děkujeme, poptávka dorazila. Ozveme se obvykle do pár hodin.",
    notConfiguredPrefix: "Formulář zatím není napojený. Zavolejte na",
    notConfiguredMiddle: "nebo napište na",
    sendErrorPrefix: "Odeslání se nepovedlo. Zavolejte na",
    tooFast: "Odeslání přišlo moc rychle. Zkuste to za chvíli.",
    fixErrors: "Opravte prosím označená pole.",
    errors: {
      arrival: "Vyberte datum příjezdu (nejdříve dnes).",
      departure: "Odjezd musí být po příjezdu.",
      minNights: `Minimální pobyt jsou ${MIN_NIGHTS} noci.`,
      name: "Vyplňte jméno.",
      contact: "Vyplňte platný telefon nebo e-mail.",
      gdpr: "Potvrďte prosím souhlas.",
    },
  },
  sticky: {
    call: "Zavolat",
    dates: "Poptat termín",
    whatsapp: "WhatsApp",
  },
  footer: {
    description: "Apartmán v patře rodinného domu v Modřicích u Brna až pro 7 osob.",
    operator: "Provozovatel",
    privacy: "Ochrana osobních údajů",
    booking: "Booking.com",
    rights: "Všechna práva vyhrazena.",
    madeBy: "Web vytvořil",
  },
  privacy: {
    eyebrow: "Ochrana údajů",
    title: "Ochrana osobních údajů",
    backHome: "Zpět na úvod",
    controllerIntro: `Správcem osobních údajů je ${OPERATOR_NAME}, ${OPERATOR_ADDRESS_FULL}, IČO ${COMPANY_ICO}. Kontaktovat nás můžete na`,
    sections: [
      {
        h: "Jaké údaje zpracováváme a proč",
        p: [
          "Z poptávkového formuláře zpracováváme jméno, telefon nebo e-mail, datum příjezdu a odjezdu, počet osob a poznámku. Údaje používáme jen k vyřízení poptávky a domluvě ubytování.",
          "Právním základem je jednání o smlouvě podle čl. 6 odst. 1 písm. b) GDPR. Při ubytování vedeme údaje v knize ubytovaných podle zákona.",
        ],
      },
      {
        h: "Doba uchování",
        p: [
          "Poptávky bez navazujícího pobytu mažeme nejpozději do 6 měsíců. Údaje o ubytovaných hostech uchováváme po dobu vyžadovanou zákonem.",
        ],
      },
      {
        h: "Kdo další má k údajům přístup",
        p: [
          "Odeslání formuláře zajišťuje služba Web3Forms nebo Formspree. Na stránce lokality je vložená mapa Google Maps. Údaje nepoužíváme k marketingu.",
        ],
      },
      {
        h: "Cookies a vaše práva",
        p: [
          "Web nepoužívá reklamní ani sledovací cookies. Máte právo na přístup ke svým údajům, jejich opravu či výmaz. Stížnost lze podat u ÚOOÚ (uoou.gov.cz).",
        ],
      },
    ],
  },
};

export type Dictionary = typeof cs;

const en: Dictionary = {
  meta: {
    title: "Apartment in Modřice near Brno | JI APARTMENT, up to 7 guests",
    description:
      "Apartment in Modřice at the D1, D2 and D52 junction for up to 7 guests from 1,800 CZK per night. Corporate stays from 750 CZK per person per night for 7+ nights (4–7 guests). Three bedrooms, two bathrooms, free parking on our property.",
    privacyTitle: "Privacy policy | JI APARTMENT",
    privacyDescription: "Personal data processing information for JI APARTMENT enquiries.",
  },
  nav: {
    apartment: "Apartment",
    gallery: "Photos",
    process: "Booking",
    pricing: "Prices",
    reviews: "Reviews",
    faq: "FAQ",
    location: "Location",
    contact: "Contact",
    call: "Call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Střední 801, Modřice",
    title: "Apartment in Modřice\nat the D1, D2 and D52 junction",
    subtitle:
      "The whole attic floor of a family house with views of a quiet street and the garden.",
    priceLine: "From 1,800 CZK per night",
    ctaDates: "Request dates",
    ctaCall: "Call",
    ctaPhotos: "View photos",
    bullets: ["3 bedrooms, 2 bathrooms, kitchenette"],
    ratingBar: "9.5/10 on Booking.com",
    factsLinePrimary: "3 bedrooms, 2 bathrooms, kitchenette",
    factsLineSecondary: "9.5/10 on Booking.com",
  },
  apartment: {
    title: "What you will find in the apartment",
    subtitle: "The whole upper floor for your stay. Three bedrooms, two bathrooms and a kitchenette.",
    extras: [
      "Free parking for up to two cars on our property by the house. Paid blue zones nearby.",
      "Free Wi-Fi",
    ],
  },
  gallery: {
    title: "Photos",
    subtitle: "Click any photo to open the full gallery.",
    showAll: "Show all 22 photos",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    zoom: "Enlarge",
  },
  process: {
    title: "How booking works",
    subtitle: "Send your dates, we reply and hand over the keys at the house.",
    cta: "Request dates",
  },
  pricing: {
    title: "Prices and terms",
    subtitle: "Prices are for the whole apartment per night by guest count.",
    currency: "CZK",
    pricesHeading: "Price per night",
    termsHeading: "Stay terms",
    note: "Includes bed linen, towels and cleaning. Payment by bank transfer against invoice.",
    terms: [
      { label: "Minimum stay", value: "2 nights" },
      { label: "Check-in", value: "16:00–21:00" },
      { label: "Check-out", value: "by 11:00" },
      { label: "Pets", value: "No pets" },
      { label: "Payment", value: "Bank transfer against invoice" },
    ],
    cta: "Check dates & price",
    corporateTitle: "Corporate stays",
    corporateText:
      "From 750 CZK per person per night for stays of 7 nights or more with 4–7 guests. The final price is agreed individually.",
  },
  direct: {
    title: "Why book direct",
    p1: "We live on the ground floor, the apartment is upstairs. We share only the house entrance. We arrange everything together.",
    p2: "",
    points: [
      {
        title: "Direct contact with the owners",
        text: "Earlier or later arrivals can be handled via a key safe, and in most cases in person.",
      },
      {
        title: "Fast reply",
        text: "We usually reply within a few hours.",
      },
      {
        title: "Czech, German and English",
        text: "We can talk in Czech, German and English.",
      },
    ],
    cta: "Book direct",
  },
  reviews: {
    eyebrow: "Booking.com",
    title: "What guests write",
    subtitle: "",
    ratingSummary: "9.5 out of 10 on Booking.com",
    scoreValue: "9.5",
    scoreCaption: "15 reviews on Booking.com",
    countLabel: "15 reviews",
    translatedBadge: "translated",
    ctaAll: "All reviews on Booking.com →",
    ctaBook: "Request dates",
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Short answers about parking, arrival and payment.",
  },
  location: {
    title: "Location",
    subtitle: "Střední 801, Modřice. Quiet street on the southern edge of Brno, near D1, D2 and D52.",
    addressLabel: "Address",
    distancesTitle: "Distances",
    openMap: "Open in Google Maps →",
    mapTitle: "Map showing JI APARTMENT, Střední 801, Modřice",
  },
  contact: {
    eyebrow: "Contact",
    title: "Request dates",
    subtitle: "Call us, message on WhatsApp or send a short enquiry.",
    phonePrimary: "Phone (Jan Skalník)",
    phoneSecondary: "Phone (Iva)",
    whatsapp: "WhatsApp",
    whatsappCta: "Message on WhatsApp",
    email: "E-mail",
    address: "Address",
    formTitle: "Request dates",
    formRequiredHint: "Fields marked * are required.",
    name: "Name *",
    namePlaceholder: "John Smith",
    contactField: "Phone or email *",
    contactPlaceholder: "Phone or email",
    arrival: "Arrival *",
    departure: "Departure *",
    guests: "Guests *",
    guestsUnit: (n: number) => (n === 1 ? "1 guest" : `${n} guests`),
    message: "Note",
    messageOptional: "(optional)",
    messagePlaceholder: "Arrival time, guest count, requests...",
    gdprPrefix: "I agree to the",
    gdprLink: "privacy policy",
    submit: "Send enquiry",
    sending: "Sending...",
    underButton: "We usually reply within a few hours.",
    success: "Thank you, your enquiry arrived. We usually reply within a few hours.",
    notConfiguredPrefix: "The form is not connected yet. Please call",
    notConfiguredMiddle: "or e-mail",
    sendErrorPrefix: "Sending failed. Please call",
    tooFast: "Submitted too quickly. Please try again in a moment.",
    fixErrors: "Please check the highlighted fields.",
    errors: {
      arrival: "Choose an arrival date (today at the earliest).",
      departure: "Departure must be after arrival.",
      minNights: `Minimum stay is ${MIN_NIGHTS} nights.`,
      name: "Please enter your name.",
      contact: "Please enter a valid phone or e-mail.",
      gdpr: "Please confirm your consent.",
    },
  },
  sticky: {
    call: "Call",
    dates: "Request dates",
    whatsapp: "WhatsApp",
  },
  footer: {
    description: "Upstairs apartment in a family house in Modřice near Brno for up to 7 guests.",
    operator: "Operator",
    privacy: "Privacy policy",
    booking: "Booking.com",
    rights: "All rights reserved.",
    madeBy: "Website by",
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    backHome: "Back to home",
    controllerIntro: `The data controller is ${OPERATOR_NAME}, ${OPERATOR_ADDRESS_FULL}, company ID ${COMPANY_ICO}. Contact us at`,
    sections: [
      {
        h: "What data we process and why",
        p: [
          "From the form we process your name, phone or e-mail, arrival and departure dates, guest count and note. We use it only to reply and arrange your stay.",
          "The legal basis is pre-contractual steps under Art. 6(1)(b) GDPR. During a stay we keep legally required guest register details.",
        ],
      },
      {
        h: "Retention period",
        p: [
          "Enquiries that do not lead to a stay are deleted within 6 months. Guest data is kept as required by law.",
        ],
      },
      {
        h: "Third parties",
        p: [
          "Form delivery uses Web3Forms or Formspree. The location section embeds Google Maps. We do not use data for marketing.",
        ],
      },
      {
        h: "Cookies and your rights",
        p: [
          "No advertising or tracking cookies are used. You may request access, correction or deletion of your data. Complaints can be filed with uoou.gov.cz.",
        ],
      },
    ],
  },
};

const de: Dictionary = {
  meta: {
    title: "Ferienwohnung Modřice bei Brünn | JI APARTMENT für bis zu 7 Gäste",
    description:
      "Ferienwohnung in Modřice am Kreuzungspunkt von D1, D2 und D52 für bis zu 7 Gäste ab 1.800 CZK pro Nacht. Firmenunterkunft ab 750 CZK pro Person und Nacht ab 7 Nächten (4–7 Personen). Drei Schlafzimmer, zwei Bäder, kostenloses Parken am Haus.",
    privacyTitle: "Datenschutz | JI APARTMENT",
    privacyDescription: "Informationen zum Datenschutz bei Anfragen an JI APARTMENT.",
  },
  nav: {
    apartment: "Wohnung",
    gallery: "Fotos",
    process: "Buchung",
    pricing: "Preise",
    reviews: "Bewertungen",
    faq: "FAQ",
    location: "Lage",
    contact: "Kontakt",
    call: "Anrufen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache",
  },
  hero: {
    eyebrow: "Střední 801, Modřice",
    title: "Ferienwohnung in Modřice\nam Knoten D1, D2 und D52",
    subtitle:
      "Das ganze Dachgeschoss eines Einfamilienhauses mit Blick auf eine ruhige Straße und den Garten.",
    priceLine: "Ab 1.800 CZK pro Nacht",
    ctaDates: "Termin anfragen",
    ctaCall: "Anrufen",
    ctaPhotos: "Fotos ansehen",
    bullets: ["3 Schlafzimmer, 2 Bäder, Kochnische"],
    ratingBar: "9,5/10 auf Booking.com",
    factsLinePrimary: "3 Schlafzimmer, 2 Bäder, Kochnische",
    factsLineSecondary: "9,5/10 auf Booking.com",
  },
  apartment: {
    title: "Was Sie in der Wohnung finden",
    subtitle: "Das ganze Obergeschoss für Sie. Drei Schlafzimmer, zwei Bäder und Kochnische.",
    extras: [
      "Kostenloses Parken für maximal zwei Pkw direkt auf unserem Grundstück am Haus. In der Umgebung gibt es gebührenpflichtige blaue Zonen.",
      "Kostenloses WLAN",
    ],
  },
  gallery: {
    title: "Fotos",
    subtitle: "Klicken Sie auf ein Foto für die gesamte Galerie.",
    showAll: "Alle 22 Fotos ansehen",
    close: "Schließen",
    prev: "Vorheriges Foto",
    next: "Nächstes Foto",
    zoom: "Vergrößern",
  },
  process: {
    title: "So läuft die Buchung ab",
    subtitle: "Sie schreiben den Termin, wir antworten und übergeben die Schlüssel am Haus.",
    cta: "Termin anfragen",
  },
  pricing: {
    title: "Preise und Bedingungen",
    subtitle: "Preise gelten für die ganze Wohnung pro Nacht nach Personenzahl.",
    currency: "CZK",
    pricesHeading: "Preis pro Nacht",
    termsHeading: "Aufenthaltsbedingungen",
    note: "Inklusive Bettwäsche, Handtücher und Reinigung. Zahlung per Überweisung auf Rechnung.",
    terms: [
      { label: "Mindestaufenthalt", value: "2 Nächte" },
      { label: "Check-in", value: "16:00–21:00" },
      { label: "Check-out", value: "bis 11:00" },
      { label: "Haustiere", value: "Keine Haustiere" },
      { label: "Zahlung", value: "Per Überweisung auf Rechnung" },
    ],
    cta: "Termin und Preis prüfen",
    corporateTitle: "Firmenunterkunft",
    corporateText:
      "Ab 750 CZK pro Person und Nacht bei Aufenthalt ab 7 Nächten und Belegung mit 4–7 Personen. Der genaue Preis wird individuell vereinbart.",
  },
  direct: {
    title: "Warum direkt buchen",
    p1: "Wir wohnen im Erdgeschoss, die Wohnung liegt oben. Wir teilen nur den Hauseingang. Alles klären wir gemeinsam.",
    p2: "",
    points: [
      {
        title: "Absprache direkt mit den Gastgebern",
        text: "Frühere oder spätere Anreisen lösen wir auch über einen Schlüsseltresor, in den meisten Fällen persönlich.",
      },
      {
        title: "Schnelle Antwort",
        text: "Wir melden uns meist innerhalb weniger Stunden.",
      },
      {
        title: "Tschechisch, Deutsch und Englisch",
        text: "Wir sprechen Tschechisch, Deutsch und Englisch.",
      },
    ],
    cta: "Direkt buchen",
  },
  reviews: {
    eyebrow: "Booking.com",
    title: "Was Gäste schreiben",
    subtitle: "",
    ratingSummary: "9,5 von 10 auf Booking.com",
    scoreValue: "9,5",
    scoreCaption: "15 Bewertungen auf Booking.com",
    countLabel: "15 Bewertungen",
    translatedBadge: "übersetzt",
    ctaAll: "Alle Bewertungen auf Booking.com →",
    ctaBook: "Termin anfragen",
  },
  faq: {
    title: "Häufige Fragen",
    subtitle: "Kurze Antworten zu Parkplatz, Anreise und Zahlung.",
  },
  location: {
    title: "Lage",
    subtitle: "Střední 801, Modřice. Ruhige Straße südlich von Brünn, nah zu D1, D2 und D52.",
    addressLabel: "Adresse",
    distancesTitle: "Entfernungen",
    openMap: "In Google Maps öffnen →",
    mapTitle: "Karte mit Lage von JI APARTMENT, Střední 801, Modřice",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Terminanfrage",
    subtitle: "Rufen Sie an, schreiben Sie per WhatsApp oder senden Sie eine kurze Anfrage.",
    phonePrimary: "Telefon (Jan Skalník)",
    phoneSecondary: "Telefon (Iva)",
    whatsapp: "WhatsApp",
    whatsappCta: "Per WhatsApp schreiben",
    email: "E-Mail",
    address: "Adresse",
    formTitle: "Termin anfragen",
    formRequiredHint: "Felder mit * sind Pflichtfelder.",
    name: "Name *",
    namePlaceholder: "Max Mustermann",
    contactField: "Telefon oder E-Mail *",
    contactPlaceholder: "Telefon oder E-Mail",
    arrival: "Anreise *",
    departure: "Abreise *",
    guests: "Personenzahl *",
    guestsUnit: (n: number) => (n === 1 ? "1 Person" : `${n} Personen`),
    message: "Notiz",
    messageOptional: "(optional)",
    messagePlaceholder: "Ankunftszeit, Personenzahl, Wünsche...",
    gdprPrefix: "Ich stimme der",
    gdprLink: "Datenschutzerklärung",
    submit: "Anfrage senden",
    sending: "Wird gesendet...",
    underButton: "Wir melden uns meist innerhalb weniger Stunden.",
    success: "Vielen Dank, Ihre Anfrage ist angekommen. Wir melden uns meist innerhalb weniger Stunden.",
    notConfiguredPrefix: "Das Formular ist noch nicht verbunden. Rufen Sie",
    notConfiguredMiddle: "an oder schreiben Sie an",
    sendErrorPrefix: "Senden fehlgeschlagen. Rufen Sie",
    tooFast: "Zu schnell gesendet. Bitte kurz warten.",
    fixErrors: "Bitte prüfen Sie die markierten Felder.",
    errors: {
      arrival: "Bitte Anreisedatum wählen (frühestens heute).",
      departure: "Die Abreise muss nach der Anreise liegen.",
      minNights: `Mindestaufenthalt sind ${MIN_NIGHTS} Nächte.`,
      name: "Bitte Namen eingeben.",
      contact: "Bitte gültige Telefonnummer oder E-Mail eingeben.",
      gdpr: "Bitte Einwilligung bestätigen.",
    },
  },
  sticky: {
    call: "Anrufen",
    dates: "Termin anfragen",
    whatsapp: "WhatsApp",
  },
  footer: {
    description: "Wohnung im Obergeschoss eines Einfamilienhauses in Modřice bei Brünn für bis zu 7 Gäste.",
    operator: "Betreiber",
    privacy: "Datenschutz",
    booking: "Booking.com",
    rights: "Alle Rechte vorbehalten.",
    madeBy: "Website von",
  },
  privacy: {
    eyebrow: "Datenschutz",
    title: "Datenschutzerklärung",
    backHome: "Zur Startseite",
    controllerIntro: `Verantwortlich ist ${OPERATOR_NAME}, ${OPERATOR_ADDRESS_FULL}, IČO ${COMPANY_ICO}. Kontakt über`,
    sections: [
      {
        h: "Welche Daten und wozu",
        p: [
          "Über das Formular verarbeiten wir Name, Telefon oder E-Mail, Anreise, Abreise, Personenzahl und Notiz. Wir nutzen die Daten nur für die Antwort und Buchungsabsprache.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Bei einem Aufenthalt gelten die gesetzlichen Meldepflichten.",
        ],
      },
      {
        h: "Speicherdauer",
        p: [
          "Anfragen ohne Aufenthalt löschen wir spätestens nach 6 Monaten. Gästedaten speichern wir gemäß Gesetz.",
        ],
      },
      {
        h: "Weitere Dienste",
        p: [
          "Der Formularversand nutzt Web3Forms oder Formspree. Im Bereich Lage ist Google Maps eingebettet. Keine Nutzung für Werbung.",
        ],
      },
      {
        h: "Cookies und Ihre Rechte",
        p: [
          "Es werden keine Werbe- oder Tracking-Cookies verwendet. Sie haben Recht auf Auskunft, Berichtigung und Löschung. Beschwerdestelle: uoou.gov.cz.",
        ],
      },
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { cs, en, de };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function formatPrice(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(
    locale === "cs" ? "cs-CZ" : locale === "de" ? "de-DE" : "en-GB",
    { maximumFractionDigits: 0 },
  ).format(amount);
}

/* ---------------------------------------------------------------------------
 *  JSON-LD (LodgingBusiness + WebSite + FAQPage)
 * ------------------------------------------------------------------------- */
export function buildSiteJsonLd(locale: Locale) {
  const t = getDict(locale);
  const homeUrl = `${SITE_URL}${routes.home[locale]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: t.meta.description,
        inLanguage: locale === "cs" ? "cs-CZ" : locale === "de" ? "de-DE" : "en-GB",
        publisher: { "@id": `${SITE_URL}/#lodging` },
      },
      {
        "@type": "LodgingBusiness",
        "@id": `${SITE_URL}/#lodging`,
        name: SITE_NAME,
        description: t.meta.description,
        url: homeUrl,
        telephone: PHONE_LABEL,
        email: EMAIL,
        image: [
          `${SITE_URL}/photos/10-loznice-manzelska.jpg`,
          `${SITE_URL}/photos/07-obyvak.jpg`,
          `${SITE_URL}/photos/03-exterier.jpg`,
        ],
        logo: `${SITE_URL}/logo.png`,
        priceRange: "1800–2800 CZK",
        currenciesAccepted: "CZK",
        paymentAccepted: "Invoice",
        checkinTime: "16:00",
        checkoutTime: "11:00",
        petsAllowed: PETS_ALLOWED,
        numberOfRooms: ROOMS_COUNT,
        maximumAttendeeCapacity: MAX_GUESTS,
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS_STREET,
          postalCode: ADDRESS_ZIP,
          addressLocality: ADDRESS_CITY,
          addressRegion: "Jihomoravský kraj",
          addressCountry: "CZ",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: GEO.lat,
          longitude: GEO.lng,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 9.5,
          bestRating: 10,
          reviewCount: BOOKING_REVIEW_COUNT,
        },
        availableLanguage: ["cs", "de", "en"],
        sameAs: [BOOKING_URL],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q[locale],
          acceptedAnswer: { "@type": "Answer", text: item.a[locale] },
        })),
      },
    ],
  };
}
