# BRAAM Family Assets & Full-Scrape Audit (2026-12-16)

Verified directly against `https://www.braamfamily.co.za` (WordPress REST API `wp/v2/*`, WooCommerce Store API `wc/store/v1/products`, all 15 pages of `wp/v2/media`, `wp-sitemap.xml`, and live post/page HTML).

## Local verified official copies (`public/images/`)

Two official assets from `https://www.braamfamily.co.za` are stored locally for instant first paint (LCP) and offline/fallback resilience:

- `public/images/official-braam-logo.png` — Official BRAAM Family logo (`2020/04/RE-1.png`), used as fallback for the 2026 logo.
- `public/images/official-family-gathering.jpg` — Official BRAAM Family community gathering photo (`2025/01/IMG_1769-1-1-scaled.jpg`), used as hero slide 0 and global photo fallback.

> **Sandbox limitation (binary mirroring):** Outbound network access from `bash` (`curl`) to `braamfamily.co.za` is blocked in this sandbox, and the page-fetch tool returns text/markdown only (no binary downloads). All other images, PDFs, MP3s, and MP4s reference their verified canonical `https://www.braamfamily.co.za/wp-content/uploads/...` URLs (with `encodeURI` for Unicode filenames such as en-dashes) and fall back gracefully to the local copies or clean icon cards if offline or hotlink-blocked.

## Complete inventory integrated into `src/app/`

| Content type | Live site count | Integrated in app | Notes / remaining gaps |
| --- | --- | --- | --- |
| WordPress posts (metadata, cover, excerpt, speaker, categories) | 231 (2019-09-30 to 2026-05-19) | **231 / 231** (`posts-data.ts`, `posts-media-map.ts`) | 224 unique `featured_media` IDs mapped. |
| Full-text embedded articles | 112 text-bearing posts (`44` embedded + `68` 2023–2024 w/ galleries) | **44 / 112 verbatim** (`articles-all.ts` -> `articles-data.ts`, `articles-2025-a..c.ts`, `articles-classic-a..e.ts`) | **100%** of 2025–2026 text teachings (21), **100%** of testimonies (7), **100%** of 2019–2020 classic teachings (14), plus 2 bare 2023–2024 posts (`4799`, `3707`). Post `2964` (`comfort-vs-safety`) has an empty body on the live site (featured graphic only). Remaining **68** 2023–2024 posts (`4865..3627`) already include **100%** of their embedded inline slide graphics and metadata, plus live client-side WP REST `DOMParser` hydration (if CORS allows) and direct source links. |
| Downloadable PDFs | 92 | **92 / 92** (`media-library.ts`) | 89 linked to posts + 3 unlinked (`3109` 56-page Organigram, `2576`, `1152`). |
| Quote carousel collections | 29 | **29 / 29** (`post-galleries.ts`) | **342 total slides** (including covers), ordered per live HTML where verified (e.g. `/rest/` 16 slides, `2571/2558/2531`, `2525..2394`). |
| Extra post/slide gallery images | All 15 pages of `wp/v2/media` audited (excl. theme demos) | **654 unique extra images** across **122 posts** (`post-galleries.ts`) | Deduplicated against `POST_MEDIA_PATHS` and inline `ArticleBlock` images; displayed with a keyboard-accessible lightbox. |
| Embedded YouTube videos (2019–2020 posts) | 15 found across 10 posts | **15 / 15** (`POST_YOUTUBE_VIDEOS`) | Rendered as thumbnail cards linking to `youtube.com/watch?v=...`. Post `5673` (`day-1-vision-mission`) also embeds a Google Drive MP4 whose iframe `src` is stripped by text fetching; a dedicated callout links directly to the official post. |
| Audio exhortations (MP3) | 17 church MP3s (15 EN, 2 FR; skips demo `ceremony.mp3`) | **17 / 17** (`media-library.ts`) | Includes official audio page artwork (`2894`, `2326`). |
| Official MP4 videos | 5 | **5 / 5** (`media-library.ts`) | Hosted canonically on `braamfamily.co.za`. |
| WordPress categories | 21 (19 non-empty) | **19 / 19** (`braam-data.ts`) | Skips empty `Uncategorized` (1) and `Establishment` (380). |
| WordPress pages / routes | 20 (incl. empty `/blog/`, alt `/home/`, 2015 demo `2153`) | **23 routes** (`app.routes.ts`) | Added `/carols-at-night-online-payment` and `/testimony-form` for exact parity with live pages `6284` and `3254`. |
| WooCommerce products & images | 48 products (19 multi-image, 29 single-image = **80 images**) | **48 / 48** & **80 / 80 images** (`products-data.ts`) | Sourced authoritatively from `wc/store/v1/products` (including gallery photos hidden from `wp/v2/media`), with exact live size/color/payment attributes. |
| Official contact & brand imagery | 2026 logos, theme banners, `IMG_*` church photos, camp, donations, contact, audio, testimony form | Wired in `LIVE_MEDIA` & `REAL_CHURCH_PHOTOS` | Includes `2020/04/cellphone-cellular-communication-connection-263564.jpg`, `2021/06/Braam-family-3.png`, `2021/04/WhatsApp-Image-2021-03-25-at-21.57.17.jpeg`, `2020/04/The-Power-of-Testimony-mp3-image.jpg`, `2026/12/Untitled-Design-24.png`. |

## Intentionally excluded obsolete/demo WordPress items

- `portfolio-demo-1..12` (2015 Soledad theme demo), page `2153` (2015 demo), audio `2004` (`ceremony.mp3`), `soledad-placeholder-*`, `woocommerce-placeholder.png`, `placeholder-*.png`, `evergreen-2-*`, `ava*.jpg`, `graphic-img-01*`, `logo-1..5.png`, `2015–2017` theme demo media (`440..245`, `2047..2000`), `2020/04` theme demos (`2189..1735`, `1545..1535`), `2019/10` log files and unused stock (`522..580`), and unused/unassigned uploads not attached to any live page, post, or product (`2026/04/10.png`, `11.png`, `2025/09/2.jpg`, `6.jpg`).

## Removed AI placeholder images

The 6 previously generated AI placeholder JPEGs (`hero-sanctuary.jpg`, `card-cresta-foyer.jpg`, `card-vision-monday.jpg`, `card-prayer-worship.jpg`, `card-outreach-jhb.jpg`, `card-study-word.jpg`) remain removed and replaced exclusively with official BRAAM Family photography.
