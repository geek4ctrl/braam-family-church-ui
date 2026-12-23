export const WP_SITE = 'https://www.braamfamily.co.za';
export const WP_UPLOADS = 'https://www.braamfamily.co.za/wp-content/uploads';

export const LIVE_MEDIA = {
  logo2026: `${WP_UPLOADS}/2026/03/Untitled-design-2026-03-06T185614.226.png`,
  logo2026Alt: `${WP_UPLOADS}/2026/03/Untitled-design-2026-03-06T185408.883.png`,
  logoFallback: '/images/official-braam-logo.png',
  trademark: `${WP_UPLOADS}/2026/04/braam-family-trade-mark6-scaled.png`,
  theme2026Banner: `${WP_UPLOADS}/2026/01/New-Theme-2026.png`,
  theme2026BannerAlt: `${WP_UPLOADS}/2026/01/New-theme-2026-ESTABLISHMENT.png`,
  theme2026Video: `${WP_UPLOADS}/2026/01/The-Year-of-Establishment-2026-1.mp4`,
  ogImage: `${WP_UPLOADS}/2025/06/braam-family-4.png`,
  gatheringHeroLocal: '/images/official-family-gathering.jpg',
  gatheringHeroLive: `${WP_UPLOADS}/2025/01/IMG_1769-1-1-scaled.jpg`,
  donationsPhoto: `${WP_UPLOADS}/2023/02/donation-charity.jpeg`,
  contactPhoto: `${WP_UPLOADS}/2020/04/cellphone-cellular-communication-connection-263564.jpg`,
  carols2026: `${WP_UPLOADS}/2026/12/Untitled-Design-24.png`,
  camp2026Poster: `${WP_UPLOADS}/2026/03/Untitled-design-9.png`,
  campValley: `${WP_UPLOADS}/2023/02/mountain-valley-landscape-with-stream-running-through.jpeg`,
  campPhotos: [
    `${WP_UPLOADS}/2023/02/WhatsApp-Image-2023-02-26-at-14.45.36.jpeg`,
    `${WP_UPLOADS}/2023/02/WhatsApp-Image-2023-02-24-at-08.18.04.jpeg`,
    `${WP_UPLOADS}/2023/02/WhatsApp-Image-2023-02-24-at-08.18.05.jpeg`,
    `${WP_UPLOADS}/2023/02/WhatsApp-Image-2023-02-24-at-08.18.05-1.jpeg`
  ],
  testimonyArtwork: `${WP_UPLOADS}/2023/01/God-is-Present-Willing-and-Able-1.png`,
  testimonyFormPhoto: `${WP_UPLOADS}/2021/06/Braam-family-3.png`,
  audioPagePhoto: `${WP_UPLOADS}/2021/04/WhatsApp-Image-2021-03-25-at-21.57.17.jpeg`,
  audioCoverPhoto: `${WP_UPLOADS}/2020/04/The-Power-of-Testimony-mp3-image.jpg`,
  organigramPdf: `${WP_UPLOADS}/2022/03/Braam-Family-Presentation-1-min.pdf`,
  day1Image: `${WP_UPLOADS}/2026/01/Untitled-design-2026-01-06T151154.063.png`,
  day1Pdf: `${WP_UPLOADS}/2026/01/Day-1-BF_WC-1_compressed.pdf`
} as const;

export const REAL_CHURCH_PHOTOS = [
  { src: '/images/official-family-gathering.jpg', live: `${WP_UPLOADS}/2025/01/IMG_1769-1-1-scaled.jpg`, alt: 'BRAAM Family community gathering (2025)' },
  { src: `${WP_UPLOADS}/2023/04/IMG_9809-scaled.jpg`, alt: 'BRAAM Family worship gathering' },
  { src: `${WP_UPLOADS}/2023/04/IMG_9762-scaled.jpg`, alt: 'BRAAM Family fellowship moment' },
  { src: `${WP_UPLOADS}/2023/04/IMG_9665-scaled.jpg`, alt: 'BRAAM Family service and teaching' },
  { src: `${WP_UPLOADS}/2023/04/IMG_9675-scaled.jpg`, alt: 'BRAAM Family members in praise' },
  { src: `${WP_UPLOADS}/2023/03/IMG_9354-scaled.jpg`, alt: 'BRAAM Family congregation' },
  { src: `${WP_UPLOADS}/2023/03/IMG_9425-scaled.jpg`, alt: 'BRAAM Family preaching the Word' },
  { src: `${WP_UPLOADS}/2023/03/IMG_9225-scaled.jpg`, alt: 'BRAAM Family community fellowship' },
  { src: `${WP_UPLOADS}/2023/03/IMG_9262-scaled.jpg`, alt: 'BRAAM Family prayer and worship' },
  { src: `${WP_UPLOADS}/2023/02/IMG_9149-scaled.jpg`, alt: 'BRAAM Family Vision Monday gathering' }
] as const;

export type PreachingGroup = 'All' | 'Discipleship' | 'Faith & Purpose' | 'Christ & Character' | 'Series & Camps' | 'Media & Stories';

export interface PreachingCategory {
  id: string;
  wpId: number;
  slug: string;
  name: string;
  count: number;
  group: Exclude<PreachingGroup, 'All'>;
  url: string;
  route?: string;
  image: string;
  accent: string;
  summary: string;
  summaryFr: string;
}

export interface Testimony {
  id: string;
  wpId: number;
  slug: string;
  name: string;
  date: string;
  title: string;
  titleFr: string;
  text: string;
  textFr: string;
  image: string;
  url: string;
}

export interface WeeklyEvent {
  id: string;
  day: string;
  dayFr: string;
  time: string;
  end: string;
  kind: string;
  kindFr: string;
  frequency: string;
  title: string;
  titleFr: string;
  desc: string;
  descFr: string;
  place: string;
  image: string;
}

export interface SpecialEvent {
  id: string;
  title: string;
  titleFr: string;
  badge: string;
  badgeFr: string;
  dateLabel: string;
  timeLabel: string;
  priceLabel: string;
  venue: string;
  status: 'upcoming' | 'past';
  summary: string;
  summaryFr: string;
  image: string;
  route: string;
  officialUrl: string;
  sku?: string;
}

export type ProductCategory =
  | 'Tickets'
  | 'T-shirts'
  | 'Hoodies'
  | 'Caps'
  | 'Accessories'
  | 'Stationery';

export interface Product {
  id: string;
  wpId: number;
  slug: string;
  name: string;
  category: ProductCategory;
  collection: string;
  price: number;
  priceLabel?: string;
  sku?: string;
  image: string;
  gallery?: string[];
  tag?: string;
  options?: string;
  desc: string;
  officialUrl: string;
  inStock: boolean;
}

export interface BraamPost {
  id: number;
  date: string;
  slug: string;
  title: string;
  speaker: string;
  excerpt: string;
  image: string;
  categories: number[];
  categoryNames: string[];
  link: string;
  pdfUrl?: string;
  hasFullBody?: boolean;
}

