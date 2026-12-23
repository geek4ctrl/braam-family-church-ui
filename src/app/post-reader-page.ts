import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl, Title } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ArticleBlock,
  BraamPost,
  LIVE_MEDIA,
  PREACHING_CATEGORIES,
  WP_SITE,
  WP_UPLOADS,
  formatPostDate
} from './braam-data';
import { ALL_POSTS, POST_YOUTUBE_VIDEOS, getPostGallery } from './braam-archive';
import { ALL_FULL_ARTICLES } from './data/articles-all';
import { SiteStateService } from './site-state.service';
import { IconComponent } from './icon.component';

const ALLOWED_IMG_PREFIXES = [
  'https://www.braamfamily.co.za/wp-content/uploads/',
  'https://braamfamily.co.za/wp-content/uploads/'
];

@Component({
  selector: 'app-post-reader-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <main class="reader-shell">
      @if (post(); as p) {
        <article class="reader-article">
          <header class="reader-head">
            <div class="container reader-narrow">
              <div class="reader-breadcrumbs">
                <a [routerLink]="backRoute()" class="reader-back-link">
                  <app-icon name="arrow-left" [size]="15" />
                  <span>{{ backLabel() }}</span>
                </a>
                <div class="reader-cats">
                  @for (catId of p.categories; track catId) {
                    @if (categoryMeta(catId); as cat) {
                      <a class="cat-chip-sm"
                         [routerLink]="cat.route ?? '/preachings'"
                         [queryParams]="cat.route ? null : { category: cat.slug }">
                        {{ cat.name }}
                      </a>
                    }
                  }
                </div>
              </div>

              <h1 class="reader-title">{{ p.title }}</h1>

              <div class="reader-meta-row">
                <div class="reader-byline">
                  <span class="byline-item">
                    <app-icon name="users" [size]="15" />
                    <span>{{ p.speaker }}</span>
                  </span>
                  <span class="dot-sep" aria-hidden="true">·</span>
                  <span class="byline-item">
                    <app-icon name="calendar" [size]="15" />
                    <time [attr.datetime]="p.date">{{ formatDate(p.date) }}</time>
                  </span>
                  @if (resolvedPdfUrl()) {
                    <span class="dot-sep" aria-hidden="true">·</span>
                    <span class="byline-badge">PDF</span>
                  }
                  @if (galleryImages().length > 0) {
                    <span class="dot-sep" aria-hidden="true">·</span>
                    <span class="byline-badge">{{ galleryImages().length + 1 }} {{ state.isFrench() ? 'visuels' : 'slides' }}</span>
                  }
                  @if (youtubeVideos().length > 0) {
                    <span class="dot-sep" aria-hidden="true">·</span>
                    <span class="byline-badge">{{ youtubeVideos().length }} {{ youtubeVideos().length === 1 ? 'video' : 'videos' }}</span>
                  }
                </div>

                <div class="reader-actions">
                  <button type="button" class="icon-pill-btn" (click)="toggleSave(p, $event)">
                    <app-icon name="heart" [size]="15" [filled]="state.isSaved('post-' + p.id)" [class.heart-active]="state.isSaved('post-' + p.id)" />
                    <span>{{ state.isSaved('post-' + p.id) ? (state.isFrench() ? 'Enregistré' : 'Saved') : (state.isFrench() ? 'Enregistrer' : 'Save') }}</span>
                  </button>
                  <button type="button" class="icon-pill-btn" (click)="copyShareLink()">
                    <app-icon name="share" [size]="15" />
                    <span>{{ state.isFrench() ? 'Partager' : 'Share' }}</span>
                  </button>
                  <a class="icon-pill-btn" [href]="p.link" target="_blank" rel="noopener noreferrer">
                    <span>{{ state.isFrench() ? 'Original' : 'Source' }}</span>
                    <app-icon name="arrow-up-right" [size]="14" />
                  </a>
                </div>
              </div>
            </div>
          </header>

          <div class="container reader-narrow">
            <figure class="reader-cover">
              @if (allLightboxImages().length > 1) {
                <button type="button" class="reader-cover-btn" (click)="openLightbox(0)" [attr.aria-label]="'Open full slide viewer (' + allLightboxImages().length + ' images)'">
                  <img [src]="p.image" [alt]="p.title" (error)="onImgError($event)">
                </button>
              } @else {
                <img [src]="p.image" [alt]="p.title" (error)="onImgError($event)">
              }
            </figure>

            @if (resolvedPdfUrl(); as pdf) {
              <section class="reader-pdf-card" aria-label="Downloadable PDF">
                <div class="reader-pdf-info">
                  <span class="reader-pdf-icon"><app-icon name="file-text" [size]="20" /></span>
                  <div>
                    <strong>{{ state.isFrench() ? 'Notes d’enseignement officielles (PDF)' : 'Official Teaching Notes (PDF)' }}</strong>
                    <small>{{ state.isFrench() ? 'Téléchargez le document publié sur braamfamily.co.za' : 'Download or preview the document published on braamfamily.co.za' }}</small>
                  </div>
                </div>
                <div class="reader-pdf-btns">
                  <button type="button" class="btn btn-outline btn-sm" (click)="pdfExpanded.set(!pdfExpanded())">
                    {{ pdfExpanded() ? (state.isFrench() ? 'Masquer l’aperçu' : 'Hide preview') : (state.isFrench() ? 'Aperçu' : 'Preview PDF') }}
                  </button>
                  <a class="btn btn-primary btn-sm" [href]="pdf" target="_blank" rel="noopener noreferrer">
                    <app-icon name="download" [size]="14" />
                    <span>{{ state.isFrench() ? 'Ouvrir le PDF' : 'Open PDF' }}</span>
                  </a>
                </div>
                @if (pdfExpanded() && safePdfUrl(); as safeUrl) {
                  <div class="reader-pdf-frame-wrap">
                    <iframe class="pdf-embed-frame" [src]="safeUrl" [title]="p.title + ' PDF'"></iframe>
                  </div>
                }
              </section>
            }

            @if (p.id === 5673) {
              <section class="reader-pdf-card" aria-label="Embedded teaching video on official site">
                <div class="reader-pdf-info">
                  <span class="reader-pdf-icon"><app-icon name="play" [size]="20" /></span>
                  <div>
                    <strong>Day 1 – Vision &amp; Mission (Video)</strong>
                    <small>{{ state.isFrench()
                      ? 'La page officielle intègre également la vidéo Google Drive (« Day 1 - Vision & Mission compressed.mp4 »).'
                      : 'The official WordPress post also embeds the Google Drive video (“Day 1 - Vision & Mission compressed.mp4”).' }}</small>
                  </div>
                </div>
                <a class="btn btn-outline btn-sm" [href]="p.link" target="_blank" rel="noopener noreferrer">
                  <span>{{ state.isFrench() ? 'Regarder sur le site officiel' : 'Watch on official post' }}</span>
                  <app-icon name="arrow-up-right" [size]="14" />
                </a>
              </section>
            }

            @if (isQuotePost() && galleryImages().length > 0) {
              <section class="reader-gallery-section" aria-label="Quote slide gallery">
                <div class="reader-gallery-head">
                  <div>
                    <h2>{{ state.isFrench() ? 'Toutes les citations' : 'All Quote Slides' }}</h2>
                    <p>{{ galleryImages().length + 1 }} {{ state.isFrench() ? 'visuels officiels — cliquez sur une image pour l’agrandir.' : 'official slides (including cover above) — click any slide to inspect full size.' }}</p>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" (click)="openLightbox(0)">
                    {{ state.isFrench() ? 'Ouvrir le diaporama' : 'Open slideshow' }}
                  </button>
                </div>
                <div class="reader-gallery-grid reader-gallery-quotes">
                  @for (img of galleryImages(); track img; let idx = $index) {
                    <button type="button" class="reader-gallery-tile" (click)="openLightbox(idx + 1)"
                            [attr.aria-label]="p.title + ' — slide ' + (idx + 2)">
                      <img [src]="img" [alt]="p.title + ' slide ' + (idx + 2)" loading="lazy" (error)="onInlineImgError($event)">
                      <span class="slide-index-badge">{{ idx + 2 }}</span>
                    </button>
                  }
                </div>
              </section>
            }

            <div class="reader-body">
              @if (blocks().length) {
                @for (b of blocks(); track $index) {
                  @switch (b.type) {
                    @case ('h2') { <h2>{{ b.text }}</h2> }
                    @case ('h3') { <h3>{{ b.text }}</h3> }
                    @case ('p') { <p>{{ b.text }}</p> }
                    @case ('quote') { <blockquote class="reader-quote">{{ b.text }}</blockquote> }
                    @case ('ul') {
                      <ul>
                        @for (item of b.items ?? []; track $index) { <li>{{ item }}</li> }
                      </ul>
                    }
                    @case ('ol') {
                      <ol>
                        @for (item of b.items ?? []; track $index) { <li>{{ item }}</li> }
                      </ol>
                    }
                    @case ('img') {
                      @if (b.src) {
                        <figure class="reader-inline-img">
                          <img [src]="b.src" [alt]="b.alt || p.title" loading="lazy" (error)="onInlineImgError($event)">
                        </figure>
                      }
                    }
                  }
                }
              } @else if (p.id === 2964) {
                <div class="reader-status-card">
                  <div>
                    <strong>{{ state.isFrench() ? 'Publication visuelle uniquement' : 'Featured graphic post' }}</strong>
                    <p>{{ state.isFrench()
                      ? 'Cette publication sur braamfamily.co.za contient uniquement l’image mise en avant ci-dessus (aucun texte supplémentaire n’y est publié).'
                      : 'On braamfamily.co.za, this post contains only the featured graphic above with no additional body text.' }}</p>
                  </div>
                  <a class="btn btn-outline btn-sm" [href]="p.link" target="_blank" rel="noopener noreferrer">
                    <span>{{ state.isFrench() ? 'Vérifier sur le site' : 'View on official site' }}</span>
                    <app-icon name="arrow-up-right" [size]="14" />
                  </a>
                </div>
              } @else if (isQuotePost()) {
                @if (galleryImages().length === 0) {
                  <p class="reader-lead">{{ p.excerpt }}</p>
                }
              } @else if (loadingRemote()) {
                <p class="reader-lead">{{ p.excerpt }}</p>
                <div class="reader-status-card">
                  <span>{{ state.isFrench() ? 'Chargement du texte complet depuis braamfamily.co.za…' : 'Loading full article text from braamfamily.co.za…' }}</span>
                </div>
              } @else {
                <p class="reader-lead">{{ p.excerpt }}</p>
                @if (!resolvedPdfUrl()) {
                  <div class="reader-status-card">
                    <div>
                      <strong>{{ state.isFrench() ? 'Lire le texte complet' : 'Read the full published post' }}</strong>
                      <p>
                        {{ state.isFrench()
                          ? '44 articles sont intégrés intégralement hors-ligne (100 % des textes 2025–2026, les 7 témoignages et tous les messages 2019–2020), avec 89 PDF liés et toutes les diapositives ci-dessous. Ouvrez la page originale pour lire chaque paragraphe si la synchronisation directe est bloquée.'
                          : '44 posts are embedded in full text (100% of 2025–2026 text teachings, all 7 testimonies, all 2019–2020 posts, and 2 bare 2023–2024 posts), plus 89 linked PDFs and every verified slide graphic below. Open the original post on braamfamily.co.za to read the complete body text if live browser loading is blocked.' }}
                      </p>
                    </div>
                    <a class="btn btn-primary" [href]="p.link" target="_blank" rel="noopener noreferrer">
                      <span>{{ state.isFrench() ? 'Ouvrir sur braamfamily.co.za' : 'Read on braamfamily.co.za' }}</span>
                      <app-icon name="arrow-up-right" [size]="15" />
                    </a>
                  </div>
                }
              }
            </div>

            @if (!isQuotePost() && galleryImages().length > 0) {
              <section class="reader-gallery-section" aria-label="Attached teaching graphics">
                <div class="reader-gallery-head">
                  <div>
                    <h2>{{ state.isFrench() ? 'Visuels et citations de l’enseignement' : 'Teaching Graphics & Slides' }}</h2>
                    <p>{{ galleryImages().length }} {{ state.isFrench()
                      ? (galleryImages().length === 1 ? 'image officielle associée' : 'images officielles associées')
                      : (galleryImages().length === 1 ? 'official attached graphic' : 'official attached graphics') }} — {{ state.isFrench() ? 'cliquez pour agrandir.' : 'click any image to expand.' }}</p>
                  </div>
                </div>
                <div class="reader-gallery-grid">
                  @for (img of galleryImages(); track img; let idx = $index) {
                    <button type="button" class="reader-gallery-tile" (click)="openLightbox(idx + 1)"
                            [attr.aria-label]="p.title + ' — graphic ' + (idx + 1)">
                      <img [src]="img" [alt]="p.title + ' graphic ' + (idx + 1)" loading="lazy" (error)="onInlineImgError($event)">
                    </button>
                  }
                </div>
              </section>
            }

            @if (youtubeVideos().length > 0) {
              <section class="reader-gallery-section" aria-label="Official YouTube videos">
                <div class="reader-gallery-head">
                  <div>
                    <h2>{{ state.isFrench() ? 'Vidéos YouTube associées' : 'Embedded Worship & Teaching Videos' }}</h2>
                    <p>{{ state.isFrench()
                      ? 'Extraites directement de la publication officielle sur braamfamily.co.za.'
                      : 'Extracted directly from the original post on braamfamily.co.za.' }}</p>
                  </div>
                </div>
                <div class="reader-video-grid">
                  @for (vid of youtubeVideos(); track vid; let vi = $index) {
                    <a class="reader-video-card" [href]="'https://www.youtube.com/watch?v=' + vid" target="_blank" rel="noopener noreferrer">
                      <div class="reader-video-thumb">
                        <img [src]="'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg'" [alt]="p.title + ' video ' + (vi + 1)" loading="lazy">
                        <span class="video-play-badge"><app-icon name="play" [size]="20" /></span>
                      </div>
                      <div class="reader-video-meta">
                        <strong>{{ p.title }} — {{ state.isFrench() ? 'Vidéo' : 'Video' }} {{ vi + 1 }}</strong>
                        <span>YouTube <app-icon name="arrow-up-right" [size]="12" /></span>
                      </div>
                    </a>
                  }
                </div>
              </section>
            }

            <nav class="reader-pager" aria-label="Adjacent posts">
              @if (prevPost(); as prev) {
                <a class="pager-card" [routerLink]="['/post', prev.slug]">
                  <small><app-icon name="arrow-left" [size]="13" /> {{ state.isFrench() ? 'Plus récent' : 'Newer post' }}</small>
                  <strong>{{ prev.title }}</strong>
                </a>
              } @else { <div></div> }
              @if (nextPost(); as next) {
                <a class="pager-card pager-card-right" [routerLink]="['/post', next.slug]">
                  <small>{{ state.isFrench() ? 'Plus ancien' : 'Older post' }} <app-icon name="arrow-right" [size]="13" /></small>
                  <strong>{{ next.title }}</strong>
                </a>
              }
            </nav>
          </div>

          @if (relatedPosts().length) {
            <section class="section section-tinted">
              <div class="container">
                <div class="section-head">
                  <div>
                    <span class="kicker-tag">{{ state.isFrench() ? 'POURSUIVRE LA LECTURE' : 'CONTINUE READING' }}</span>
                    <h2>{{ state.isFrench() ? 'Publications similaires' : 'Related from the archive' }}</h2>
                  </div>
                  <a routerLink="/preachings" class="text-cta">
                    <span>{{ state.isFrench() ? 'Voir les 231 articles' : 'Browse all 231 posts' }}</span>
                    <app-icon name="arrow-right" [size]="15" />
                  </a>
                </div>
                <div class="archive-grid">
                  @for (rel of relatedPosts(); track rel.id) {
                    <a class="post-card" [routerLink]="['/post', rel.slug]">
                      <div class="post-card-media">
                        <img [src]="rel.image" [alt]="rel.title" loading="lazy" (error)="onImgError($event)">
                        @if (rel.pdfUrl) { <span class="media-badge-pill">PDF</span> }
                      </div>
                      <div class="post-card-body">
                        <div class="post-meta-line">
                          <span>{{ rel.categoryNames[0] || 'Teaching' }}</span>
                          <span>·</span>
                          <span>{{ formatDate(rel.date) }}</span>
                        </div>
                        <h3>{{ rel.title }}</h3>
                        <p class="post-speaker">{{ rel.speaker }}</p>
                      </div>
                    </a>
                  }
                </div>
              </div>
            </section>
          }

          @if (lightboxIndex() !== null) {
            <div class="lightbox-backdrop" role="dialog" aria-modal="true" aria-label="Slide viewer" (click)="closeLightbox()">
              <div class="lightbox-topbar" (click)="$event.stopPropagation()">
                <span class="lightbox-counter">{{ (lightboxIndex() ?? 0) + 1 }} / {{ allLightboxImages().length }}</span>
                <div class="lightbox-top-actions">
                  <a class="lightbox-btn" [href]="allLightboxImages()[lightboxIndex() ?? 0]" target="_blank" rel="noopener noreferrer" aria-label="Open original image">
                    <app-icon name="arrow-up-right" [size]="18" />
                  </a>
                  <button type="button" class="lightbox-btn" (click)="closeLightbox()" aria-label="Close viewer">
                    <app-icon name="x" [size]="20" />
                  </button>
                </div>
              </div>
              <div class="lightbox-stage" (click)="$event.stopPropagation()">
                @if (allLightboxImages().length > 1) {
                  <button type="button" class="lightbox-nav lightbox-prev" (click)="stepLightbox(-1)" aria-label="Previous slide">
                    <app-icon name="chevron-left" [size]="24" />
                  </button>
                }
                <img [src]="allLightboxImages()[lightboxIndex() ?? 0]" [alt]="p.title + ' slide ' + ((lightboxIndex() ?? 0) + 1)">
                @if (allLightboxImages().length > 1) {
                  <button type="button" class="lightbox-nav lightbox-next" (click)="stepLightbox(1)" aria-label="Next slide">
                    <app-icon name="chevron-right" [size]="24" />
                  </button>
                }
              </div>
            </div>
          }
        </article>
      } @else {
        <section class="container reader-narrow reader-missing">
          <span class="kicker-tag">404</span>
          <h1>{{ state.isFrench() ? 'Publication introuvable' : 'Post not found' }}</h1>
          <p>{{ state.isFrench() ? 'Cet article n’existe pas dans les archives indexées.' : 'That slug does not match any of the 231 indexed archive posts.' }}</p>
          <a routerLink="/preachings" class="btn btn-primary">
            <app-icon name="arrow-left" [size]="15" />
            <span>{{ state.isFrench() ? 'Retour aux prédications' : 'Back to Preachings Archive' }}</span>
          </a>
        </section>
      }
    </main>
  `
})
export class PostReaderPage {
  readonly state = inject(SiteStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly titleSvc = inject(Title);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  readonly slug = signal('');
  readonly remoteBlocks = signal<ArticleBlock[]>([]);
  readonly remotePdf = signal<string | null>(null);
  readonly loadingRemote = signal(false);
  readonly pdfExpanded = signal(false);
  readonly lightboxIndex = signal<number | null>(null);

  private abortCtrl: AbortController | null = null;

  readonly postIndex = computed(() => ALL_POSTS.findIndex(p => p.slug === this.slug()));
  readonly post = computed<BraamPost | null>(() => {
    const idx = this.postIndex();
    return idx >= 0 ? ALL_POSTS[idx] : null;
  });

  readonly isQuotePost = computed(() => !!this.post()?.categories.includes(154));

  readonly prevPost = computed<BraamPost | null>(() => {
    const idx = this.postIndex();
    return idx > 0 ? ALL_POSTS[idx - 1] : null;
  });

  readonly nextPost = computed<BraamPost | null>(() => {
    const idx = this.postIndex();
    return idx >= 0 && idx < ALL_POSTS.length - 1 ? ALL_POSTS[idx + 1] : null;
  });

  readonly blocks = computed<ArticleBlock[]>(() => {
    const p = this.post();
    if (!p) return [];
    return ALL_FULL_ARTICLES[p.id] ?? this.remoteBlocks();
  });

  readonly galleryImages = computed<string[]>(() => {
    const p = this.post();
    if (!p) return [];
    const inlineSrcs = new Set(
      this.blocks()
        .filter(b => b.type === 'img' && b.src)
        .map(b => b.src!)
    );
    inlineSrcs.add(p.image);
    return getPostGallery(p.id).filter(url => !inlineSrcs.has(url));
  });

  readonly allLightboxImages = computed<string[]>(() => {
    const p = this.post();
    if (!p) return [];
    return [p.image, ...this.galleryImages()];
  });

  readonly youtubeVideos = computed<readonly string[]>(() => {
    const p = this.post();
    return p ? (POST_YOUTUBE_VIDEOS[p.id] ?? []) : [];
  });

  readonly resolvedPdfUrl = computed<string | null>(() => {
    const p = this.post();
    return p?.pdfUrl ?? this.remotePdf();
  });

  readonly safePdfUrl = computed<SafeResourceUrl | null>(() => {
    const url = this.resolvedPdfUrl();
    if (!url) return null;
    if (!url.startsWith(`${WP_UPLOADS}/`) || !url.toLowerCase().endsWith('.pdf')) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  readonly backRoute = computed(() => {
    const p = this.post();
    if (!p) return '/preachings';
    if (p.categories.includes(352)) return '/testimonies';
    if (p.categories.includes(154)) return '/quotes';
    if (p.categories.includes(377)) return '/workers';
    return '/preachings';
  });

  readonly backLabel = computed(() => {
    const fr = this.state.isFrench();
    const p = this.post();
    if (p?.categories.includes(352)) return fr ? 'Tous les témoignages' : 'All Testimonies';
    if (p?.categories.includes(154)) return fr ? 'Galerie de citations' : 'Quotes Gallery';
    if (p?.categories.includes(377)) return fr ? 'Enseignements des équipes' : 'Workers Teachings';
    return fr ? 'Toutes les prédications' : 'All Preachings';
  });

  readonly relatedPosts = computed<BraamPost[]>(() => {
    const p = this.post();
    if (!p) return [];
    const primaryCat = p.categories[0];
    return ALL_POSTS.filter(other => other.id !== p.id && other.categories.includes(primaryCat)).slice(0, 3);
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const s = params.get('slug') ?? '';
      this.slug.set(s);
      this.remoteBlocks.set([]);
      this.remotePdf.set(null);
      this.pdfExpanded.set(false);
      this.lightboxIndex.set(null);
      this.abortCtrl?.abort();

      const found = ALL_POSTS.find(item => item.slug === s);
      if (found) {
        this.titleSvc.setTitle(`${found.title} | BRAAM Family`);
        if (!ALL_FULL_ARTICLES[found.id] && !found.categories.includes(154) && found.id !== 2964) {
          void this.hydrateFromWordPress(found.id);
        }
      } else {
        this.titleSvc.setTitle('Post Not Found | BRAAM Family');
      }
    });

    this.destroyRef.onDestroy(() => this.abortCtrl?.abort());
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (this.lightboxIndex() === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    else if (event.key === 'ArrowRight') this.stepLightbox(1);
    else if (event.key === 'ArrowLeft') this.stepLightbox(-1);
  }

  openLightbox(index: number) {
    if (this.allLightboxImages().length === 0) return;
    this.lightboxIndex.set(index);
  }

  closeLightbox() {
    this.lightboxIndex.set(null);
  }

  stepLightbox(delta: number) {
    const total = this.allLightboxImages().length;
    const cur = this.lightboxIndex();
    if (cur === null || total === 0) return;
    this.lightboxIndex.set((cur + delta + total) % total);
  }

  formatDate = formatPostDate;

  categoryMeta(id: number) {
    return PREACHING_CATEGORIES.find(c => c.wpId === id) ?? null;
  }

  toggleSave(p: BraamPost, event: Event) {
    this.state.toggleSaved({
      id: `post-${p.id}`,
      title: p.title,
      subtitle: `${p.speaker} · ${formatPostDate(p.date)}`,
      image: p.image,
      route: `/post/${p.slug}`
    }, event);
  }

  copyShareLink() {
    const p = this.post();
    const href = typeof window !== 'undefined' ? window.location.href : p?.link ?? WP_SITE;
    this.state.copyText(href, this.state.isFrench() ? 'Lien copié' : 'Link copied');
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    if (img && !img.dataset['fallback']) {
      img.dataset['fallback'] = '1';
      img.src = LIVE_MEDIA.gatheringHeroLocal;
    }
  }

  onInlineImgError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    const tile = img?.closest('.reader-gallery-tile, .reader-inline-img') as HTMLElement | null;
    if (tile) tile.style.display = 'none';
    else if (img) img.style.display = 'none';
  }

  private async hydrateFromWordPress(postId: number) {
    if (typeof fetch === 'undefined' || typeof DOMParser === 'undefined') return;
    const ctrl = new AbortController();
    this.abortCtrl = ctrl;
    this.loadingRemote.set(true);
    try {
      const res = await fetch(`${WP_SITE}/wp-json/wp/v2/posts/${postId}?_fields=content`, {
        signal: ctrl.signal,
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) return;
      const data = (await res.json()) as { content?: { rendered?: string } };
      const html = data?.content?.rendered;
      if (!html || ctrl.signal.aborted) return;
      const parsed = this.parseSafeBlocks(html);
      if (parsed.blocks.length) this.remoteBlocks.set(parsed.blocks);
      if (parsed.pdfUrl) this.remotePdf.set(parsed.pdfUrl);
    } catch {
      // Network/CORS blocked — fall back gracefully to excerpt, gallery, PDF card, and official link.
    } finally {
      if (!ctrl.signal.aborted) this.loadingRemote.set(false);
    }
  }

  private parseSafeBlocks(html: string): { blocks: ArticleBlock[]; pdfUrl: string | null } {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const blocks: ArticleBlock[] = [];
    const seenImgs = new Set<string>();
    let pdfUrl: string | null = null;

    const pushImg = (rawSrc: string | null, alt: string | null) => {
      if (!rawSrc) return;
      const clean = rawSrc.trim();
      if (!ALLOWED_IMG_PREFIXES.some(prefix => clean.startsWith(prefix))) return;
      if (seenImgs.has(clean)) return;
      seenImgs.add(clean);
      blocks.push({ type: 'img', src: clean, alt: (alt ?? '').trim() || undefined });
    };

    const walk = (root: ParentNode) => {
      for (const node of Array.from(root.children)) {
        const tag = node.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'iframe' || tag === 'form') continue;

        if (tag === 'a') {
          const href = node.getAttribute('href')?.trim() ?? '';
          if (!pdfUrl && href.startsWith(`${WP_UPLOADS}/`) && href.toLowerCase().endsWith('.pdf')) {
            pdfUrl = href;
          }
          walk(node);
          continue;
        }

        if (tag === 'img') {
          pushImg(node.getAttribute('data-src') || node.getAttribute('src'), node.getAttribute('alt'));
          continue;
        }

        if (tag === 'h2' || tag === 'h3' || tag === 'h4') {
          const text = (node.textContent ?? '').replace(/\s+/g, ' ').trim();
          if (text && !text.includes('Content is protected')) {
            blocks.push({ type: tag === 'h2' ? 'h2' : 'h3', text });
          }
          continue;
        }

        if (tag === 'ul' || tag === 'ol') {
          const items = Array.from(node.querySelectorAll(':scope > li'))
            .map(li => (li.textContent ?? '').replace(/\s+/g, ' ').trim())
            .filter(t => t.length > 0 && !t.includes('Content is protected'));
          if (items.length) blocks.push({ type: tag, items });
          continue;
        }

        if (tag === 'p' || tag === 'blockquote') {
          const text = (node.textContent ?? '').replace(/\s+/g, ' ').trim();
          if (text && !text.includes('Content is protected') && text !== 'Download') {
            blocks.push({ type: tag === 'blockquote' ? 'quote' : 'p', text });
          }
          for (const img of Array.from(node.querySelectorAll('img'))) {
            pushImg(img.getAttribute('data-src') || img.getAttribute('src'), img.getAttribute('alt'));
          }
          for (const a of Array.from(node.querySelectorAll('a[href]'))) {
            const href = a.getAttribute('href')?.trim() ?? '';
            if (!pdfUrl && href.startsWith(`${WP_UPLOADS}/`) && href.toLowerCase().endsWith('.pdf')) {
              pdfUrl = href;
            }
          }
          continue;
        }

        walk(node);
      }
    };

    walk(doc.body);
    return { blocks, pdfUrl };
  }
}
