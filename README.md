# Yebou | Editorial edition

Bilingual café preview for Next.js App Router with TypeScript and Tailwind. English lives at `/en` and Arabic at `/ar`. The root path opens English. The user-supplied files in `public/photos` came through the project chat. The remaining café photographs, logo and favicon come from [Yebou](https://yebouqatar.com/). See [PHOTOS.md](PHOTOS.md) for the original URLs.

## Run locally

Use Node.js 22 or newer with npm. Extract the ZIP, open the folder containing package.json and run

```sh
npm ci
npm run dev
```

Open [English](http://localhost:3000/en) or [Arabic](http://localhost:3000/ar). For a production check, stop the development server and run

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

For a local manager review on Windows PowerShell, set the review flag before building and starting Next.js.

```powershell
$env:YEBOU_REVIEW = "1"
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3177
```

The review flag adds noindex to the page metadata and response headers. With the flag unset, the production canonical URLs and language alternatives use yebouqatar.com.

## Counter menu

Use `/en?view=list#menu` or `/ar?view=list#menu` to open the price list directly. Visitors can switch between the list and gallery. The language link in the menu keeps the current view, category and Espresso Bar temperature.

## The scroll sequence

1. The cover pairs the Iced Americano with the bilingual heading from the original V60 artwork. The small price label opens the Americano details. Menu and directions are both available on the first screen.
2. Three photographs move gently around the café’s note in a short scroll section.
3. The V60 still expands from a portrait to the viewport. Navy shading keeps the cream text readable throughout the transition. The coffee count and price range come from the actual menu.
4. Flat White, Tamr Matcha and Almond Croissant appear together. Each card shows the current menu price and links to its category.
5. Browse all 61 entries in nine categories in the gallery or price list. The retail feature links to the coffee bags. The Visit section offers directions, hours, a map, calling and Instagram.

The page uses native mobile scrolling, sticky sections and CSS masks. A single animation frame handles visible scroll updates. GSAP, ScrollTrigger and Lenis are loaded for desktop pointers. Reduced motion presents the V60 image and favourites without scroll-driven animation.

## Design

| Element | Specification |
| --- | --- |
| Colour | Creamy beige #ECDCC8 with the supplied texture and fine grain, almond cream #F1D9C2 and Yebou navy #0C2740 for the type, logo, product label, V60 feature, navigation drawer and footer. Secondary text uses #142D43. |
| Type | DM Sans and Newsreader Italic for English. Amiri Regular for Arabic display headings and Noto Sans Arabic for menus, labels and controls. Local web subsets and OFL licences are in app/fonts. |
| Scale | Fluid headings from 52 to 128 px, a viewport-scaled cover and 14 to 21 px reading sizes. |
| Grid | Centre axis for photography, responsive margins and three desktop favourites that stack as compact rows on phones. |
| Motion | Staggered movement in the café note, a scroll-controlled V60 crop and a gentle opening zoom. |

## Project files

```text
app/
  [lang]/layout.tsx         Language, fonts and metadata
  [lang]/page.tsx           Page order and structured data
  fonts/                    Local WOFF2 files with licences
  globals.css               Shared styles and opening composition
  story.css                 Scroll layouts, masks and motion preferences
  menu.css                  Menu gallery, list and detail
  closing.css               Retail, visit and footer
  robots.ts, sitemap.ts     Crawler routes
components/
  Cover.tsx                 Navigation, language and iced Americano
  Menu.tsx, PlainMenu.tsx   Interactive and no-script menus
  Motion.tsx                Motion setup and cleanup
  Sections.tsx              Café note, V60, retail, location and footer
  Selection.tsx             Three linked favourites
lib/
  menu.json                 Products, prices, descriptions and categories
  site.ts                   Contact settings and navigation
public/
  photos/                   Original uploads and optimized AVIF copies
  menu/                     Yebou website photography and fallback images
  icon.png, yebou.png       Original café branding
PHOTOS.md                   Image register
.env.example                Optional WhatsApp configuration
next.config.ts              Locale routing and media caching
package.json, package-lock.json
eslint.config.mjs, postcss.config.mjs, tsconfig.json
```

## Asset and launch checklist

- [x] Original café logo and favicon. All product photography mapped to uploads or Yebou source files.
- [x] Full-resolution portraits and landscape photography with responsive framing. Duplicate menu photographs share files.
- [x] English and RTL Arabic. Local fonts with licences. All 61 items available, including the hot and iced filters.
- [ ] Choose an approved photograph for Visit. A horizontal entrance photo with the real signage visible will help guests identify the storefront. A well-lit image of the service counter is another option.
- [ ] Ask the café to confirm the address, phone, hours and map pin before publishing. These details were taken from [2Go Qatar](https://2go.qa/) and [Restaurant Guru](https://restaurantguru.com/Yebou-Specialty-Coffee-Doha) during the original audit. Check the unusual midnight Saturday opening in particular.
- [ ] Official WhatsApp number — [PLACEHOLDER]. Set NEXT_PUBLIC_WHATSAPP in .env.local to the confirmed number including country code and rebuild. The site omits this link until configured.
- [ ] Confirm the current menu and Arabic translations with the café before launch. Check the mobile link in physical iOS Safari and Android Chrome. Local Lighthouse results are simulations.

## Five optional upgrades

1. Store a short list of favourite drinks locally on each visitor’s device.
2. Add shareable URLs for individual drinks.
3. Offer filters for V60 tasting notes and coffee origin.
4. Add a printable bilingual price list for the counter.
5. Let staff mark items unavailable and update prices through a small content editor.

