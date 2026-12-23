import { Product, WP_SITE, WP_UPLOADS } from '../braam-data';

const u = (p: string) => `${WP_UPLOADS}/${encodeURI(p)}`;
const link = (slug: string) => `${WP_SITE}/product/${slug}/`;

export const SHOP_FILTERS = [
  'All',
  'Tickets',
  'Holy Spirit Edition',
  'Anchored Camp 2026',
  '2HWTHS Edition',
  'Quote Edition',
  'T-shirts',
  'Hoodies',
  'Caps',
  'Accessories',
  'Stationery'
] as const;

export type ShopFilter = (typeof SHOP_FILTERS)[number];

export const ALL_PRODUCTS: Product[] = [
  {
    id: 'prod-6282', wpId: 6282, slug: 'carols-at-night-online-payment',
    name: 'Carols At Night | Online Payment', category: 'Tickets', collection: 'Tickets',
    price: 250, sku: 'BF-CAROL-2026', tag: 'Mon 21 Dec 2026',
    image: u('2026/12/Untitled-Design-24.png'), inStock: true,
    options: 'Monday, 21 December 2026 · 18:00 · Event Ticket (no shipping)',
    desc: 'Four days before Christmas, take one evening to slow down and sing. Christmas Carol Night brings family and friends together to celebrate the birth of Jesus through the carols of the season.\n\nDate: Monday, 21 December 2026 · Time: 18:00 · Venue: 286 Weltevreden Rd, Blackheath, Randburg (across from Cresta Mall) · Price: R250 per ticket.\n\nThis is an event ticket, so nothing will be shipped. Please bring your order confirmation to the event.',
    officialUrl: link('carols-at-night-online-payment')
  },
  {
    id: 'prod-6252', wpId: 6252, slug: 'holy-spirit-john-1613-hoodie',
    name: 'Holy Spirit John 16:13 – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: u('2026/05/Gemini_Generated_Image_wsbgnkwsbgnkwsbg.png'), inStock: true,
    desc: 'Holy Spirit John 16:13 – Hoodie from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-john-1613-hoodie')
  },
  {
    id: 'prod-6250', wpId: 6250, slug: 'power-when-the-holy-spirit-comes-on-you-hoodie',
    name: 'Power when the Holy Spirit comes on you – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: u('2026/05/Gemini_Generated_Image_oozqssoozqssoozq.png'), inStock: true,
    desc: 'Power when the Holy Spirit comes on you – Hoodie from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('power-when-the-holy-spirit-comes-on-you-hoodie')
  },
  {
    id: 'prod-6249', wpId: 6249, slug: 'holy-spirit-113-14-hoodie',
    name: 'Holy Spirit 1:13-14 – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: u('2026/05/Gemini_Generated_Image_o821cko821cko821.png'), inStock: true,
    desc: 'Holy Spirit 1:13-14 – Hoodie from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-113-14-hoodie')
  },
  {
    id: 'prod-6248', wpId: 6248, slug: 'holy-spirit-113-14-brown-hoodie',
    name: 'Holy Spirit 1:13-14 | Brown – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: u('2026/05/Gemini_Generated_Image_pzgdrmpzgdrmpzgd.png'), inStock: true,
    desc: 'Holy Spirit 1:13-14 | Brown – Hoodie from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-113-14-brown-hoodie')
  },
  {
    id: 'prod-6247', wpId: 6247, slug: 'holy-spirit-act-18-hoodie',
    name: 'Holy Spirit Act 1:8 – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: u('2026/05/Gemini_Generated_Image_1ho5oq1ho5oq1ho5.png'), inStock: true,
    desc: 'Holy Spirit Act 1:8 – Hoodie from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-act-18-hoodie')
  },
  {
    id: 'prod-6208', wpId: 6208, slug: 'holy-spirit-act-18',
    name: 'Holy Spirit Act 1:8', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: u('2026/05/38.png'), inStock: true,
    gallery: [u('2026/05/38.png'), u('2026/05/39.png')],
    desc: 'Holy Spirit Act 1:8 T-shirt from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-act-18')
  },
  {
    id: 'prod-6206', wpId: 6206, slug: 'holy-spirit-113-14-brown',
    name: 'Holy Spirit 1:13-14 | Brown', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: u('2026/05/36.png'), inStock: true,
    gallery: [u('2026/05/36.png'), u('2026/05/37.png')],
    desc: 'Holy Spirit 1:13-14 | Brown T-shirt from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-113-14-brown')
  },
  {
    id: 'prod-6205', wpId: 6205, slug: 'holy-spirit-113-14',
    name: 'Holy Spirit 1:13-14', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: u('2026/05/34.png'), inStock: true,
    gallery: [u('2026/05/34.png'), u('2026/05/35.png')],
    desc: 'Holy Spirit 1:13-14 T-shirt from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-113-14')
  },
  {
    id: 'prod-6204', wpId: 6204, slug: 'holy-spirit-john-1613',
    name: 'Holy Spirit John 16:13', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: u('2026/05/32.png'), inStock: true,
    gallery: [u('2026/05/32.png'), u('2026/05/33.png')],
    desc: 'Holy Spirit John 16:13 T-shirt from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('holy-spirit-john-1613')
  },
  {
    id: 'prod-6203', wpId: 6203, slug: 'power-when-the-holy-spirit-comes-on-you',
    name: 'Power when the Holy Spirit comes on you', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: u('2026/05/30.png'), inStock: true,
    gallery: [u('2026/05/30.png'), u('2026/05/31.png')],
    desc: 'Power when the Holy Spirit comes on you T-shirt from the official BRAAM Family Holy Spirit Edition.',
    officialUrl: link('power-when-the-holy-spirit-comes-on-you')
  },
  {
    id: 'prod-6036', wpId: 6036, slug: 'anchored-faith-unisex-tee',
    name: 'Anchored Faith Unisex Tee', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 250, tag: 'Anchored 2026',
    image: u('2026/04/12.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Make a bold yet meaningful statement with the Anchored Faith Unisex Tee—where simplicity meets purpose. Designed in a clean white finish, this t-shirt features a striking anchor graphic surrounded by soft floral accents and the powerful scripture Hebrews 6:19, symbolizing unwavering hope and spiritual stability.\n\nCrafted from soft, breathable fabric, this tee delivers a comfortable fit for all-day wear, making it perfect for both men and women.',
    officialUrl: link('anchored-faith-unisex-tee')
  },
  {
    id: 'prod-6028', wpId: 6028, slug: 'anchored-faith-classic-tee',
    name: 'Anchored Faith Classic Tee', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/14.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Stay grounded in style with the Anchored Faith Classic Tee—a modern essential designed with purpose and comfort in mind. This crisp white t-shirt features subtle grey trim on the collar and sleeves, giving it a clean, contemporary edge. The centerpiece showcases an elegant anchor motif framed by soft floral elements, paired with the inspiring scripture Hebrews 6:19—a reminder of hope as an anchor for the soul.\n\nMade from lightweight, breathable fabric, this tee offers all-day comfort with a relaxed, flattering fit.',
    officialUrl: link('anchored-faith-classic-tee')
  },
  {
    id: 'prod-6019', wpId: 6019, slug: 'anchored-grace-polo-tee',
    name: 'Anchored Grace Polo Tee', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/13.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Elevate your everyday style with the Anchored Grace Polo Tee—a perfect blend of comfort, meaning, and elegance. Crafted from soft, breathable fabric, this crisp white polo features a refined green collar and sleeve trim for a polished finish. At the heart of the design is a beautifully detailed anchor emblem surrounded by delicate floral accents, symbolizing hope and steadfast faith, inspired by Hebrews 6:19.',
    officialUrl: link('anchored-grace-polo-tee')
  },
  {
    id: 'prod-6009', wpId: 6009, slug: 'anchor-of-my-soul-premium-sweatshirt-black-edition',
    name: 'Anchor of My Soul Premium Sweatshirt – Black Edition', category: 'Hoodies', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/Untitled-design-2026-04-14T150328.524.png'), inStock: true,
    gallery: [u('2026/04/Untitled-design-2026-04-14T150328.524.png'), u('2026/04/20260414_1445_Image-Generation_remix_01kp60be3me8mbq00att39a6fr.png'), u('2026/04/20260414_1448_Image-Generation_remix_01kp60fb7xfpvvd63ph5kw557k.png')],
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Wrap yourself in faith, strength, and timeless style with the Anchor of My Soul Premium Sweatshirt. Featuring a bold and detailed anchor-and-cross design with the powerful message “Jesus – The Anchor of My Soul” inspired by Hebrews 6:19a, this piece represents hope, stability, and unwavering belief.\n\nCrafted in a sleek black finish with a soft cotton blend, high-definition durable print, and relaxed fit for everyday wear.',
    officialUrl: link('anchor-of-my-soul-premium-sweatshirt-black-edition')
  },
  {
    id: 'prod-6001', wpId: 6001, slug: 'anchored-faith-performance-t-shirt-grey-edition',
    name: 'Anchored Faith Performance T-Shirt – Grey Edition', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/10-1.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Stay grounded in your faith and your style with the Anchored Faith Performance T-Shirt. Designed in a sleek grey tone, this shirt features a bold “My Soul is Anchored” graphic inspired by Hebrews 6:19, symbolizing hope, strength, and stability.\n\nCrafted from breathable, lightweight fabric with clean “Braam Family” branding and a modern athletic fit.',
    officialUrl: link('anchored-faith-performance-t-shirt-grey-edition')
  },
  {
    id: 'prod-5992', wpId: 5992, slug: 'jesus-anchor-performance-t-shirt-navy-edition',
    name: 'Jesus Anchor Performance T-Shirt – Navy Edition', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/11-1.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Make a bold statement of faith with the Jesus Anchor Performance T-Shirt. This navy edition showcases a powerful “Jesus – The Anchor of My Soul” design, rooted in Hebrews 6:19, representing unwavering faith and hope in every season.\n\nSoft, moisture-friendly performance fabric finished with the signature “Braam Family” logo.',
    officialUrl: link('jesus-anchor-performance-t-shirt-navy-edition')
  },
  {
    id: 'prod-5979', wpId: 5979, slug: 'anchored-faith-graphic-t-shirt',
    name: 'Anchored Faith Graphic T-Shirt', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 250, tag: 'Anchored 2026',
    image: u('2026/04/9.png'), inStock: true,
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'Make a bold statement of hope and faith with the Anchored Faith Graphic T-Shirt. Featuring a clean white base and a striking “Anchored” design inspired by Hebrews 6:19, with a cross and anchor motif and subtle “Braam Family” detail.',
    officialUrl: link('anchored-faith-graphic-t-shirt')
  },
  {
    id: 'prod-5975', wpId: 5975, slug: 'anchored-soul-insulated-tumbler',
    name: 'Anchored Soul Insulated Tumbler', category: 'Accessories', collection: 'Anchored Camp 2026',
    price: 200, tag: 'Anchored 2026',
    image: u('2026/04/Untitled-design-2026-04-14T132913.251.png'), inStock: true,
    desc: 'Carry your faith with you wherever you go with the Anchored Soul Insulated Tumbler. Designed with a sleek, minimalist white finish, this tumbler features a bold “Anchored” emblem inspired by Hebrews 6:19 and added “Braam Family” detail.\n\nDouble-wall insulation keeps beverages hot or cold for hours, paired with a spill-resistant lid.',
    officialUrl: link('anchored-soul-insulated-tumbler')
  },
  {
    id: 'prod-5967', wpId: 5967, slug: 'anchored-faith-contrast-cap',
    name: 'Anchored Faith Contrast Cap', category: 'Caps', collection: 'Anchored Camp 2026',
    price: 150, tag: 'Anchored 2026',
    image: u('2026/04/7.png'), inStock: true,
    gallery: [u('2026/04/7.png'), u('2026/04/20260414_1237_Image-Generation_remix_01kp5s1jxxe1as11029t5x575f.png')],
    desc: 'Stay grounded in style and purpose with the Anchored Faith Contrast Cap. Featuring a clean white crown paired with a sleek black brim, stitched “Anchored” cross-and-anchor design (Hebrews 6:19), breathable fabric, and adjustable back closure.',
    officialUrl: link('anchored-faith-contrast-cap')
  },
  {
    id: 'prod-5966', wpId: 5966, slug: 'jesus-anchor-statement-cap',
    name: 'Jesus Anchor Statement Cap', category: 'Caps', collection: 'Anchored Camp 2026',
    price: 150, tag: 'Anchored 2026',
    image: u('2026/04/6.png'), inStock: true,
    gallery: [u('2026/04/6.png'), u('2026/04/20260414_1307_Image-Generation_remix_01kp5tr6hhek9ac2m62t1tb4fv.png')],
    desc: 'The Jesus Anchor Statement Cap boldly declares the foundation of your faith: “Jesus – The Anchor of My Soul.” With a strong contrast between the white crown and dark brim, it is rooted in Hebrews 6:19 and built for everyday confidence.',
    officialUrl: link('jesus-anchor-statement-cap')
  },
  {
    id: 'prod-5965', wpId: 5965, slug: 'anchored-faith-classic-cap',
    name: 'Anchored Faith Classic Cap', category: 'Caps', collection: 'Anchored Camp 2026',
    price: 150, tag: 'Anchored 2026',
    image: u('2026/04/5.png'), inStock: true,
    gallery: [u('2026/04/5.png'), u('2026/04/20260414_1313_Image-Generation_remix_01kp5v42g7ejjbwbb3e3rqj4ej.png')],
    desc: 'Simple. Strong. Unshakable. The Anchored Faith Classic Cap features a minimal circular “Anchored” design inspired by Hebrews 6:19—reliable, versatile, and easy to dress up or down.',
    officialUrl: link('anchored-faith-classic-cap')
  },
  {
    id: 'prod-5960', wpId: 5960, slug: 'anchored-grace-floral-cap',
    name: 'Anchored Grace Floral Cap', category: 'Caps', collection: 'Anchored Camp 2026',
    price: 150, tag: 'Anchored 2026',
    image: u('2026/04/4.png'), inStock: true,
    gallery: [u('2026/04/4.png'), u('2026/04/20260414_1317_Model-Wearing-Cap_remix_01kp5v8d2cehsty2m9w85p4swh.png')],
    desc: 'A soft expression of faith with a touch of elegance. The Anchored Grace Floral Cap blends a timeless “Anchored” message with subtle floral details. Designed with a breathable white crown and a muted olive brim.',
    officialUrl: link('anchored-grace-floral-cap')
  },
  {
    id: 'prod-5951', wpId: 5951, slug: 'anchor-of-my-soul-hoodie',
    name: 'Anchor of My Soul Hoodie', category: 'Hoodies', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: u('2026/04/Untitled-design-2026-04-14T114517.268.png'), inStock: true,
    gallery: [u('2026/04/Untitled-design-2026-04-14T114517.268.png'), u('2026/04/20260414_1143_Faith-Inspired-Hoodie-Models_remix_01kp5nx5p9f32vytf9j29k8pyf.png')],
    options: 'Sizes: S, M, L, XL, 2XL, 3XL',
    desc: 'The Anchor of My Soul Hoodie combines comfort, style, and a powerful message of faith. Designed in a sleek black finish with a contrasting light hood, featuring a striking anchor graphic centered around “Jesus – The Anchor of My Soul” and Hebrews 6:19a.\n\nSoft fabric, adjustable drawstring hood, and front pocket.',
    officialUrl: link('anchor-of-my-soul-hoodie')
  },
  {
    id: 'prod-5932', wpId: 5932, slug: 'childrens-day-t-shirt-kids-design',
    name: 'Children’s Day T-shirt – Kids Design', category: 'T-shirts', collection: 'Clothing',
    price: 150, tag: 'Children’s Day 2026',
    image: u('2026/03/3-1.png'), inStock: true,
    gallery: [u('2026/03/3-1.png'), u('2026/03/4-2.png')],
    options: 'Sizes: S, M, L, XL, 2XL',
    desc: 'Big Faith. Big Joy. Big Kids! BRAAM Family Church – Children’s Day 2026. This special Children’s Day T-shirt celebrates the joy, faith, and bright future of every child at BRAAM Family Church. Comfortable for play and meaningful for the moment.',
    officialUrl: link('childrens-day-t-shirt-kids-design')
  },
  {
    id: 'prod-5904', wpId: 5904, slug: 'childrens-day-t-shirt',
    name: 'Children’s Day T-shirt', category: 'T-shirts', collection: 'Clothing',
    price: 250, tag: 'Children’s Day 2026',
    image: u('2026/03/1.png'), inStock: true,
    gallery: [u('2026/03/1.png'), u('2026/03/2-1.png')],
    options: 'Sizes: S, M, L, XL, 2XL',
    desc: 'Big Faith. Big Joy. Big Kids! BRAAM Family Church – Children’s Day 2026. Adult edition celebrating the joy, faith, and bright future of every child at BRAAM Family Church.',
    officialUrl: link('childrens-day-t-shirt')
  },
  {
    id: 'prod-5889', wpId: 5889, slug: 'september-spring-camp-2026',
    name: 'September Spring Camp 2026', category: 'Tickets', collection: 'Tickets',
    price: 300, priceLabel: 'R300 – R1,700', tag: 'Camp Ticket',
    image: u('2026/03/Untitled-design-9.png'), inStock: true,
    options: 'Pay Deposit · Pay in Full · Pay in Installments',
    desc: 'BRAAM Family Spring Camp 2026 – Anchored (Tuesday, 1 September – Friday, 4 September 2026). Full participation fee R1,700 includes accommodation, all meals, transport, and t-shirt. Deposit R400 (non-refundable).',
    officialUrl: link('september-spring-camp-2026')
  },
  {
    id: 'prod-5457', wpId: 5457, slug: '2hwths-new-design-october-25-design-6',
    name: '2HWTHS New Design October 25 | Design 6', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/8.jpg'), inStock: true,
    options: 'Male & Female · Color: Black, White, Blue · Sizes: S–2XL',
    desc: 'Available for Male and Female. Colors: Blue, Black, White.',
    officialUrl: link('2hwths-new-design-october-25-design-6')
  },
  {
    id: 'prod-5441', wpId: 5441, slug: '2hwths-new-design-october-25-design-5',
    name: '2HWTHS New Design October 25 | Design 5', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/7.jpg'), inStock: true,
    options: 'Color: Black, White, Blue · Sizes: S–2XL',
    desc: '2HWTHS New Design October 25 | Design 5 T-shirt.',
    officialUrl: link('2hwths-new-design-october-25-design-5')
  },
  {
    id: 'prod-5425', wpId: 5425, slug: '2hwths-new-design-october-25-design-4',
    name: '2HWTHS New Design October 25 | Design 4', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/5.jpg'), inStock: true,
    gallery: [u('2025/09/5.jpg'), u('2025/09/10.png'), u('2025/09/9.png')],
    options: 'Color: Black, White, Blue · Sizes: S–2XL',
    desc: '2HWTHS New Design October 25 | Design 4 T-shirt.',
    officialUrl: link('2hwths-new-design-october-25-design-4')
  },
  {
    id: 'prod-5409', wpId: 5409, slug: '2hwths-new-design-october-25-design-3',
    name: '2HWTHS New Design October 25 | Design 3', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/4.jpg'), inStock: true,
    gallery: [u('2025/09/4.jpg'), u('2025/09/8.png')],
    options: 'Color: Black, White, Blue · Sizes: S–2XL',
    desc: '2HWTHS New Design October 25 | Design 3 T-shirt.',
    officialUrl: link('2hwths-new-design-october-25-design-3')
  },
  {
    id: 'prod-5393', wpId: 5393, slug: '2hwths-new-design-october-25-design-2',
    name: '2HWTHS New Design October 25 | Design 2', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/3.jpg'), inStock: true,
    options: 'Male & Female · Color: Black, White, Blue · Sizes: S–2XL',
    desc: 'Available for Male and Female. 2HWTHS New Design October 25 | Design 2.',
    officialUrl: link('2hwths-new-design-october-25-design-2')
  },
  {
    id: 'prod-5377', wpId: 5377, slug: '2hwths-new-design-october-25',
    name: '2HWTHS New Design October 25 | Design 1', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/09/1.jpg'), inStock: true,
    gallery: [u('2025/09/1.jpg'), u('2025/09/2.png'), u('2025/09/4.png'), u('2025/09/3.png')],
    options: 'Male & Female · Color: Black, White, Blue · Sizes: S–2XL',
    desc: 'Available for Male and Female. 2HWTHS New Design October 25 | Design 1.',
    officialUrl: link('2hwths-new-design-october-25')
  },
  {
    id: 'prod-5164', wpId: 5164, slug: '2-hours-with-the-holy-spirit-hoodie',
    name: '2 Hours with the Holy Spirit – Hoodie', category: 'Hoodies', collection: '2HWTHS Edition',
    price: 320, tag: '2HWTHS Edition',
    image: u('2025/08/8.png'),
    gallery: [u('2025/08/8.png'), u('2025/08/6.png'), u('2025/08/9.png'), u('2025/08/merch-square-2.png'), u('2025/08/merch-square-3.png')],
    inStock: true,
    options: 'Color: Black, White, Blue · Sizes: S–2XL',
    desc: 'Official 2 Hours with the Holy Spirit – Hoodie. Available in Black, White, and Blue (S–XXL) on braamfamily.co.za.',
    officialUrl: link('2-hours-with-the-holy-spirit-hoodie')
  },
  {
    id: 'prod-5130', wpId: 5130, slug: '2-hours-with-the-holy-spirit-t-shirt',
    name: '2 Hours with the Holy Spirit – T-shirt', category: 'T-shirts', collection: '2HWTHS Edition',
    price: 200, tag: '2HWTHS Edition',
    image: u('2025/08/3.png'), inStock: true,
    gallery: [u('2025/08/3.png'), u('2025/08/5.png'), u('2025/08/7.png'), u('2025/08/4.png'), u('2025/08/2.png'), u('2025/08/1.png')],
    options: 'Color: Black, White, Red, Yellow, Blue · Sizes: S–2XL',
    desc: 'Official 2 Hours with the Holy Spirit – T-shirt.',
    officialUrl: link('2-hours-with-the-holy-spirit-t-shirt')
  },
  {
    id: 'prod-5050', wpId: 5050, slug: 'divine-wisdom-calendar-2025',
    name: 'Divine Wisdom Calendar 2025', category: 'Stationery', collection: 'Stationery',
    price: 150, tag: 'Stationery',
    image: u('2025/02/3.png'), inStock: true,
    gallery: [u('2025/02/3.png'), u('2025/02/4.png'), u('2025/02/2.png'), u('2025/02/1.png')],
    desc: 'Official BRAAM Family Divine Wisdom Calendar 2025.',
    officialUrl: link('divine-wisdom-calendar-2025')
  },
  {
    id: 'prod-4605', wpId: 4605, slug: 'position-brings-provision',
    name: 'Position Brings Provision', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/12.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Position Brings Provision — official BRAAM Family Quote Edition T-shirt.',
    officialUrl: link('position-brings-provision')
  },
  {
    id: 'prod-4599', wpId: 4599, slug: 'do-not-yield-to-fear',
    name: 'Do Not Yield To Fear', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/11.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Do Not Yield To Fear — official BRAAM Family Quote Edition T-shirt.',
    officialUrl: link('do-not-yield-to-fear')
  },
  {
    id: 'prod-4593', wpId: 4593, slug: 'serve-god',
    name: 'Serve God', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/10.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Serve God — official BRAAM Family Quote Edition T-shirt.',
    officialUrl: link('serve-god')
  },
  {
    id: 'prod-4587', wpId: 4587, slug: 'always-provided-for',
    name: 'Always provided For', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/9.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Always provided For — official BRAAM Family Quote Edition T-shirt.',
    officialUrl: link('always-provided-for')
  },
  {
    id: 'prod-4581', wpId: 4581, slug: 'arise-in-your-calling',
    name: 'Arise in your calling', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/8.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'As you heed His call, remember that He knows you intimately and has equipped you for a purpose that transcends your individuality, enabling you to shine your light even brighter in an increasingly dark world.',
    officialUrl: link('arise-in-your-calling')
  },
  {
    id: 'prod-4575', wpId: 4575, slug: 'prayer-is-for-everyone',
    name: 'Prayer is for Everyone', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/7.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'In Isaiah 62:6-7, the prophet speaks of the watchmen who were posted to pray day and night until Jerusalem was restored to its glory. Through constant prayer, we can be watchmen of our families and loved ones. Prayer is not a gift of the Holy Spirit for a selected few; it is for everyone.',
    officialUrl: link('prayer-is-for-everyone')
  },
  {
    id: 'prod-4568', wpId: 4568, slug: 'constant-prayer',
    name: 'Constant Prayer', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/6.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Through prayer, we can cancel the plans of Satan. In Luke 22:31-32, Satan planned to shake Simon Peter’s faith, but Jesus prayed for his faith not to fail. In Hebrews 5:7, Jesus offered prayers and petitions with loud cries and tears and God answered Him. He comes to the rescue of those who cry out for His help.',
    officialUrl: link('constant-prayer')
  },
  {
    id: 'prod-4561', wpId: 4561, slug: 'yashav',
    name: 'Yashav (Position)', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/5.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'The position that God has ordained for you is what leads to provision in your life—sitting down, resting in Him. In John 6:10-11, before multiplying the bread, Jesus instructed the people to “sit down.” Your task is to “Yashav” in the secret place of God (Psalms 91:1-2) continually—to sit, rest, and abide in His presence forever and ever.',
    officialUrl: link('yashav')
  },
  {
    id: 'prod-4555', wpId: 4555, slug: 'meakness-humilityteachability',
    name: 'Meakness = Humility+Teachability', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/4.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Meekness is the second key. This is a combination of humility and teachability. A person who is meek is always in the position to receive from God (see Matthew 5:5). Hence, God resists the proud and exalts the humble (see James 4:6-10).',
    officialUrl: link('meakness-humilityteachability')
  },
  {
    id: 'prod-4549', wpId: 4549, slug: 'express-your-salvation',
    name: 'Express your salvation', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/3.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Salvation is more than just a confession; it is holistic in the sense that everything in our lives must express it.',
    officialUrl: link('express-your-salvation')
  },
  {
    id: 'prod-4543', wpId: 4543, slug: 'disciplined-mind-disciplined-body',
    name: 'Disciplined Mind = Disciplined Body', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/2.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'To master discipline in the body, you need to keep your mind disciplined.',
    officialUrl: link('disciplined-mind-disciplined-body')
  },
  {
    id: 'prod-4522', wpId: 4522, slug: 'yashav-hebrew-writing',
    name: 'Yashav (Hebrew writing)', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: u('2023/11/1.png'), inStock: true,
    options: 'Sizes: S, M, L, XL',
    desc: 'Psalm 91:1 – He who dwells in the secret place of the Most High shall abide under the shadow of the Almighty.',
    officialUrl: link('yashav-hebrew-writing')
  }
];
