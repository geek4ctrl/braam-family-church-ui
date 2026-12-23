import { SearchItem, formatPostDate } from './braam-data';
import { ALL_POSTS } from './data/posts-data';
import { ALL_PRODUCTS, SHOP_FILTERS, ShopFilter } from './data/products-data';
import { AUDIO_EXHORTATIONS, OFFICIAL_VIDEOS, PDF_LIBRARY, PDF_BY_POST_ID } from './data/media-library';
import { POST_GALLERY_PATHS, getPostGallery, POST_YOUTUBE_VIDEOS } from './data/post-galleries';

export {
  ALL_POSTS,
  ALL_PRODUCTS,
  SHOP_FILTERS,
  AUDIO_EXHORTATIONS,
  OFFICIAL_VIDEOS,
  PDF_LIBRARY,
  PDF_BY_POST_ID,
  POST_GALLERY_PATHS,
  getPostGallery,
  POST_YOUTUBE_VIDEOS
};
export type { ShopFilter };

export function buildArchiveSearchItems(): SearchItem[] {
  const posts: SearchItem[] = ALL_POSTS.map(p => ({
    id: `sr-post-${p.id}`,
    title: p.title,
    subtitle: `${p.speaker} · ${formatPostDate(p.date)}${p.pdfUrl ? ' · PDF' : ''}`,
    badge: p.categories.includes(352) ? 'Testimony' : p.categories.includes(154) ? 'Quotes' : 'Post',
    route: `/post/${p.slug}`,
    icon: p.categories.includes(352) ? 'sparkles' : p.categories.includes(154) ? 'quote' : 'file-text',
    keywords: `${p.title} ${p.speaker} ${p.categoryNames.join(' ')} ${p.excerpt} ${p.date.slice(0, 4)}`.toLowerCase()
  }));

  const products: SearchItem[] = ALL_PRODUCTS.map(p => ({
    id: `sr-${p.id}`,
    title: p.name,
    subtitle: `${p.collection} · ${p.priceLabel ?? 'R' + p.price}`,
    badge: 'Shop',
    route: '/shop',
    icon: p.category === 'Tickets' ? 'ticket' : 'shopping-bag',
    keywords: `${p.name} ${p.category} ${p.collection} ${p.sku ?? ''} r${p.price} ${p.desc}`.toLowerCase()
  }));

  const audio: SearchItem[] = AUDIO_EXHORTATIONS.map(a => ({
    id: `sr-audio-${a.id}`,
    title: a.title,
    subtitle: `Audio Exhortation (${a.lang}) · ${a.date}`,
    badge: 'Audio',
    route: '/audio',
    icon: 'headphones',
    keywords: `${a.title} audio exhortation mp3 ${a.lang} ${a.date}`.toLowerCase()
  }));

  return [...posts, ...products, ...audio];
}
