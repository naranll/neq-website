# Assistance log

| Milestone | AI contribution | My work and verification |
| --- | --- | --- |
| 2026-12-25 mobile header | Codex updated the header HTML and responsive CSS to show the user-supplied call SVG on mobile, retain the desktop phone number, and remove visible menu text while keeping accessible labels and 44px touch targets. | User requested the header changes and supplied the SVG. Codex ran typecheck and build; visual browser review remains pending. |
| Setup | AI supplied initial configuration, folder commands, and setup instructions. | I ran the setup locally and verified that /api/health returned HTTP 200. |
| DOM and signals | AI drafted dom.ts and reactive.ts, and supplied the counter demo and import guidance. | I integrated the files, ran typecheck, and confirmed that the counter updated in the browser. |
| Components and routing | AI drafted component.ts and router.ts and supplied browser demo snippets. | I integrated and tested a custom element and navigation between the two pages. |
| Shared store | AI drafted store.ts and ran standalone checks. | I added the file to the project. |
| Homepage | AI drafted home-page.ts and suggested an import-path correction after the first typecheck failed. | I added the homepage source. Record the typecheck and browser result here once verified. |
| Reference documentation | AI prepared starter project instructions and templates, and located the existing master prompt and lecture notes. | Add the materials actually copied into the project and any corrections. |
| 2026-12-18 local demo | Codex authored the homepage, category catalog, shared product data and detail view for K-730M and ST-9000 PRIMA, contact page, responsive styles, and application routing changes. Codex sourced manufacturer specifications and the dealer phone number, reused the existing custom elements and router, and added signal-based hero controls. | I supplied the demo brief, existing framework, local photos, and content direction. Codex ran typecheck and build and verified both product flows in headless Chrome at 1440px and 390px, including product reload, section navigation, and the phone link. Codex also verified the Worker health endpoint. My own browser review and authorship assessment remain pending. |
| 2026-12-18 phone correction | Codex updated the displayed phone number and click-to-call links and corrected the contact source note. | I supplied the replacement number +976 8810-6336. |
| 2026-12-18 design review | Codex rendered and reviewed all 14 pages of the design guide, captured the existing site, and authored the photo-led responsive hero with manual carousel, mobile disclosure navigation, image-led categories, K-730M feature gallery, scroll-tracking section navigation, and targeted catalogue improvements. Codex sourced and sized photos, generated the browser output, and recorded browser tests and performance evidence. | I supplied the design brief, original local images, repository framework and course material. My own review and handwriting assessment remain pending. |

For new entries, record the change, what AI actually supplied, what I wrote or revised, and what I verified. Keep authorship and verification distinct.

## Demo media and content sources

