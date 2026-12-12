# JI APARTMENT v2

Web pro ubytování JI APARTMENT v Modřicích u Brna (Střední 801, 664 42 Modřice) postavený na designu a architektuře Nestroj Nábytek (Next.js App Router, TypeScript, Tailwind CSS 4, statický export).

Produkce: [https://ji-apartman.cz](https://ji-apartman.cz) (GitHub Pages, custom domain). `SITE_URL` je v `lib/site.ts`, doména v `public/CNAME`.

## Spuštění a build

```bash
npm install
npm run dev
npm run build
```

Výstup statického buildu je ve složce `out/` (nasazuje se workflow `.github/workflows/deploy.yml` při pushi do `main`).

## Jazykové verze

- Čeština: `/` a `/ochrana-osobnich-udaju/`
- Angličtina: `/en/` a `/en/privacy/`
- Němčina: `/de/` a `/de/datenschutz/`

## Úpravy obsahu

Veškeré texty, ceny, kontakty, recenze, FAQ a překlady (CZ/EN/DE) jsou v souboru `lib/content.ts`. Fotografie jsou v `public/photos/`, loga v `public/logo/`.

## Formulář

Nastavte v `.env.local` (nebo v Environment Variables na Vercelu) jednu z proměnných:

- `NEXT_PUBLIC_WEB3FORMS_KEY` (klíč z https://web3forms.com)
- `NEXT_PUBLIC_FORM_ENDPOINT` (URL z https://formspree.io)
