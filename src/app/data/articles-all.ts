import type { ArticleBlock } from '../braam-data';
import { FULL_ARTICLES as BASE_ARTICLES } from './articles-data';
import { CLASSIC_ARTICLES_A } from './articles-classic-a';
import { CLASSIC_ARTICLES_B } from './articles-classic-b';
import { CLASSIC_ARTICLES_C } from './articles-classic-c';
import { CLASSIC_ARTICLES_D } from './articles-classic-d';
import { CLASSIC_ARTICLES_E } from './articles-classic-e';
import { ARTICLES_2025_A } from './articles-2025-a';
import { ARTICLES_2025_B } from './articles-2025-b';
import { ARTICLES_2025_C } from './articles-2025-c';

/**
 * Combined 44 embedded verbatim full-text articles:
 * - 8 latest 2025–2026 teachings + all 7 testimonies (articles-data.ts)
 * - 13 remaining 2025 teachings (articles-2025-a..c.ts) — 100% of 2025–2026 text covered
 * - 16 classic 2019–2020 & bare 2023–2024 teachings (articles-classic-a..e.ts)
 */
export const ALL_FULL_ARTICLES: Record<number, ArticleBlock[]> = {
  ...BASE_ARTICLES,
  ...ARTICLES_2025_A,
  ...ARTICLES_2025_B,
  ...ARTICLES_2025_C,
  ...CLASSIC_ARTICLES_A,
  ...CLASSIC_ARTICLES_B,
  ...CLASSIC_ARTICLES_C,
  ...CLASSIC_ARTICLES_D,
  ...CLASSIC_ARTICLES_E
};