export interface ArticleBlock {
  type: 'p' | 'h2' | 'h3' | 'quote' | 'ul' | 'ol' | 'img';
  text?: string;
  items?: string[];
  src?: string;
  alt?: string;
}

export interface AudioExhortation {
  id: number;
  title: string;
  lang: 'EN' | 'FR';
  date: string;
  url: string;
}

export interface PdfDocument {
  id: number;
  title: string;
  date: string;
  url: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  icon: string;
  tone: string;
  href: string;
  text: string;
  textFr: string;
}

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  route?: string;
  queryParams?: Record<string, string>;
  url?: string;
  icon: string;
  keywords: string;
}

export const ARCHIVE_STATS = {
  posts: 231,
  fullTextArticles: 44,
  categories: 19,
  products: 48,
  productImages: 80,
  audioExhortations: 17,
  pdfDownloads: 92,
  testimonies: 7,
  quotes: 29,
  quoteSlides: 342,
  galleryImages: 654,
  youtubeVideos: 15,
  organigramPages: 56
} as const;

export const CHURCH_INFO = {
  name: 'BRAAM Family',
  fullName: 'BRAAM Family Church',
  acronym: 'B.R.A.A.M.',
  meaning: 'Believers with a Renewed And Awakened Mindset',
  meaningFr: 'Croyants au Regard Renouvelé et Éveillé',
  tagline: 'A Fire Fellowship',
  taglineFr: 'Une famille enflammée',
  theme2026: 'The Year of Establishment',
  theme2026Fr: 'L’Année de l’Établissement',
  founder: 'Pastor Elie Hamuli',
  foundingMentor: 'Pastor Joshua Kiluba',
  quote: '“A fire fellowship of Believers with a Renewed And Awakened Mindset; a revolution of the expressive love of God and a threat to the world of darkness.”',
  quoteFr: '« Un feu de communion ; une révolution de l’amour expressif de Dieu ; une menace pour le monde des ténèbres. »',
  address: '286 Weltevreden Rd, Blackheath, Randburg Johannesburg 2195',
  shortAddress: '286 Weltevreden Rd, Blackheath, Cresta, Randburg',
  mapsUrl: 'https://maps.google.com/?q=286+Weltevreden+Rd+Blackheath+Randburg+2195',
  email: 'info@braamfamily.co.za',
  phone: '078 229 1246',
  phoneIntl: '+27 78 229 1246',
  phoneHref: 'tel:+27782291246',
  founded: 2009,
  globalYear: 2023,
  yocoUrl: 'https://pay.yoco.com/BRAAMFAMILY',
  officialSite: WP_SITE,
  bank: {
    name: 'First National Bank (FNB)',
    accountName: 'Braam Family NPC',
    accountNumber: '62886055873',
    reference: 'Your name + donation',
    referenceFr: 'Votre nom + don'
  },
  campBank: {
    name: 'Standard Bank',
    accountName: 'RENEWED MINDSET (PTY) LTD',
    accountNumber: '10226737932',
    reference: 'Your name/CampTicket (e.g. Daniel/CampTicket)'
  }
} as const;

export const PREACHING_GROUPS: PreachingGroup[] = [
  'All',
  'Discipleship',
  'Faith & Purpose',
  'Christ & Character',
  'Series & Camps',
  'Media & Stories'
];

