/** Skutecne rozmery obrazku v public/ (px). */
export const imageSizes: Record<string, { width: number; height: number }> = {
  "/images/hala-podkrovi.webp": { width: 2000, height: 2667 },
  "/photos/01-loznice-2-luzka.jpg": { width: 1500, height: 2000 },
  "/photos/02-kuchynsky-kout-chodba.jpg": { width: 870, height: 1024 },
  "/photos/03-exterier.jpg": { width: 1024, height: 682 },
  "/photos/04-exterier-vchod.jpg": { width: 1024, height: 768 },
  "/photos/04-exterier-vchod-mobile.jpg": { width: 847, height: 1024 },
  "/photos/05-vstupni-dvere.jpg": { width: 1500, height: 2000 },
  "/photos/06-loznice-2-luzka-skrin.jpg": { width: 1500, height: 2000 },
  "/photos/07-obyvak.jpg": { width: 768, height: 1024 },
  "/photos/08-loznice-2-luzka-b.jpg": { width: 768, height: 1024 },
  "/photos/09-loznice-2-luzka-b-skrin.jpg": { width: 1500, height: 2000 },
  "/photos/10-loznice-manzelska.jpg": { width: 1500, height: 2000 },
  "/photos/10-loznice-manzelska-mobile.jpg": { width: 681, height: 1024 },

  "/photos/11-koupelna-1.jpg": { width: 768, height: 1024 },
  "/photos/12-koupelna-2.jpg": { width: 1500, height: 2000 },
  "/photos/13-koupelna-rucniky.jpg": { width: 768, height: 1024 },
  "/photos/14-koupelna-detail.jpg": { width: 2000, height: 1500 },
  "/photos/15-loznice-b-sezeni.jpg": { width: 768, height: 1024 },
  "/photos/16-jidelna.jpg": { width: 1500, height: 2000 },
  "/photos/17-jidelni-stul.jpg": { width: 2000, height: 1500 },
  "/photos/18-chodba-kuchyn.jpg": { width: 768, height: 1024 },
  "/photos/19-kuchyn.jpg": { width: 1500, height: 2000 },
  "/photos/20-kuchyn-varic.jpg": { width: 2000, height: 1500 },
  "/photos/21-predsin.jpg": { width: 1500, height: 2000 },
  "/logo.png": { width: 1024, height: 419 },
  "/logo-white.png": { width: 1024, height: 426 },
  "/logo-mark.png": { width: 400, height: 460 },
  "/og.jpg": { width: 1200, height: 630 },
};

export function imageSize(src: string): { width: number; height: number } {
  return imageSizes[src] ?? { width: 1500, height: 2000 };
}