| Local asset | Manufacturer reference | Status |
| --- | --- | --- |
| `public/img/k-at-work.jpg`, `public/img/k730.png` | [KIROVETS manufacturer catalog](https://en.kirovets-ptz.com/) | Existing local media. Exact photo provenance, configuration/model match, and publication permission require confirmation. |
| `public/img/featagro-st9000.jpg`, `public/img/featagro-st9000-schema.jpg` | [FEATAGRO ST-9000 PRIMA](https://featagro.ru/catalog/seyalki-tochnogo-vyiseva/seyalka-tochnogo-vyiseva-FEATAGRO-serii-ST-9000-PRIMA) | Existing local media consistent with the PRIMA branding. Exact asset provenance and publication permission require confirmation. |

The specification URLs are stored in `src/web/app/catalog.ts`. Both manufacturer dealer directories listed the company's previous phone number. The website now uses the user-supplied replacement number. The PRIMA compatibility requirements are taken from the manufacturer's technical table. Messenger, local equipment availability, approved cabin photos, video, and warranty terms require confirmation.

The demo code is AI-authored assistance. The 80% handwritten coursework target and the teacher's authorship counting method still require confirmation. Local PDF extraction was unavailable, so the supplied demo design brief and existing lecture notes guided this milestone.

## Design review media and verification

The design pass used pages 1, 4–5, 7 and 10–12 of `docs/reference/WEB YES - Design guide.pdf` for the palette, image scale, mobile navigation and feature panels. Codex rendered the PDF locally with Windows PDF APIs. The Toyota and Monnis examples informed the layout and navigation hierarchy. Norbu uses its own wordmark treatment, type hierarchy, solid charcoal caption bar and machinery photos.

| Asset | Source and status |
| --- | --- |
| `public/img/kirovets-k7m-cabin.jpg` | [K-7M Standard cabin photo](https://kirovets-ptz.com/upload/medialibrary/d57/jvx2t5w7uwfu23zcdat34i0wn9ijyrwa/Cab_k7m_obr.jpg), operator workplace section of the manufacturer's K-7M Standard catalog. Local demo media. |
| `public/img/kirovets-k7m-climate.jpg` | [K-7M Standard cabin climate photo](https://kirovets-ptz.com/upload/medialibrary/af1/jfi5lppyql37s8t956ouwi77b28swjv3/%D0%BA%D0%BB%D0%B8%D0%BC%D0%B0%D1%82-%D0%BF%D0%BE%D1%82%D0%BE%D0%BB%D0%BE%D0%BA_1600.jpg), operator workplace section. Local demo media. |
| `public/img/kirovets-k7m-engine.jpg` | [Standard 1 TMZ engine photo](https://kirovets-ptz.com/upload/medialibrary/75f/qufcrsiuuh0gcx53e6r03yi7nxf7658i/01-002-TMZsiniy.jpg), manufacturer engine section. Local demo media. |
| `public/img/kirovets-k7m-transmission.jpg` | [K-7M T7 transmission photo](https://kirovets-ptz.com/upload/medialibrary/4f7/hj8ixuwjtbnqpo6dsf0vv8j3g9rw65x0/%D0%BA%D0%BF%D0%BF2.jpg), manufacturer transmission section. Local demo media. |
| `public/img/category-sprayer.jpg` | [Spuitmachine aardappelen](https://commons.wikimedia.org/wiki/File:Spuitmachine_aardappelen.jpg) by JanvdF, CC0. Resized to 640 × 360 for a representative category photo. |
| `public/img/k730-card.jpg`, `public/img/featagro-st9000-card.jpg`, `public/img/category-tillage.jpg`, `public/img/k-at-work-mobile.jpg` | Resized JPEG derivatives of the existing local photos. Original media remains available for the detail pages and desktop hero. |

The supplier photos and cabin descriptions refer to the [K-7M Standard manufacturer catalog](https://kirovets-ptz.com/catalog/selkhoztekhnika/selskohozyajstvennye-traktory/kirovets-k7m/), which includes K-730M. The photos show the series rather than a confirmed locally supplied machine. Publication permission for supplier media still requires confirmation.

The `WebDev 26.11.22.pdf` file was rendered and reviewed. It is architecture lecture material. The separate grading brief is unavailable in `docs/course/`. The 3D viewer, WebAssembly implementation, and 80% authorship measurement remain pending. The cabin uses a photo gallery because a verified local panoramic or model asset is unavailable. See `docs/evidence/design-review/README.md` for the browser and performance results.

## Header and hero redesign (2026-12-26)

**Change.** Removed the header phone number/icon. Desktop header is now logo + a "Бүтээгдэхүүн" dropdown + "Холбоо барих" (`#/contact`); tablet/mobile (≤ 1024 px) show the logo and a frameless three-stripe menu button. The logo has a larger, bolder NORBU with EQUIPMENT spread to exactly the same width. The hero now has bare `<` `>` arrows at the sides of the photo, a bottom fade (clear for the top 80%, then darkening to the page's dark colour), and a stacked text block (product name, short intro, white pill "Дэлгэрэнгүй" button), left-aligned on desktop and centred on tablet/mobile.

**Files.** `public/index.html`, `public/css/base.css`, `src/web/main.ts`, `src/web/app/pages/home-page.ts`, `public/css/components.css` (rebuilt output in `public/js/`).

**What AI supplied.** The markup, CSS and TypeScript for the changes above, written to my instructions.

**What I wrote or revised.** The layout requirements (what the header and hero must contain, where each item sits). _Update this line with anything you edit by hand._

**Verified.** `npm run typecheck` and `npm run build` pass. Desktop, tablet and 390 px mobile layouts and the open dropdown and mobile menu were checked in screenshots.

**Open items.** The first hero slide's "K-743 / 435 морины хүчин чадалт Оросын трактор" text is sample copy from my example and is not in the catalog; confirm the model and power with the company before publishing.

## Contact page map (2026-12-26)

**Change.** Added the supplied Google Maps embed to the contact page. Desktop: contact cards on the left, map on the right. Tablet/mobile (≤ 1024 px): cards first, map below. Added a "Байршил" card with the place name from the embed.

**Files.** `src/web/app/pages/contact-page.ts`, `public/css/components.css` (rebuilt output in `public/js/`).

**Verified.** `npm run typecheck` and `npm run build` pass; the desktop and tablet layouts were checked in screenshots. The map tiles themselves did not render in the headless test browser, so check them in a real browser.

**Follow-up (same day).** Replaced the "Messenger pending" card with a Facebook card linking to the company page `https://www.facebook.com/people/NEQ/100063502214796/` (supplied by the owner; opens in a new tab). Removed `loading="lazy"` from the map iframe because the lazy iframe did not load in testing, and added an "open in Google Maps" link in the location card as a fallback.