export const PREACHING_CATEGORIES: PreachingCategory[] = [
  {
    id: 'cat-294', wpId: 294, slug: 'to-be-like-christ', name: 'To Be Like Christ', count: 41,
    group: 'Christ & Character', url: `${WP_SITE}/category/to-be-like-christ/`,
    image: `${WP_UPLOADS}/2025/02/WhatsApp-Image-2025-07-17-at-15.45.50_a7859436.jpg`, accent: '#8B3D1A',
    summary: 'Growing in maturity, humility, and reflecting the image and likeness of Christ.',
    summaryFr: 'Grandir dans la maturité, l’humilité et refléter l’image de Christ.'
  },
  {
    id: 'cat-316', wpId: 316, slug: 'essentials', name: 'Essentials', count: 36,
    group: 'Discipleship', url: `${WP_SITE}/category/essentials/`,
    image: `${WP_UPLOADS}/2025/02/HOW-TO-LIVE-A-WORRY-FREE-LIFE-PART-2_20250725_143906_00001.png`, accent: '#1D4E89',
    summary: 'Foundational Biblical truths for growing strong in the Christian walk.',
    summaryFr: 'Les vérités bibliques fondamentales pour grandir solidement dans la foi.'
  },
  {
    id: 'cat-293', wpId: 293, slug: 'the-faith-lifestyle', name: 'The Faith Lifestyle', count: 33,
    group: 'Faith & Purpose', url: `${WP_SITE}/category/the-faith-lifestyle/`,
    image: `${WP_UPLOADS}/2026/05/fts-1-1.png`, accent: '#C84A0E',
    summary: 'Living out active, practical faith rooted in God’s spoken Word.',
    summaryFr: 'Vivre une foi active et concrète enracinée dans la Parole de Dieu.'
  },
  {
    id: 'cat-154', wpId: 154, slug: 'quotes', name: 'Quotes', count: 29,
    group: 'Media & Stories', url: `${WP_SITE}/category/quotes/`, route: '/quotes',
    image: `${WP_UPLOADS}/2021/11/Post-Cinza-e-Azul-de-Dia-do-Trabalhador-para-Instagram-1.png`, accent: '#5B4B8A',
    summary: 'Memorable takeaways and visual quote graphics from BRAAM Family teachings.',
    summaryFr: 'Des citations visuelles et pensées marquantes tirées des enseignements.'
  },
  {
    id: 'cat-291', wpId: 291, slug: 'look-to-god', name: 'Look To God', count: 27,
    group: 'Faith & Purpose', url: `${WP_SITE}/category/look-to-god/`,
    image: `${WP_UPLOADS}/2025/12/Black-and-Gold-Simple-Worship-Night-YouTube-Thumbnail-1.jpg`, accent: '#0F7B55',
    summary: 'Messages centered on anchoring your focus, prayer, trust, and hope in God.',
    summaryFr: 'Des messages pour ancrer son regard, sa prière et son espérance en Dieu.'
  },
  {
    id: 'cat-295', wpId: 295, slug: 'walking-with-god', name: 'Walking with God', count: 20,
    group: 'Discipleship', url: `${WP_SITE}/category/walking-with-god/`,
    image: `${WP_UPLOADS}/2024/09/WhatsApp-Image-2024-08-05-at-10.03.04.jpeg`, accent: '#0F7B55',
    summary: 'Cultivating daily intimacy, covenant grace, and obedience with the Spirit.',
    summaryFr: 'Cultiver l’intimité quotidienne, la grâce et l’obéissance par l’Esprit.'
  },
  {
    id: 'cat-290', wpId: 290, slug: 'christ-me-and-others', name: 'Christ, Me and Others', count: 12,
    group: 'Christ & Character', url: `${WP_SITE}/category/christ-me-and-others/`,
    image: `${WP_UPLOADS}/2025/12/Yellow-and-Black-Bold-Pop-Up-Market-Schedule-Instagram-Post.jpg`, accent: '#C84A0E',
    summary: 'Building Christ-centered relationships, fellowship, and outreach to others.',
    summaryFr: 'Bâtir des relations centrées sur Christ, la communion et le service.'
  },
  {
    id: 'cat-352', wpId: 352, slug: 'testimonies', name: 'Testimonies', count: 7,
    group: 'Media & Stories', url: `${WP_SITE}/category/testimonies/`, route: '/testimonies',
    image: LIVE_MEDIA.testimonyArtwork, accent: '#C84A0E',
    summary: 'Published stories of restoration, breakthrough, provision, and faith.',
    summaryFr: 'Témoignages publiés de restauration, de délivrance et de foi.'
  },
  {
    id: 'cat-349', wpId: 349, slug: 'the-new-shape', name: 'The New Shape', count: 6,
    group: 'Series & Camps', url: `${WP_SITE}/category/the-new-shape/`,
    image: `${WP_UPLOADS}/2023/03/God-is-Present-Willing-and-Able-29.png`, accent: '#2B5B84',
    summary: 'Camp & teaching series on renewal of the mind and being recreated in Jesus.',
    summaryFr: 'Série et camp sur le renouvellement de l’intelligence en Jésus.'
  },
  {
    id: 'cat-361', wpId: 361, slug: 'stay-in', name: 'Stay In', count: 5,
    group: 'Series & Camps', url: `${WP_SITE}/category/stay-in/`,
    image: `${WP_UPLOADS}/2023/09/Session-1.png`, accent: '#1D4E89',
    summary: 'Five-session 2023 camp series on entering and abiding in God’s presence.',
    summaryFr: 'Série de cinq sessions du camp 2023 sur demeurer dans la présence de Dieu.'
  },
  {
    id: 'cat-366', wpId: 366, slug: 'let-go-and-let-god', name: 'Let go and Let God', count: 4,
    group: 'Series & Camps', url: `${WP_SITE}/category/let-go-and-let-god/`,
    image: `${WP_UPLOADS}/2025/02/WhatsApp-Image-2025-07-24-at-13.26.25_68da88c6.jpg`, accent: '#0F7B55',
    summary: '2024 Camp series on surrendering control, stillness, and trusting God’s supply.',
    summaryFr: 'Série du camp 2024 sur l’abandon, le calme et la provision de Dieu.'
  },
  {
    id: 'cat-372', wpId: 372, slug: 'ht-takeover', name: 'HT Takeover', count: 3,
    group: 'Series & Camps', url: `${WP_SITE}/category/ht-takeover/`,
    image: `${WP_UPLOADS}/2026/05/2-2.png`, accent: '#8B3D1A',
    summary: 'Messages ministered by shepherds and home-team leaders across BRAAM Family.',
    summaryFr: 'Messages apportés par les bergers et responsables des cellules HT.'
  },
  {
    id: 'cat-292', wpId: 292, slug: 'management', name: 'Management', count: 3,
    group: 'Faith & Purpose', url: `${WP_SITE}/category/management/`,
    image: `${WP_UPLOADS}/2022/06/Untitled-design-43.png`, accent: '#9A5B13',
    summary: 'Stewardship, project leadership, and godly principles for managing resources.',
    summaryFr: 'Intendance et principes divins pour gérer les ressources de Dieu.'
  },
  {
    id: 'cat-373', wpId: 373, slug: 'rest-and-acceleration', name: 'Rest and Acceleration', count: 2,
    group: 'Series & Camps', url: `${WP_SITE}/category/rest-and-acceleration/`,
    image: `${WP_UPLOADS}/2026/05/SL1-J-1.jpeg`, accent: '#C84A0E',
    summary: 'Living free from condemnation and walking in fervent, effective prayer.',
    summaryFr: 'Vivre libre de la condamnation et marcher dans une prière efficace.'
  },
  {
    id: 'cat-20', wpId: 20, slug: 'blog', name: 'Blog', count: 2,
    group: 'Discipleship', url: `${WP_SITE}/category/blog/`,
    image: `${WP_UPLOADS}/2025/08/HOW-TO-LIVE-A-WORRY-FREE-LIFE_20250725_143810_00001.png`, accent: '#2B5B84',
    summary: 'Written reflections and camp sermon notes from BRAAM Family.',
    summaryFr: 'Réflexions écrites et notes de prédications du camp.'
  },
  {
    id: 'cat-375', wpId: 375, slug: 'god-is-present-willing-and-able', name: 'God is Present, Willing and Able', count: 1,
    group: 'Series & Camps', url: `${WP_SITE}/category/god-is-present-willing-and-able/`,
    image: `${WP_UPLOADS}/2026/05/2-2.png`, accent: '#C84A0E',
    summary: 'Walking in God’s truth and trusting His present, willing, and able heart.',
    summaryFr: 'Marcher dans la vérité d’un Dieu présent, disposé et capable.'
  },
  {
    id: 'cat-376', wpId: 376, slug: 'divine-wisdom', name: 'Divine Wisdom', count: 1,
    group: 'Series & Camps', url: `${WP_SITE}/category/divine-wisdom/`,
    image: `${WP_UPLOADS}/2026/05/1-1.png`, accent: '#9A5B13',
    summary: 'Vision Monday proclamation on building upon Godly Wisdom.',
    summaryFr: 'Vision Monday sur bâtir sa vie sur la sagesse divine.'
  },
  {
    id: 'cat-377', wpId: 377, slug: 'workers-teachings', name: 'WORKERS TEACHINGS', count: 1,
    group: 'Discipleship', url: `${WP_SITE}/category/workers-teachings/`, route: '/workers',
    image: LIVE_MEDIA.day1Image, accent: '#1D4E89',
    summary: 'Training and PDF guides equipping BRAAM Family ministry workers.',
    summaryFr: 'Formations et guides PDF pour équiper les ouvriers de l’église.'
  },
  {
    id: 'cat-314', wpId: 314, slug: 'poems', name: 'Poems', count: 1,
    group: 'Media & Stories', url: `${WP_SITE}/category/poems/`,
    image: `${WP_UPLOADS}/2019/11/images.jpeg-3-1.jpg`, accent: '#5B4B8A',
    summary: 'Original spoken-word and poetry published on braamfamily.co.za.',
    summaryFr: 'Poésie et textes créatifs publiés sur braamfamily.co.za.'
  }
];

export const CATEGORY_NAME_BY_ID: Record<number, string> = Object.fromEntries(
  PREACHING_CATEGORIES.map(c => [c.wpId, c.name])
);

export const TESTIMONIES: Testimony[] = [
  {
    id: 'test-alleta', wpId: 5092, slug: 'alleta-liebenberg-testimony',
    name: 'Alleta Liebenberg', date: 'May 22, 2025',
    title: 'The Miracle Of The Move Of BRAAM Family Church To Cresta Building',
    titleFr: 'Le miracle du déménagement de BRAAM Family à Cresta',
    text: 'Living in the area since 2005, Alleta prayed for years at the corner of Beyers and Weltevreden for the building to change — and rejoiced when the BRAAM Family Church sign went up.',
    textFr: 'Habitante du quartier depuis 2005, Alleta a prié pendant des années au carrefour Beyers et Weltevreden et s’est réjouie en voyant le panneau de l’église s’installer.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/alleta-liebenberg-testimony/`
  },
  {
    id: 'test-barak', wpId: 5077, slug: 'barak-belesi-testimony',
    name: 'Barak Belesi', date: 'March 13, 2025',
    title: 'Two Testimonies: A Vessel Through Dance & Back to School',
    titleFr: 'Deux témoignages : la danse et le retour aux études',
    text: 'Worshipping through dance to “Heavenly Therapy” led someone to give their life to Christ — and after bursary delays, God provided for Barak’s university registration fees.',
    textFr: 'L’adoration par la danse a conduit une personne vers Jésus, et après des retards de bourse, Dieu a pourvu aux frais d’inscription universitaire.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/barak-belesi-testimony/`
  },
  {
    id: 'test-kai', wpId: 5075, slug: 'kai-mutombo-testimony',
    name: 'Kai Mutombo', date: 'March 13, 2025',
    title: 'No Turning Back, God Restores What Was Lost',
    titleFr: 'Sans retour en arrière, Dieu restaure ce qui était perdu',
    text: 'After losing business deals, a property, and having his bank account blocked, an Instagram post led Kai to BRAAM Family — where God restored peace, jobs, business, and faith.',
    textFr: 'Après avoir perdu contrats, bien immobilier et accès bancaire, un post Instagram a mené Kai à BRAAM Family où Dieu a restauré paix, emploi et foi.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/kai-mutombo-testimony/`
  },
  {
    id: 'test-dan-joel', wpId: 4621, slug: 'dan-joel-lukumbi-testimony',
    name: 'Dan-Joel Lukumbi', date: 'November 30, 2023',
    title: 'Freedom From Pornography by God’s Grace',
    titleFr: 'Libéré de la pornographie par la grâce de Dieu',
    text: 'After a three-year struggle beginning in high school, confession at church camp, a prayer partner, Scripture, and repentance brought Dan-Joel over five years of freedom.',
    textFr: 'Après trois ans de lutte, la confession au camp, la prière, la Parole et la repentance ont apporté à Dan-Joel plus de cinq ans de liberté.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/dan-joel-lukumbi-testimony/`
  },
  {
    id: 'test-joseph', wpId: 3692, slug: 'joseph-pembamoto-testimony',
    name: 'Joseph Pembamoto', date: 'February 9, 2023',
    title: 'Debt-Free & Graduating at Wits University',
    titleFr: 'Libéré de sa dette et diplômé à Wits',
    text: 'Facing over R200,000 in final-year electrical engineering debt at Wits, Joseph raised R30,000 in a day to register — and after choosing peace and respect, his head of school cleared all remaining fees.',
    textFr: 'Face à plus de R200 000 de dette universitaire à Wits, Joseph a réuni R30 000 en un jour, puis tous ses frais ont été pris en charge.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/joseph-pembamoto-testimony/`
  },
  {
    id: 'test-emmanuel', wpId: 3476, slug: 'emmanuel-israel-pakabomba-testimony',
    name: 'Emmanuel-Israel Pakabomba', date: 'January 27, 2023',
    title: 'Transformed at “The New Shape” Camp & Baptism',
    titleFr: 'Transformé au camp « The New Shape » et par le baptême',
    text: 'Through “The New Shape” camp, Emmanuel-Israel grew in early-morning devotion, discipline, and started a new job a month after camp following his baptism.',
    textFr: 'Au camp « The New Shape », Emmanuel-Israel a grandi dans la discipline et la dévotion, et a commencé un nouvel emploi un mois après son baptême.',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/emmanuel-israel-pakabomba-testimony/`
  },
  {
    id: 'test-gloria', wpId: 3474, slug: 'gloria-kabala-testimony',
    name: 'Gloria Kabala', date: 'January 27, 2023',
    title: 'A Fresh Start, Patience & Courage in Christ',
    titleFr: 'Un nouveau départ, patience et courage en Christ',
    text: '“God has made me more patient to life than I have ever been. He has given me a chance to start all over, but with Him this time… He has now become my father and my most closest friend.”',
    textFr: '« Dieu m’a rendue plus patiente que jamais et m’a donné l’occasion de tout recommencer avec Lui. Il est devenu mon Père et mon ami le plus proche. »',
    image: LIVE_MEDIA.testimonyArtwork,
    url: `${WP_SITE}/gloria-kabala-testimony/`
  }
];

export const WEEKLY_EVENTS: WeeklyEvent[] = [
  {
    id: 'event-sunday', day: 'Sunday', dayFr: 'Dimanche', time: '10:00', end: '12:30',
    kind: 'Dominical Service', kindFr: 'Culte dominical', frequency: 'WEEKLY',
    title: 'Dominical Service', titleFr: 'Culte dominical',
    desc: 'Sunday worship, teaching of the Word, and fellowship with BRAAM Family. Visitors are welcome.',
    descFr: 'Culte du dimanche, louange, Parole et communion avec BRAAM Family. Les visiteurs sont les bienvenus.',
    place: '286 Weltevreden Rd, Blackheath, Cresta, Randburg',
    image: '/images/official-family-gathering.jpg'
  },
  {
    id: 'event-monday', day: 'Monday', dayFr: 'Lundi', time: '18:00', end: '20:30',
    kind: 'Weekly Gathering', kindFr: 'Rencontre hebdo', frequency: 'WEEKLY',
    title: 'Vision Monday', titleFr: 'Vision Monday',
    desc: 'Our Monday evening gathering for worship, prayer, mentoring, and the teaching of the Word.',
    descFr: 'Notre rencontre du lundi soir pour la louange, la prière, le mentorat et la Parole de Dieu.',
    place: '286 Weltevreden Rd, Blackheath, Cresta, Randburg',
    image: `${WP_UPLOADS}/2023/04/IMG_9809-scaled.jpg`
  }
];

export const SPECIAL_EVENTS: SpecialEvent[] = [
  {
    id: 'evt-carols-2026',
    title: 'Carols At Night',
    titleFr: 'Carols At Night — Soirée de chants de Noël',
    badge: 'Upcoming · 21 Dec 2026',
    badgeFr: 'À venir · 21 déc. 2026',
    dateLabel: 'Monday, 21 December 2026',
    timeLabel: '18:00',
    priceLabel: 'R250 / ticket',
    venue: '286 Weltevreden Rd, Blackheath, Randburg (across from Cresta Mall)',
    status: 'upcoming',
    sku: 'BF-CAROL-2026',
    summary: 'Four days before Christmas, take one evening to slow down and sing. Christmas Carol Night brings family and friends together to celebrate the birth of Jesus through the carols of the season. Event ticket — bring your order confirmation.',
    summaryFr: 'Quatre jours avant Noël, rejoignez BRAAM Family à Blackheath, Randburg pour une soirée de chants célébrant la naissance de Jésus. Billet électronique à R250.',
    image: LIVE_MEDIA.carols2026,
    route: '/carols-at-night-online-payment',
    officialUrl: `${WP_SITE}/carols-at-night-online-payment/`
  },
  {
    id: 'evt-camp-2026',
    title: 'Spring Camp 2026 – Anchored',
    titleFr: 'Camp de Printemps 2026 – Anchored',
    badge: '2026 Annual Camp',
    badgeFr: 'Camp annuel 2026',
    dateLabel: 'Tuesday, 1 Sep – Friday, 4 Sep 2026',
    timeLabel: '4 days · 3 nights',
    priceLabel: 'R1,700 (R400 deposit)',
    venue: 'BRAAM Family Annual Retreat (transport included)',
    status: 'past',
    summary: 'God-appointed moments of divine encounters, breakthroughs, and fun times (Philippians 4:4). Includes accommodation, all meals, transport, and t-shirt.',
    summaryFr: 'Des moments ordonnés de Dieu pour des rencontres divines, des percées et de la joie (Philippiens 4:4). Hébergement, repas, transport et t-shirt inclus.',
    image: LIVE_MEDIA.camp2026Poster,
    route: '/camp',
    officialUrl: `${WP_SITE}/camp/`
  }
];

export const LATEST_POSTS: BraamPost[] = [
  {
    id: 5650, date: '2026-05-19', slug: 'god-is-present-willing-and-able-walk-in-his-truth-part-1',
    title: 'God is Present, Willing, and Able: Walk in His Truth (Part 1)',
    speaker: 'Shepherdesses Yadah Lokota & Nolwazi Hlangabani',
    excerpt: 'The belief that God is present, willing, and able comes from the words that we receive from Him regarding our lives and situations.',
    image: `${WP_UPLOADS}/2026/05/2-2.png`, categories: [375, 372],
    categoryNames: ['God is Present, Willing and Able', 'HT Takeover'],
    link: `${WP_SITE}/god-is-present-willing-and-able-walk-in-his-truth-part-1/`, hasFullBody: true
  },
  {
    id: 5662, date: '2026-05-19', slug: 'vision-monday-the-year-of-divine-wisdom',
    title: 'Vision Monday: The Year of Divine Wisdom',
    speaker: 'Minister Meschack Mulenda',
    excerpt: 'The Year of Divine Wisdom is proclaimed! As we tread on the path of Godly Wisdom, we remain committed and established by the anointing of God over B.R.A.A.M. Family Ministries.',
    image: `${WP_UPLOADS}/2026/05/1-1.png`, categories: [376],
    categoryNames: ['Divine Wisdom'],
    link: `${WP_SITE}/vision-monday-the-year-of-divine-wisdom/`, hasFullBody: true
  },
  {
    id: 6152, date: '2026-05-11', slug: 'satans-biggest-lie-exposed-part-1',
    title: 'Satan’s Biggest Lie Exposed (Part 1)',
    speaker: 'Pastor Elie Hamuli',
    excerpt: 'As believers, we often struggle with feelings of condemnation and guilt — yet we are not defined by our past, but by the love and forgiveness of our Heavenly Father.',
    image: `${WP_UPLOADS}/2026/05/SL1-J-1.jpeg`, categories: [373],
    categoryNames: ['Rest and Acceleration'],
    link: `${WP_SITE}/satans-biggest-lie-exposed-part-1/`, hasFullBody: true
  },
  {
    id: 6134, date: '2026-05-11', slug: 'his-word-my-voice-faith-that-speaks',
    title: 'His Word, My Voice—Faith that speaks',
    speaker: 'Maman Believe Hamuli',
    excerpt: 'Christianity is built on faith in Christ. More than a hopeful feeling, faith is confident trust in God’s promises grounded in His Word and spoken over our reality.',
    image: `${WP_UPLOADS}/2026/05/fts-1-1.png`, categories: [293],
    categoryNames: ['The Faith Lifestyle'],
    link: `${WP_SITE}/his-word-my-voice-faith-that-speaks/`, hasFullBody: true
  },
  {
    id: 5673, date: '2026-01-06', slug: 'day-1-vision-mission',
    title: 'Day 1 – Vision & Mission',
    speaker: 'BRAAM Family',
    excerpt: 'Official Workers Teaching with downloadable PDF resource covering BRAAM Family’s vision, mission, and foundational mandate.',
    image: LIVE_MEDIA.day1Image, categories: [377],
    categoryNames: ['WORKERS TEACHINGS'],
    link: `${WP_SITE}/day-1-vision-mission/`, pdfUrl: LIVE_MEDIA.day1Pdf
  },
  {
    id: 5572, date: '2025-12-05', slug: 'lets-pray-a-season-of-spiritually-loud-prayers-part-1',
    title: 'Let’s Pray – A Season of Spiritually Loud Prayers (Part 1)',
    speaker: 'Pastor Joshua Kiluba',
    excerpt: 'James 5:16 emphasises that prayer is effective and powerful. Just as there is a season to pray quietly, there are seasons to arise and pray aloud.',
    image: `${WP_UPLOADS}/2025/12/Black-and-Gold-Simple-Worship-Night-YouTube-Thumbnail-1.jpg`, categories: [291],
    categoryNames: ['Look To God'],
    link: `${WP_SITE}/lets-pray-a-season-of-spiritually-loud-prayers-part-1/`, hasFullBody: true
  },
  {
    id: 5578, date: '2025-12-05', slug: 'be-out-and-about-a-fresh-perspective',
    title: 'Be Out And About – A Fresh Perspective!',
    speaker: 'Shepherd Dan Kasongo',
    excerpt: 'Revisiting a topic central to the Christian walk: “being out and about Jesus” — witnessing, serving those in need, and making ourselves available.',
    image: `${WP_UPLOADS}/2025/12/Yellow-and-Black-Bold-Pop-Up-Market-Schedule-Instagram-Post.jpg`, categories: [290],
    categoryNames: ['Christ, Me and Others'],
    link: `${WP_SITE}/be-out-and-about-a-fresh-perspective/`, hasFullBody: true
  },
  {
    id: 5574, date: '2025-12-04', slug: 'lets-pray-the-effective-prayer-part-2',
    title: 'Let’s Pray – The Effective Prayer (Part 2)',
    speaker: 'Pastor Elie Hamuli',
    excerpt: 'James 5:15–18 shows how Elijah, an ordinary man, prayed an effective and fervent prayer anchored in covenant and God’s will.',
    image: `${WP_UPLOADS}/2025/11/Gold_Modern_Worship_Night_YouTube_Thumbnail1.jpg`, categories: [373],
    categoryNames: ['Rest and Acceleration'],
    link: `${WP_SITE}/lets-pray-the-effective-prayer-part-2/`, hasFullBody: true
  },
  {
    id: 5581, date: '2025-12-04', slug: 'the-truth-shall-set-you-free',
    title: 'The Truth Shall Set You Free',
    speaker: 'Jonathan Kongolo',
    excerpt: 'In John 8:32 Jesus promises we will know the truth and the truth will set us free. Stepping out of hiding into Christ’s light brings liberation.',
    image: `${WP_UPLOADS}/2025/11/Gray_Illustration_Human_Rights_Day_Flyer_Portrait1.jpg`, categories: [372],
    categoryNames: ['HT Takeover'],
    link: `${WP_SITE}/the-truth-shall-set-you-free/`, hasFullBody: true
  }
];

export const HOMEPAGE_PRODUCTS: Product[] = [
  {
    id: 'prod-6282', wpId: 6282, slug: 'carols-at-night-online-payment',
    name: 'Carols At Night | Online Payment', category: 'Tickets', collection: 'Tickets',
    price: 250, sku: 'BF-CAROL-2026', tag: 'Mon 21 Dec 2026',
    image: LIVE_MEDIA.carols2026, inStock: true,
    desc: 'Event ticket for Christmas Carol Night on Monday, 21 December 2026 at 18:00 — 286 Weltevreden Rd, Blackheath, Randburg (across from Cresta Mall).',
    officialUrl: `${WP_SITE}/product/carols-at-night-online-payment/`
  },
  {
    id: 'prod-6252', wpId: 6252, slug: 'holy-spirit-john-1613-hoodie',
    name: 'Holy Spirit John 16:13 – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: `${WP_UPLOADS}/2026/05/Gemini_Generated_Image_wsbgnkwsbgnkwsbg.png`, inStock: true,
    desc: 'Official Holy Spirit Edition hoodie inspired by John 16:13.',
    officialUrl: `${WP_SITE}/product/holy-spirit-john-1613-hoodie/`
  },
  {
    id: 'prod-6247', wpId: 6247, slug: 'holy-spirit-act-18-hoodie',
    name: 'Holy Spirit Act 1:8 – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: `${WP_UPLOADS}/2026/05/Gemini_Generated_Image_1ho5oq1ho5oq1ho5.png`, inStock: true,
    desc: 'Official Holy Spirit Edition hoodie inspired by Acts 1:8.',
    officialUrl: `${WP_SITE}/product/holy-spirit-act-18-hoodie/`
  },
  {
    id: 'prod-6248', wpId: 6248, slug: 'holy-spirit-113-14-brown-hoodie',
    name: 'Holy Spirit 1:13-14 | Brown – Hoodie', category: 'Hoodies', collection: 'Holy Spirit Edition',
    price: 350, tag: 'Holy Spirit Edition',
    image: `${WP_UPLOADS}/2026/05/Gemini_Generated_Image_pzgdrmpzgdrmpzgd.png`, inStock: true,
    desc: 'Official Holy Spirit Edition brown hoodie.',
    officialUrl: `${WP_SITE}/product/holy-spirit-113-14-brown-hoodie/`
  },
  {
    id: 'prod-6208', wpId: 6208, slug: 'holy-spirit-act-18',
    name: 'Holy Spirit Act 1:8', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: `${WP_UPLOADS}/2026/05/38.png`, inStock: true,
    desc: 'Official Holy Spirit Edition T-shirt inspired by Acts 1:8.',
    officialUrl: `${WP_SITE}/product/holy-spirit-act-18/`
  },
  {
    id: 'prod-6204', wpId: 6204, slug: 'holy-spirit-john-1613',
    name: 'Holy Spirit John 16:13', category: 'T-shirts', collection: 'Holy Spirit Edition',
    price: 250, tag: 'Holy Spirit Edition',
    image: `${WP_UPLOADS}/2026/05/32.png`, inStock: true,
    desc: 'Official Holy Spirit Edition T-shirt inspired by John 16:13.',
    officialUrl: `${WP_SITE}/product/holy-spirit-john-1613/`
  },
  {
    id: 'prod-5951', wpId: 5951, slug: 'anchor-of-my-soul-hoodie',
    name: 'Anchor of My Soul Hoodie', category: 'Hoodies', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: `${WP_UPLOADS}/2026/04/Untitled-design-2026-04-14T114517.268.png`, inStock: true,
    desc: 'Black hoodie featuring “Jesus – The Anchor of My Soul (Hebrews 6:19a)”.',
    officialUrl: `${WP_SITE}/product/anchor-of-my-soul-hoodie/`
  },
  {
    id: 'prod-6019', wpId: 6019, slug: 'anchored-grace-polo-tee',
    name: 'Anchored Grace Polo Tee', category: 'T-shirts', collection: 'Anchored Camp 2026',
    price: 350, tag: 'Anchored 2026',
    image: `${WP_UPLOADS}/2026/04/13.png`, inStock: true,
    desc: 'Crisp white polo with green collar trim and anchor emblem inspired by Hebrews 6:19.',
    officialUrl: `${WP_SITE}/product/anchored-grace-polo-tee/`
  },
  {
    id: 'prod-5975', wpId: 5975, slug: 'anchored-soul-insulated-tumbler',
    name: 'Anchored Soul Insulated Tumbler', category: 'Accessories', collection: 'Anchored Camp 2026',
    price: 200, tag: 'Anchored 2026',
    image: `${WP_UPLOADS}/2026/04/Untitled-design-2026-04-14T132913.251.png`, inStock: true,
    desc: 'Double-wall insulated minimalist white tumbler featuring the Anchored emblem (Hebrews 6:19).',
    officialUrl: `${WP_SITE}/product/anchored-soul-insulated-tumbler/`
  },
  {
    id: 'prod-5960', wpId: 5960, slug: 'anchored-grace-floral-cap',
    name: 'Anchored Grace Floral Cap', category: 'Caps', collection: 'Anchored Camp 2026',
    price: 150, tag: 'Anchored 2026',
    image: `${WP_UPLOADS}/2026/04/4.png`, inStock: true,
    desc: 'White crown and muted olive brim cap with floral Anchored emblem.',
    officialUrl: `${WP_SITE}/product/anchored-grace-floral-cap/`
  },
  {
    id: 'prod-5889', wpId: 5889, slug: 'september-spring-camp-2026',
    name: 'September Spring Camp 2026', category: 'Tickets', collection: 'Tickets',
    price: 300, priceLabel: 'R300 – R1,700', tag: 'Camp Ticket',
    image: LIVE_MEDIA.camp2026Poster, inStock: true,
    options: 'Pay Deposit · Pay in Full · Pay in Installments',
    desc: 'Spring Camp 2026 registration voucher (1–4 September 2026).',
    officialUrl: `${WP_SITE}/product/september-spring-camp-2026/`
  },
  {
    id: 'prod-5164', wpId: 5164, slug: '2-hours-with-the-holy-spirit-hoodie',
    name: '2 Hours with the Holy Spirit – Hoodie', category: 'Hoodies', collection: '2HWTHS Edition',
    price: 320, tag: '2HWTHS Edition',
    image: `${WP_UPLOADS}/2025/08/8.png`, inStock: true,
    options: 'Black, White, Blue · S–XXL',
    desc: 'Official 2 Hours with the Holy Spirit hoodie.',
    officialUrl: `${WP_SITE}/product/2-hours-with-the-holy-spirit-hoodie/`
  },
  {
    id: 'prod-4561', wpId: 4561, slug: 'yashav',
    name: 'Yashav (Position)', category: 'T-shirts', collection: 'Quote Edition',
    price: 250, tag: 'Quote Edition',
    image: `${WP_UPLOADS}/2023/11/5.png`, inStock: true,
    desc: 'To “Yashav” — sit, rest, and abide in the secret place of God (Psalm 91:1-2).',
    officialUrl: `${WP_SITE}/product/yashav/`
  },
  {
    id: 'prod-5050', wpId: 5050, slug: 'divine-wisdom-calendar-2025',
    name: 'Divine Wisdom Calendar 2025', category: 'Stationery', collection: 'Stationery',
    price: 150, tag: 'Stationery',
    image: `${WP_UPLOADS}/2025/02/3.png`, inStock: true,
    desc: 'Official BRAAM Family 2025 Divine Wisdom calendar.',
    officialUrl: `${WP_SITE}/product/divine-wisdom-calendar-2025/`
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Facebook', handle: '@BraamFamily7', icon: 'facebook', tone: '#1877F2', href: 'https://www.facebook.com/BraamFamily7/', text: 'The official BRAAM Family Facebook page.', textFr: 'La page Facebook officielle de BRAAM Family.' },
  { name: 'WhatsApp', handle: '078 229 1246', icon: 'whatsapp', tone: '#1B9E4B', href: 'https://wa.link/veyygx', text: 'Message BRAAM Family directly on WhatsApp.', textFr: 'Contacter BRAAM Family sur WhatsApp.' },
  { name: 'Instagram', handle: '@braam_fam', icon: 'instagram', tone: '#D62976', href: 'https://www.instagram.com/braam_fam/', text: 'The official BRAAM Family Instagram account.', textFr: 'Le compte Instagram officiel de BRAAM Family.' },
  { name: 'YouTube', handle: 'BRAAM Family', icon: 'youtube', tone: '#DC2626', href: 'https://www.youtube.com/channel/UC6g4CI4Ib6JW_NuoAc5XMXA', text: 'The official BRAAM Family YouTube channel.', textFr: 'La chaîne YouTube officielle de BRAAM Family.' },
  { name: 'Spotify', handle: 'BRAAM Family', icon: 'spotify', tone: '#15803D', href: 'https://open.spotify.com/show/4o9YuutAp0sVEt1dogYevS?si=4a4c0bcd6ddb4928', text: 'Listen to BRAAM Family on Spotify.', textFr: 'Écouter BRAAM Family sur Spotify.' },
  { name: 'TikTok', handle: '@braamfamily', icon: 'tiktok', tone: '#111827', href: 'https://www.tiktok.com/@braamfamily', text: 'The official BRAAM Family TikTok account.', textFr: 'Le compte TikTok officiel de BRAAM Family.' },
  { name: 'Email', handle: 'info@braamfamily.co.za', icon: 'mail', tone: '#C84A0E', href: 'mailto:info@braamfamily.co.za', text: 'Email BRAAM Family for general enquiries.', textFr: 'Écrire à BRAAM Family pour toute demande.' },
  { name: 'Phone', handle: '078 229 1246', icon: 'phone', tone: '#1D4E89', href: 'tel:+27782291246', text: 'Call BRAAM Family on its published contact number.', textFr: 'Appeler BRAAM Family au numéro officiel.' }
];

export const FIVE_PS = [
  { num: '01', title: 'Purpose to live for', titleFr: 'Un but pour vivre', desc: 'Discovering their reason for living.', descFr: 'Découvrir votre raison de vivre.' },
  { num: '02', title: 'People to be with', titleFr: 'Des personnes avec qui marcher', desc: 'Building meaningful relationships.', descFr: 'Bâtir des relations authentiques.' },
  { num: '03', title: 'Principles to live by', titleFr: 'Des principes à suivre', desc: 'Living by God’s guiding principles.', descFr: 'Vivre selon les principes de Dieu.' },
  { num: '04', title: 'Profession to live out', titleFr: 'Une vocation à exercer', desc: 'Fulfilling their calling and passion.', descFr: 'Accomplir votre appel et votre passion.' },
  { num: '05', title: 'Power to live on', titleFr: 'Une puissance pour avancer', desc: 'Living a life empowered by the Holy Spirit.', descFr: 'Vivre fortifié par le Saint-Esprit.' }
] as const;

export const MEET_WALK_BECOME = [
  { num: '01', title: 'Meet', titleFr: 'Rencontrer', desc: 'Encountering divine destiny through meaningful connections.', descFr: 'Rencontrer votre destinée divine grâce à des liens authentiques.' },
  { num: '02', title: 'Walk', titleFr: 'Marcher', desc: 'Journeying together with wise and like-minded individuals.', descFr: 'Cheminer ensemble avec des personnes sages et inspirées.' },
  { num: '03', title: 'Become', titleFr: 'Devenir', desc: 'Growing in wisdom and maturity through shared experiences and God’s Word.', descFr: 'Grandir en sagesse et en maturité par la Parole de Dieu.' }
] as const;

export const OFFICIAL_DAY1_IMAGE = LIVE_MEDIA.day1Image;
export const OFFICIAL_DAY1_URL = `${WP_SITE}/day-1-vision-mission/`;
export const OFFICIAL_DAY1_PDF = LIVE_MEDIA.day1Pdf;

export function formatPostDate(iso: string): string {
  const d = new Date(iso.includes('T') ? iso : `${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
}

export function buildSearchIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    { id: 'pg-carols', title: 'Carols At Night | Online Payment (Mon 21 Dec 2026)', subtitle: '18:00 · R250 / ticket · 286 Weltevreden Rd, Blackheath', badge: 'Event', route: '/carols-at-night-online-payment', icon: 'ticket', keywords: 'carols christmas night ticket dec 2026 event bf-carol-2026 online payment' },
    { id: 'pg-schedule', title: 'Weekly Schedule & Service Times', subtitle: 'Sunday 10:00–12:30 · Monday 18:00–20:30 · Randburg', badge: 'Schedule', route: '/schedule', icon: 'calendar', keywords: 'service sunday monday dominical vision time hours cresta schedule' },
    { id: 'pg-camp', title: 'Camp – Anchored (Spring Camp 2026)', subtitle: '1–4 Sep 2026 · R1,700 · R400 deposit · Standard Bank EFT', badge: 'Camp', route: '/camp', icon: 'flame', keywords: 'camp anchored spring 2026 retreat registration deposit standard bank' },
    { id: 'pg-preachings', title: 'All Preachings & Archive (231 posts)', subtitle: '19 categories · 44 full-text · 92 PDFs · 2019–2026', badge: 'Preachings', route: '/preachings', icon: 'book-open', keywords: 'preachings sermons messages word bible archive pdf' },
    { id: 'pg-audio', title: 'Audio Exhortation (17 MP3s)', subtitle: 'Stream official EN & FR spoken audio messages', badge: 'Audio', route: '/audio', icon: 'headphones', keywords: 'audio exhortation mp3 listen podcast voice' },
    { id: 'pg-quotes', title: 'Quotes Gallery (29 collections · 342 slides)', subtitle: 'Official BRAAM Family visual quote slide carousels', badge: 'Quotes', route: '/quotes', icon: 'quote', keywords: 'quotes graphics takeaways inspiration slides' },
    { id: 'pg-workers', title: 'Workers Teachings', subtitle: 'Day 1 – Vision & Mission + downloadable PDF', badge: 'Teaching', route: '/workers', icon: 'award', keywords: 'workers team serve leadership teaching pdf day 1' },
    { id: 'pg-testimonies', title: 'Testimonies (7 full stories)', subtitle: 'Alleta, Barak, Kai, Dan-Joel, Joseph, Emmanuel-Israel, Gloria', badge: 'Stories', route: '/testimonies', icon: 'sparkles', keywords: 'testimonies stories miracle kai alleta barak dan-joel joseph gloria' },
    { id: 'pg-testimony-form', title: 'Share Your Testimony (Form)', subtitle: 'Submit your story to BRAAM Family', badge: 'Form', route: '/testimony-form', icon: 'sparkles', keywords: 'testimony form submit share story praise report' },
    { id: 'pg-shop', title: 'Official Shop (48 items)', subtitle: 'Tickets, Holy Spirit Edition, Anchored 2026, 2HWTHS, Quote Edition', badge: 'Shop', route: '/shop', icon: 'shopping-bag', keywords: 'shop store merch apparel hoodie tshirt cap tumbler calendar ticket' },
    { id: 'pg-vision', title: 'Vision & Mission · 2026 Theme', subtitle: 'The Year of Establishment · Five Ps · Meet. Walk. Become.', badge: 'About', route: '/vision', icon: 'compass', keywords: 'vision mission establishment 2026 theme five ps purpose meet walk become' },
    { id: 'pg-about', title: 'About BRAAM Family', subtitle: 'Founded 2009 by Pastor Elie Hamuli · Global church 2023', badge: 'About', route: '/about', icon: 'home', keywords: 'about story history 2009 2023 elie hamuli joshua kiluba johannesburg' },
    { id: 'pg-organigram', title: 'BRAAM Family Organigram (56-page PDF)', subtitle: 'Embedded official presentation & download', badge: 'About', route: '/organigram', icon: 'layers', keywords: 'organigram structure leadership pastors teams roles pdf' },
    { id: 'pg-donate', title: 'Donations & Giving', subtitle: 'Yoco online giving & FNB EFT (62886055873)', badge: 'Give', route: '/donate', icon: 'heart', keywords: 'donate give tithe offering partner yoco fnb bank eft' },
    { id: 'pg-join', title: 'Join the BRAAM Family', subtitle: '3-step member & visitor registration form', badge: 'Register', route: '/join', icon: 'users', keywords: 'join register visitor new member welcome sign up' },
    { id: 'pg-contact', title: 'Contact & Directions', subtitle: '286 Weltevreden Rd, Blackheath · 078 229 1246', badge: 'Contact', route: '/contact', icon: 'map-pin', keywords: 'contact address map directions phone email randburg cresta' },
    { id: 'pg-connect', title: 'Social Media & Platforms', subtitle: 'Facebook, Instagram, YouTube, Spotify, WhatsApp, TikTok', badge: 'Connect', route: '/connect', icon: 'globe', keywords: 'social facebook instagram youtube spotify whatsapp tiktok live' },
    { id: 'pg-terms', title: 'Terms and Conditions', subtitle: 'Official 10-section store & website terms', badge: 'Legal', route: '/terms', icon: 'file-text', keywords: 'terms conditions shipping legal invoice zar' }
  ];

  const categories: SearchItem[] = PREACHING_CATEGORIES.map(c => ({
    id: `sr-${c.id}`,
    title: c.name,
    subtitle: `${c.count} ${c.count === 1 ? 'post' : 'posts'} · ${c.group}`,
    badge: 'Series',
    route: c.route ?? '/preachings',
    queryParams: c.route ? undefined : { category: c.slug },
    icon: 'book-open',
    keywords: `${c.name} ${c.group} ${c.summary} sermon preaching`.toLowerCase()
  }));

  const stories: SearchItem[] = TESTIMONIES.map(t => ({
    id: `sr-${t.id}`,
    title: t.title,
    subtitle: `${t.name} · ${t.date}`,
    badge: 'Testimony',
    route: `/post/${t.slug}`,
    icon: 'sparkles',
    keywords: `${t.name} ${t.title} ${t.text} testimony story`.toLowerCase()
  }));

  const latest: SearchItem[] = LATEST_POSTS.map(p => ({
    id: `sr-post-${p.id}`,
    title: p.title,
    subtitle: `${p.speaker} · ${formatPostDate(p.date)}`,
    badge: 'Post',
    route: `/post/${p.slug}`,
    icon: 'file-text',
    keywords: `${p.title} ${p.speaker} ${p.categoryNames.join(' ')} ${p.excerpt}`.toLowerCase()
  }));

  const shopItems: SearchItem[] = HOMEPAGE_PRODUCTS.map(p => ({
    id: `sr-${p.id}`,
    title: p.name,
    subtitle: `${p.collection} · ${p.priceLabel ?? 'R' + p.price}`,
    badge: 'Shop',
    route: '/shop',
    icon: 'shopping-bag',
    keywords: `${p.name} ${p.category} ${p.collection} r${p.price} shop`.toLowerCase()
  }));

  return [...pages, ...latest, ...categories, ...stories, ...shopItems];
}
