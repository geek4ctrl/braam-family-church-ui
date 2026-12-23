import { Component, DestroyRef, ElementRef, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  ARCHIVE_STATS,
  CHURCH_INFO,
  HOMEPAGE_PRODUCTS,
  LATEST_POSTS,
  LIVE_MEDIA,
  PREACHING_CATEGORIES,
  PREACHING_GROUPS,
  Product,
  REAL_CHURCH_PHOTOS,
  SOCIAL_LINKS,
  SPECIAL_EVENTS,
  SearchItem,
  TESTIMONIES,
  buildSearchIndex,
  formatPostDate
} from './braam-data';
import { SiteStateService } from './site-state.service';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { CrestaMapComponent } from './cresta-map.component';

interface HighlightCard {
  id: string;
  badge: string;
  badgeFr: string;
  headline: string;
  headlineFr: string;
  specs: string;
  specsFr: string;
  title: string;
  titleFr: string;
  location: string;
  status: string;
  statusFr: string;
  statusTone: 'green' | 'orange' | 'blue';
  photos: string[];
  route?: string;
  queryParams?: Record<string, string>;
  url?: string;
}

type HeroTab = 'gather' | 'preachings' | 'shop' | 'all';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [UpperCasePipe, FormsModule, RouterLink, IconComponent, RevealDirective, CrestaMapComponent],
  template: `
    <main class="home-page">
      <!-- 1. FULL-BLEED HERO (Homes.com centerpiece: headline + floating pill search + 4 quick links) -->
      <section class="hero-stage" aria-label="Welcome to BRAAM Family Church">
        <div class="hero-slides" aria-hidden="true">
          @for (slide of heroSlides; track slide.src; let i = $index) {
            <img class="hero-slide"
                 [class.is-active]="activeSlide() === i"
                 [src]="slide.src"
                 [alt]="slide.alt"
                 [attr.fetchpriority]="i === 0 ? 'high' : 'low'"
                 (error)="onFallbackImg($event, media.gatheringHeroLocal)">
          }
        </div>
        <div class="hero-scrim" aria-hidden="true"></div>

        <div class="hero-center container">
          <p class="hero-kicker">
            {{ state.isFrench()
              ? '2026 · L’ANNÉE DE L’ÉTABLISSEMENT · FONDÉE EN 2009 · JOHANNESBURG'
              : '2026 · THE YEAR OF ESTABLISHMENT · FOUNDED 2009 · JOHANNESBURG' }}
          </p>
          <h1 class="hero-title">
            {{ state.isFrench() ? 'Un lieu pour trouver votre foyer' : 'A Place to Find Your Home' }}
          </h1>
          <p class="hero-subtitle">
            {{ state.isFrench()
              ? 'BRAAM Family Church — une famille enflammée qui grandit par la Parole, le mentorat et la communion.'
              : 'BRAAM Family Church — a fire fellowship growing together through the Word, mentorship, and community.' }}
          </p>

          <!-- Floating White Pill Search Bar -->
          <div class="hero-search-wrap" [class.is-focused]="searchOpen()">
            <form class="hero-search-bar" (ngSubmit)="submitHeroSearch()" role="search">
              <span class="hero-search-icon" aria-hidden="true">
                <app-icon name="search" [size]="20" />
              </span>
              <input type="search"
                     name="heroSearch"
                     [ngModel]="searchQuery()"
                     (ngModelChange)="onSearchInput($event)"
                     (focus)="onSearchFocus()"
                     (blur)="scheduleCloseSearch()"
                     (keydown)="onSearchKeydown($event)"
                     [placeholder]="currentPlaceholder()"
                     [attr.aria-label]="state.isFrench() ? 'Rechercher sur BRAAM Family' : 'Search BRAAM Family'"
                     autocomplete="off">
              @if (searchQuery()) {
                <button type="button" class="hero-clear-btn" (mousedown)="$event.preventDefault()" (click)="searchQuery.set('')"
                        [attr.aria-label]="state.isFrench() ? 'Effacer' : 'Clear search'">
                  <app-icon name="x" [size]="16" />
                </button>
              }
              <button type="submit" class="hero-search-submit"
                      [attr.aria-label]="state.isFrench() ? 'Lancer la recherche' : 'Search'">
                <app-icon name="search" [size]="19" />
              </button>
            </form>

            @if (searchOpen()) {
              <div class="hero-autocomplete" role="listbox" (mousedown)="$event.preventDefault()">
                <div class="autocomplete-head">
                  {{ searchQuery().trim()
                    ? (state.isFrench() ? 'Suggestions correspondantes' : 'Matching results')
                    : (state.isFrench() ? 'Recherches populaires' : 'Popular destinations') }}
                </div>
                @if (searchResults().length) {
                  @for (item of searchResults(); track item.id; let i = $index) {
                    <button type="button" class="autocomplete-row"
                            [class.is-active]="i === activeResult()"
                            (mouseenter)="activeResult.set(i)"
                            (click)="pickSearchItem(item)">
                      <span class="result-icon"><app-icon [name]="item.icon" [size]="16" /></span>
                      <span class="result-text">
                        <strong>{{ item.title }}</strong>
                        <small>{{ item.subtitle }}</small>
                      </span>
                      <span class="result-badge">{{ item.badge }}</span>
                    </button>
                  }
                } @else {
                  <div class="autocomplete-empty">
                    {{ state.isFrench()
                      ? 'Aucun résultat. Essayez « Carols », « Dimanche », « Faith » ou « Hoodie ».'
                      : 'No results found. Try “Carols”, “Sunday”, “Faith”, or “Hoodie”.' }}
                  </div>
                }
              </div>
            }
          </div>

          <!-- 4 Quick-Action Mode Links -->
          <div class="hero-tabs" role="tablist" aria-label="Quick browse modes">
            <button type="button" class="hero-tab" role="tab"
                    [class.is-active]="activeTab() === 'gather'"
                    [attr.aria-selected]="activeTab() === 'gather'"
                    (click)="setHeroTab('gather')">
              {{ state.isFrench() ? 'Cultes & Événements' : 'Services & Events' }}
            </button>
            <button type="button" class="hero-tab" role="tab"
                    [class.is-active]="activeTab() === 'preachings'"
                    [attr.aria-selected]="activeTab() === 'preachings'"
                    (click)="setHeroTab('preachings')">
              {{ state.isFrench() ? 'Prédications (231)' : 'Preachings (231)' }}
            </button>
            <button type="button" class="hero-tab" role="tab"
                    [class.is-active]="activeTab() === 'shop'"
                    [attr.aria-selected]="activeTab() === 'shop'"
                    (click)="setHeroTab('shop')">
              {{ state.isFrench() ? 'Boutique (48)' : 'Shop & Tickets (48)' }}
            </button>
            <a routerLink="/audio" class="hero-tab">
              {{ state.isFrench() ? 'Audio (17)' : 'Audio (17)' }}
            </a>
          </div>
        </div>

        <!-- Subtle bottom hero bar: slide dots + venue location link -->
        <div class="hero-bottom container">
          <div class="hero-dots" aria-label="Featured photos">
            @for (slide of heroSlides; track slide.src; let i = $index) {
              <button type="button" class="hero-dot"
                      [class.is-active]="activeSlide() === i"
                      (click)="goToSlide(i)"
                      [attr.aria-label]="'Show photo ' + (i + 1)"></button>
            }
          </div>
          <a routerLink="/contact" class="hero-location-pill">
            <app-icon name="map-pin" [size]="14" />
            <span>286 Weltevreden Rd · Cresta, Randburg</span>
          </a>
        </div>
      </section>

      <!-- 2. GATHERINGS & NEXT STEPS (Homes.com "Homes For You" 4-card carousel) -->
      <section class="section" appReveal>
        <div class="container">
          <div class="section-head">
            <div>
              <h2>{{ state.isFrench() ? 'Rencontres & prochaines étapes' : 'Gatherings & Next Steps' }}</h2>
              <p>{{ state.isFrench()
                ? 'Événements à venir, cultes hebdomadaires et ressources officielles de BRAAM Family.'
                : 'Upcoming events, weekly worship services, and official ways to connect in Randburg.' }}</p>
            </div>
            <div class="carousel-controls">
              <button type="button" class="circle-arrow" (click)="scrollTrack(gatherTrack, -1)"
                      [attr.aria-label]="state.isFrench() ? 'Cartes précédentes' : 'Previous cards'">
                <app-icon name="chevron-left" [size]="19" />
              </button>
              <button type="button" class="circle-arrow" (click)="scrollTrack(gatherTrack, 1)"
                      [attr.aria-label]="state.isFrench() ? 'Cartes suivantes' : 'Next cards'">
                <app-icon name="chevron-right" [size]="19" />
              </button>
            </div>
          </div>

          <div class="card-track" #gatherTrack>
            @for (card of highlightCards; track card.id) {
              <article class="listing-card">
                <div class="listing-media">
                  @if (card.route) {
                    <a [routerLink]="card.route" [queryParams]="card.queryParams ?? null" class="listing-photo-link"
                       [attr.aria-label]="state.isFrench() ? card.titleFr : card.title">
                      <img [src]="currentCardPhoto(card)" [alt]="state.isFrench() ? card.titleFr : card.title"
                           loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                    </a>
                  } @else {
                    <a [href]="card.url" target="_blank" rel="noopener noreferrer" class="listing-photo-link"
                       [attr.aria-label]="state.isFrench() ? card.titleFr : card.title">
                      <img [src]="currentCardPhoto(card)" [alt]="state.isFrench() ? card.titleFr : card.title"
                           loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                    </a>
                  }

                  <span class="media-badge">{{ state.isFrench() ? card.badgeFr : card.badge }}</span>

                  <button type="button" class="heart-btn"
                          [class.is-saved]="state.isSaved(card.id)"
                          [attr.aria-pressed]="state.isSaved(card.id)"
                          [attr.aria-label]="(state.isSaved(card.id) ? 'Remove ' : 'Save ') + card.title"
                          (click)="state.toggleSaved({ id: card.id, title: card.title, subtitle: card.headline + ' · ' + card.location, image: card.photos[0], route: card.route, url: card.url }, $event)">
                    <app-icon name="heart" [size]="17" [filled]="state.isSaved(card.id)" />
                  </button>

                  @if (card.photos.length > 1) {
                    <button type="button" class="mini-nav mini-prev" (click)="stepCardPhoto(card, -1, $event)" aria-label="Previous photo">
                      <app-icon name="chevron-left" [size]="14" />
                    </button>
                    <button type="button" class="mini-nav mini-next" (click)="stepCardPhoto(card, 1, $event)" aria-label="Next photo">
                      <app-icon name="chevron-right" [size]="14" />
                    </button>
                    <div class="mini-dots" aria-hidden="true">
                      @for (p of card.photos; track p; let pi = $index) {
                        <span [class.is-active]="cardPhotoIndex(card.id) === pi"></span>
                      }
                    </div>
                  }
                </div>

                @if (card.route) {
                  <a [routerLink]="card.route" [queryParams]="card.queryParams ?? null" class="listing-body">
                    <div class="listing-top-line">
                      <strong class="listing-price">{{ state.isFrench() ? card.headlineFr : card.headline }}</strong>
                      <span class="status-pill" [attr.data-tone]="card.statusTone">
                        <i></i>{{ state.isFrench() ? card.statusFr : card.status }}
                      </span>
                    </div>
                    <p class="listing-specs">{{ state.isFrench() ? card.specsFr : card.specs }}</p>
                    <h3 class="listing-title">{{ state.isFrench() ? card.titleFr : card.title }}</h3>
                    <p class="listing-loc">{{ card.location }}</p>
                  </a>
                } @else {
                  <a [href]="card.url" target="_blank" rel="noopener noreferrer" class="listing-body">
                    <div class="listing-top-line">
                      <strong class="listing-price">{{ state.isFrench() ? card.headlineFr : card.headline }}</strong>
                      <span class="status-pill" [attr.data-tone]="card.statusTone">
                        <i></i>{{ state.isFrench() ? card.statusFr : card.status }}
                      </span>
                    </div>
                    <p class="listing-specs">{{ state.isFrench() ? card.specsFr : card.specs }}</p>
                    <h3 class="listing-title">
                      {{ state.isFrench() ? card.titleFr : card.title }}
                      <app-icon name="arrow-up-right" [size]="14" class="inline-ext" />
                    </h3>
                    <p class="listing-loc">{{ card.location }}</p>
                  </a>
                }
              </article>
            }
          </div>

          <div class="section-foot section-foot-pair">
            <a routerLink="/schedule" class="btn btn-outline">
              {{ state.isFrench() ? 'Voir tout le programme' : 'View Full Schedule' }}
            </a>
            <a routerLink="/camp" class="btn btn-ghost">
              Camp – Anchored 2026 <app-icon name="arrow-right" [size]="15" />
            </a>
          </div>
        </div>
      </section>

      <!-- 2B. 2026 THEME & CAROLS AT NIGHT DUAL FEATURE -->
      <section class="section-compact" appReveal>
        <div class="container">
          <div class="season-grid">
            <article class="season-banner-card">
              <div class="season-banner-media">
                <img [src]="media.theme2026Banner" alt="2026 Theme — The Year of Establishment"
                     loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
              </div>
              <div class="season-banner-copy">
                <span class="kicker-tag">{{ state.isFrench() ? 'THÈME PROPHÉTIQUE 2026' : 'OFFICIAL 2026 THEME' }}</span>
                <h3>{{ state.isFrench() ? church.theme2026Fr : church.theme2026 }}</h3>
                <p>{{ state.isFrench()
                  ? 'Découvrez la vidéo officielle de lancement 2026, la Vision & Mission, les Cinq P et le parcours Rencontrer · Marcher · Devenir.'
                  : 'Watch the official 2026 theme video, explore our Vision & Mission, the Five Ps, and Meet · Walk · Become.' }}</p>
                <div class="btn-row">
                  <a routerLink="/vision" class="btn btn-outline btn-sm">
                    <app-icon name="video" [size]="14" />
                    <span>{{ state.isFrench() ? 'Voir la vision 2026' : 'Watch & Explore 2026' }}</span>
                  </a>
                </div>
              </div>
            </article>

            <article class="season-banner-card season-event-card">
              <div class="season-banner-media">
                <img [src]="carolsEvent.image" [alt]="carolsEvent.title"
                     loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                <span class="media-badge">{{ state.isFrench() ? carolsEvent.badgeFr : carolsEvent.badge }}</span>
              </div>
              <div class="season-banner-copy">
                <span class="kicker-tag">{{ carolsEvent.dateLabel }} · {{ carolsEvent.timeLabel }}</span>
                <h3>{{ carolsEvent.title }} — {{ carolsEvent.priceLabel }}</h3>
                <p>{{ state.isFrench() ? carolsEvent.summaryFr : carolsEvent.summary }}</p>
                <div class="btn-row">
                  @if (carolsProduct; as cp) {
                    <button type="button" class="btn btn-primary btn-sm" (click)="state.addToCart(cp)">
                      <app-icon name="ticket" [size]="14" />
                      <span>{{ state.isFrench() ? '+ Billet démo (R250)' : '+ Demo basket (R250)' }}</span>
                    </button>
                  }
                  <a [href]="carolsEvent.officialUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <span>{{ state.isFrench() ? 'Billet officiel' : 'Buy on braamfamily.co.za' }}</span>
                    <app-icon name="arrow-up-right" [size]="14" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 3. TEACHINGS, STORIES & INSIGHTS (Homes.com editorial layout) -->
      <section class="section section-tinted" appReveal>
        <div class="container">
          <div class="section-head">
            <div>
              <h2>{{ state.isFrench() ? 'Derniers enseignements & témoignages' : 'Latest Teachings & Testimonies' }}</h2>
              <p>{{ state.isFrench()
                ? 'Lisez les derniers messages 2026 et les 7 témoignages complets directement ici.'
                : 'Read the newest 2026 teachings and all 7 verified BRAAM Family testimonies right here.' }}</p>
            </div>
            <a routerLink="/preachings" class="text-cta">
              <span>{{ state.isFrench() ? 'Voir les 231 articles' : 'Browse all 231 posts' }}</span>
              <app-icon name="arrow-right" [size]="16" />
            </a>
          </div>

          <div class="news-grid">
            <!-- Left Featured 2026 Post -->
            <a class="news-feature" [routerLink]="['/post', featuredPost.slug]">
              <div class="news-feature-media">
                <img [src]="featuredPost.image" [alt]="featuredPost.title"
                     loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
              </div>
              <div class="news-feature-body">
                <span class="kicker-tag">
                  {{ (featuredPost.categoryNames[0] || 'Teaching') | uppercase }} · {{ formatDate(featuredPost.date) | uppercase }}
                </span>
                <h3>{{ featuredPost.title }}</h3>
                <p>{{ featuredPost.excerpt }}</p>
                <small class="news-author">{{ featuredPost.speaker }}</small>
                <span class="link-inline">
                  {{ state.isFrench() ? 'Lire le message complet' : 'Read full teaching' }}
                  <app-icon name="arrow-right" [size]="15" />
                </span>
              </div>
            </a>

            <!-- Right Stacked Editorial Rows: 3 latest 2026 posts + 2 latest testimonies -->
            <div class="news-stack">
              @for (p of recentStackPosts; track p.id) {
                <a class="news-row" [routerLink]="['/post', p.slug]">
                  <div class="news-row-copy">
                    <span class="news-row-meta">
                      {{ p.categoryNames[0] || 'Teaching' }} · {{ formatDate(p.date) }}
                    </span>
                    <h3>{{ p.title }}</h3>
                    <p>{{ p.excerpt }}</p>
                    <small class="news-author">{{ p.speaker }}</small>
                  </div>
                  <div class="news-row-thumb">
                    <img [src]="p.image" [alt]="p.title" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                  </div>
                </a>
              }
              @for (t of featuredTestimonies; track t.id) {
                <a class="news-row" [routerLink]="['/post', t.slug]">
                  <div class="news-row-copy">
                    <span class="news-row-meta">
                      {{ state.isFrench() ? 'Témoignage officiel' : 'Official Testimony' }} · {{ t.date }}
                    </span>
                    <h3>{{ state.isFrench() ? t.titleFr : t.title }}</h3>
                    <p>{{ state.isFrench() ? t.textFr : t.text }}</p>
                    <small class="news-author">{{ t.name }} · BRAAM Family</small>
                  </div>
                  <div class="news-row-thumb">
                    <img [src]="t.image" [alt]="t.name" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                  </div>
                </a>
              }
            </div>
          </div>

          <div class="section-foot section-foot-pair">
            <a routerLink="/testimonies" class="btn btn-outline">
              {{ state.isFrench() ? 'Lire les 7 témoignages' : 'Read All 7 Testimonies' }}
            </a>
            <a routerLink="/workers" class="btn btn-ghost">
              {{ state.isFrench() ? 'Enseignements des équipes' : 'Workers Teachings' }}
              <app-icon name="arrow-right" [size]="15" />
            </a>
          </div>
        </div>
      </section>

      <!-- 4. AT A GLANCE (Homes.com "Market at a Glance" 4-KPI panel) -->
      <section class="section" appReveal>
        <div class="container">
          <div class="glance-panel">
            <div class="glance-head">
              <div>
                <h2>{{ state.isFrench() ? 'BRAAM Family en un coup d’œil' : 'BRAAM Family at a Glance' }}</h2>
                <p>{{ state.isFrench() ? church.meaningFr : church.meaning }}</p>
              </div>
              <a routerLink="/about" class="btn btn-outline btn-sm">
                {{ state.isFrench() ? 'Notre histoire' : 'Our Story' }}
              </a>
            </div>

            <div class="glance-grid">
              <div class="kpi-card" appReveal [revealDelay]="0">
                <span class="kpi-label">{{ state.isFrench() ? 'Fondée' : 'Founded' }}</span>
                <div class="kpi-value-row">
                  <strong>2009</strong>
                  <span class="kpi-chip chip-orange">{{ state.isFrench() ? 'Globale en 2023' : 'Global in 2023' }}</span>
                </div>
                <small>{{ state.isFrench() ? 'Fondée par le Pasteur Elie Hamuli à Johannesburg' : 'Founded by Pastor Elie Hamuli in Johannesburg' }}</small>
              </div>

              <div class="kpi-card" appReveal [revealDelay]="70">
                <span class="kpi-label">{{ state.isFrench() ? 'Archives publiées' : 'Published Posts' }}</span>
                <div class="kpi-value-row">
                  <strong>{{ stats.posts }}</strong>
                  <span class="kpi-chip chip-green">{{ stats.pdfDownloads }} PDFs</span>
                </div>
                <small>{{ stats.categories }} {{ state.isFrench() ? 'catégories · 2019–2026' : 'categories · 2019–2026 archive' }}</small>
              </div>

              <div class="kpi-card" appReveal [revealDelay]="140">
                <span class="kpi-label">{{ state.isFrench() ? 'Audio & Médias' : 'Audio & Media' }}</span>
                <div class="kpi-value-row">
                  <strong>{{ stats.audioExhortations }}</strong>
                  <span class="kpi-chip chip-blue">{{ stats.quotes }} {{ state.isFrench() ? 'citations' : 'quotes' }}</span>
                </div>
                <small>{{ state.isFrench() ? 'MP3 EN/FR · 5 vidéos · 7 témoignages' : 'EN/FR MP3s · 5 videos · 7 testimonies' }}</small>
              </div>

              <div class="kpi-card" appReveal [revealDelay]="210">
                <span class="kpi-label">{{ state.isFrench() ? 'Boutique officielle' : 'Official Shop' }}</span>
                <div class="kpi-value-row">
                  <strong>{{ stats.products }}</strong>
                  <span class="kpi-chip chip-neutral">Randburg 2195</span>
                </div>
                <small>{{ state.isFrench() ? 'Billets, éditions Holy Spirit & Anchored' : 'Tickets, Holy Spirit, Anchored & Quote Editions' }}</small>
              </div>
            </div>

            <blockquote class="glance-quote">
              {{ state.isFrench() ? church.quoteFr : church.quote }}
            </blockquote>
          </div>
        </div>
      </section>

      <!-- 5. EXPLORE PREACHING CATEGORIES (19 official categories + Airbnb filter rail) -->
      <section class="section section-bordered-top" appReveal>
        <div class="container">
          <div class="section-head">
            <div>
              <h2>{{ state.isFrench() ? 'Explorer les prédications' : 'Learning & Preaching Archives' }}</h2>
              <p>{{ state.isFrench()
                ? 'Parcourez les 19 catégories officielles et les 231 articles publiés sur braamfamily.co.za.'
                : 'Browse all 19 official preaching categories and 231 indexed posts from braamfamily.co.za.' }}</p>
            </div>
            <div class="carousel-controls">
              <button type="button" class="circle-arrow" (click)="scrollTrack(preachTrack, -1)" aria-label="Previous series">
                <app-icon name="chevron-left" [size]="19" />
              </button>
              <button type="button" class="circle-arrow" (click)="scrollTrack(preachTrack, 1)" aria-label="Next series">
                <app-icon name="chevron-right" [size]="19" />
              </button>
            </div>
          </div>

          <div class="pill-rail" role="tablist" aria-label="Filter preaching categories">
            @for (g of preachingGroups; track g) {
              <button type="button" class="filter-pill" role="tab"
                      [class.is-active]="selectedPreachingGroup() === g"
                      [attr.aria-selected]="selectedPreachingGroup() === g"
                      (click)="selectedPreachingGroup.set(g)">
                {{ g }}
              </button>
            }
          </div>

          <div class="card-track" #preachTrack>
            @for (cat of filteredCategories(); track cat.id) {
              <article class="learn-card">
                <div class="learn-media">
                  <a [routerLink]="cat.route ?? '/preachings'" [queryParams]="cat.route ? null : { category: cat.slug }"
                     class="listing-photo-link" [attr.aria-label]="cat.name">
                    <img [src]="cat.image" [alt]="cat.name" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
                  </a>
                  <span class="media-badge">{{ cat.count }} {{ cat.count === 1 ? 'post' : 'posts' }}</span>
                  <button type="button" class="heart-btn"
                          [class.is-saved]="state.isSaved(cat.id)"
                          [attr.aria-pressed]="state.isSaved(cat.id)"
                          [attr.aria-label]="'Save ' + cat.name"
                          (click)="state.toggleSaved({ id: cat.id, title: cat.name, subtitle: cat.count + ' posts · ' + cat.group, image: cat.image, route: cat.route ?? '/preachings' }, $event)">
                    <app-icon name="heart" [size]="17" [filled]="state.isSaved(cat.id)" />
                  </button>
                </div>
                <a [routerLink]="cat.route ?? '/preachings'" [queryParams]="cat.route ? null : { category: cat.slug }" class="learn-body">
                  <span class="learn-cat">{{ cat.group }}</span>
                  <h3>{{ cat.name }}</h3>
                  <p>{{ state.isFrench() ? cat.summaryFr : cat.summary }}</p>
                  <span class="learn-foot">
                    {{ state.isFrench() ? 'Parcourir la série' : 'Browse series' }}
                    <app-icon name="arrow-right" [size]="14" />
                  </span>
                </a>
              </article>
            }
          </div>

          <div class="section-foot">
            <a routerLink="/preachings" class="btn btn-outline">
              {{ state.isFrench() ? 'Voir les 19 catégories (231 articles)' : 'Browse All 19 Categories (231 posts)' }}
            </a>
          </div>
        </div>
      </section>

      <!-- 6. 4-TILE QUICK ACTION STRIP -->
      <section class="section-compact" appReveal>
        <div class="container">
          <div class="quick-tile-grid">
            <a routerLink="/audio" class="quick-tile">
              <span class="quick-tile-icon"><app-icon name="headphones" [size]="21" /></span>
              <div>
                <strong>{{ state.isFrench() ? 'Exhortations audio' : 'Audio Exhortation' }}</strong>
                <small>{{ stats.audioExhortations }} {{ state.isFrench() ? 'MP3 officiels · EN & FR' : 'official MP3s · EN & FR' }}</small>
              </div>
              <app-icon name="chevron-right" [size]="18" class="tile-arrow" />
            </a>

            <a routerLink="/quotes" class="quick-tile">
              <span class="quick-tile-icon"><app-icon name="quote" [size]="21" /></span>
              <div>
                <strong>{{ state.isFrench() ? 'Galerie de citations' : 'Quotes Gallery' }}</strong>
                <small>{{ stats.quotes }} {{ state.isFrench() ? 'collections visuelles' : 'curated collections' }}</small>
              </div>
              <app-icon name="chevron-right" [size]="18" class="tile-arrow" />
            </a>

            <a routerLink="/organigram" class="quick-tile">
              <span class="quick-tile-icon"><app-icon name="layers" [size]="21" /></span>
              <div>
                <strong>{{ state.isFrench() ? 'Organigramme' : 'Church Organigram' }}</strong>
                <small>{{ stats.organigramPages }}-page {{ state.isFrench() ? 'PDF intégré' : 'official PDF viewer' }}</small>
              </div>
              <app-icon name="chevron-right" [size]="18" class="tile-arrow" />
            </a>

            <a routerLink="/camp" class="quick-tile">
              <span class="quick-tile-icon"><app-icon name="flame" [size]="21" /></span>
              <div>
                <strong>Camp – Anchored</strong>
                <small>{{ state.isFrench() ? 'Camp de printemps 2026' : 'Spring Camp 2026 details' }}</small>
              </div>
              <app-icon name="chevron-right" [size]="18" class="tile-arrow" />
            </a>
          </div>
        </div>
      </section>

      <!-- 7. HOW WE WALK TOGETHER (4 authentic tall portrait photo cards) -->
      <section class="section" appReveal>
        <div class="container">
          <div class="section-head">
            <div>
              <h2>{{ state.isFrench() ? 'Comment nous marchons ensemble' : 'How We Walk Together' }}</h2>
              <p>{{ state.isFrench()
                ? 'Une famille de foi et une académie spirituelle qui grandit à la manière de Jésus.'
                : 'A warm family of faith growing together in the way of Jesus — captured in real church life.' }}</p>
            </div>
          </div>

          <div class="portrait-grid">
            <a routerLink="/preachings" class="portrait-card" appReveal [revealDelay]="0">
              <img [src]="photos[6].src" [alt]="photos[6].alt" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
              <div class="portrait-scrim"></div>
              <div class="portrait-copy">
                <span class="portrait-kicker">01 · {{ state.isFrench() ? 'LA PAROLE' : 'THE WORD' }}</span>
                <h3>{{ state.isFrench() ? 'Enseigner la Parole' : 'Teaching the Word' }}</h3>
                <p>{{ state.isFrench() ? 'Une Écriture vivante, accessible et transformatrice.' : 'Scripture made accessible, relevant, and transformative.' }}</p>
                <span class="portrait-cta">{{ state.isFrench() ? 'Explorer' : 'Explore' }} <app-icon name="arrow-right" [size]="14" /></span>
              </div>
            </a>

            <a routerLink="/vision" class="portrait-card" appReveal [revealDelay]="70">
              <img [src]="photos[3].src" [alt]="photos[3].alt" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
              <div class="portrait-scrim"></div>
              <div class="portrait-copy">
                <span class="portrait-kicker">02 · {{ state.isFrench() ? 'DISCIPULAT' : 'DISCIPLESHIP' }}</span>
                <h3>{{ state.isFrench() ? 'Mentorat' : 'Mentorship' }}</h3>
                <p>{{ state.isFrench() ? 'Cheminer ensemble dans l’encouragement et la prière.' : 'Walking alongside one another in accountability and grace.' }}</p>
                <span class="portrait-cta">{{ state.isFrench() ? 'Notre vision' : 'Our vision' }} <app-icon name="arrow-right" [size]="14" /></span>
              </div>
            </a>

            <a routerLink="/connect" class="portrait-card" appReveal [revealDelay]="140">
              <img [src]="photos[7].src" [alt]="photos[7].alt" loading="lazy" (error)="onFallbackImg($event, media.gatheringHeroLocal)">
              <div class="portrait-scrim"></div>
              <div class="portrait-copy">
                <span class="portrait-kicker">03 · {{ state.isFrench() ? 'MISSION' : 'OUTREACH' }}</span>
                <h3>{{ state.isFrench() ? 'Action solidaire' : 'Community Outreach' }}</h3>
                <p>{{ state.isFrench() ? 'Partager l’amour de Dieu à Johannesburg et au-delà.' : 'Extending God’s love into Johannesburg and the nations.' }}</p>
                <span class="portrait-cta">{{ state.isFrench() ? 'Participer' : 'Get involved' }} <app-icon name="arrow-right" [size]="14" /></span>
              </div>
            </a>

            <a routerLink="/about" class="portrait-card" appReveal [revealDelay]="210">
              <img [src]="media.gatheringHeroLocal" alt="BRAAM Family members gathered together" loading="lazy">
              <div class="portrait-scrim"></div>
              <div class="portrait-copy">
                <span class="portrait-kicker">04 · {{ state.isFrench() ? 'COMMUNAUTÉ' : 'COMMUNITY' }}</span>
                <h3>{{ state.isFrench() ? 'Notre famille' : 'Our Family Story' }}</h3>
                <p>{{ state.isFrench() ? 'D’un groupe de prière en 2009 à une église mondiale.' : 'From a 2009 prayer group to a vibrant global church.' }}</p>
                <span class="portrait-cta">{{ state.isFrench() ? 'À propos' : 'Read story' }} <app-icon name="arrow-right" [size]="14" /></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 8. OFFICIAL SHOP CAROUSEL (14 featured -> full 48 on /shop) -->
      <section class="section section-tinted" appReveal>
        <div class="container">
          <div class="section-head">
            <div>
              <h2>{{ state.isFrench() ? 'Boutique officielle BRAAM Family' : 'Official BRAAM Family Shop' }}</h2>
              <p>{{ state.isFrench()
                ? 'Billets, éditions Holy Spirit, Anchored Camp 2026, 2HWTHS et Quote Edition.'
                : 'Tickets, Holy Spirit Edition, Anchored Camp 2026, 2HWTHS, Quote Edition & stationery.' }}</p>
            </div>
            <div class="carousel-controls">
              <button type="button" class="circle-arrow" (click)="scrollTrack(shopTrack, -1)" aria-label="Previous products">
                <app-icon name="chevron-left" [size]="19" />
              </button>
              <button type="button" class="circle-arrow" (click)="scrollTrack(shopTrack, 1)" aria-label="Next products">
                <app-icon name="chevron-right" [size]="19" />
              </button>
            </div>
          </div>

          <div class="pill-rail" role="tablist" aria-label="Filter shop items">
            @for (cat of shopFilters; track cat) {
              <button type="button" class="filter-pill" role="tab"
                      [class.is-active]="selectedShopFilter() === cat"
                      [attr.aria-selected]="selectedShopFilter() === cat"
                      (click)="selectedShopFilter.set(cat)">
                {{ cat }}
              </button>
            }
          </div>

          <div class="card-track" #shopTrack>
            @for (p of featuredProducts(); track p.id) {
              <article class="shop-card">
                <div class="shop-media">
                  @if (!failedProducts().has(p.id)) {
                    <img [src]="p.image" [alt]="p.name" loading="lazy" (error)="markProductFailed(p.id)">
                  } @else {
                    <div class="shop-fallback">
                      <app-icon [name]="p.category === 'Tickets' ? 'ticket' : 'shopping-bag'" [size]="28" />
                      <span>{{ p.tag || p.category }}</span>
                      <small>BRAAM Family</small>
                    </div>
                  }
                  <span class="media-badge">{{ p.tag || p.collection }}</span>
                  <button type="button" class="heart-btn"
                          [class.is-saved]="state.isSaved(p.id)"
                          [attr.aria-pressed]="state.isSaved(p.id)"
                          [attr.aria-label]="'Save ' + p.name"
                          (click)="state.toggleSaved({ id: p.id, title: p.name, subtitle: p.collection + ' · ' + (p.priceLabel || 'R' + p.price), image: failedProducts().has(p.id) ? undefined : p.image, route: '/shop' }, $event)">
                    <app-icon name="heart" [size]="17" [filled]="state.isSaved(p.id)" />
                  </button>
                </div>
                <div class="shop-body">
                  <div class="shop-price-row">
                    <strong>{{ p.priceLabel || ('R' + p.price) }}</strong>
                    <span>{{ p.category }}</span>
                  </div>
                  <h3>{{ p.name }}</h3>
                  <div class="shop-actions">
                    <button type="button" class="btn btn-outline btn-xs" (click)="state.addToCart(p)">
                      {{ state.isFrench() ? '+ Panier démo' : '+ Demo basket' }}
                    </button>
                    <a [href]="p.officialUrl" target="_blank" rel="noopener noreferrer" class="shop-ext-link">
                      {{ state.isFrench() ? 'Boutique' : 'Official' }} <app-icon name="arrow-up-right" [size]="13" />
                    </a>
                  </div>
                </div>
              </article>
            }
          </div>

          <div class="section-foot">
            <a routerLink="/shop" class="btn btn-outline">
              {{ state.isFrench() ? 'Voir toute la boutique (48 articles)' : 'Visit Full Shop (48 items)' }}
            </a>
          </div>
        </div>
      </section>

      <!-- 9. VISIT US IN RANDBURG (Split map + contact) + PARTNER / CONNECT BANNER -->
      <section class="section" appReveal>
        <div class="container">
          <div class="visit-split">
            <app-cresta-map [isFrench]="state.isFrench()" />

            <div class="visit-copy">
              <span class="kicker-tag">{{ state.isFrench() ? 'BIENVENUE CHEZ VOUS' : 'PLAN YOUR VISIT' }}</span>
              <h2>{{ state.isFrench() ? 'Vous avez votre place ici' : 'Join Us This Week in Randburg' }}</h2>
              <p>
                {{ state.isFrench()
                  ? 'Quel que soit votre parcours, il y a une place pour vous dans la famille BRAAM. Retrouvez-nous chaque dimanche matin et chaque lundi soir pour la louange, la prière et la Parole.'
                  : 'No matter where you are on your journey, there is a place for you in the BRAAM Family. Join us every Sunday and Vision Monday for worship, prayer, discussion, and the Word of God.' }}
              </p>

              <div class="visit-facts">
                <div class="visit-fact">
                  <span class="fact-icon"><app-icon name="calendar" [size]="18" /></span>
                  <div>
                    <strong>{{ state.isFrench() ? 'Culte dominical' : 'Dominical Service' }}</strong>
                    <small>{{ state.isFrench() ? 'Chaque dimanche · 10h00 – 12h30' : 'Every Sunday · 10:00 – 12:30' }}</small>
                  </div>
                </div>
                <div class="visit-fact">
                  <span class="fact-icon"><app-icon name="clock" [size]="18" /></span>
                  <div>
                    <strong>Vision Monday</strong>
                    <small>{{ state.isFrench() ? 'Chaque lundi · 18h00 – 20h30' : 'Every Monday · 18:00 – 20:30' }}</small>
                  </div>
                </div>
                <div class="visit-fact">
                  <span class="fact-icon"><app-icon name="map-pin" [size]="18" /></span>
                  <div>
                    <strong>{{ state.isFrench() ? 'Adresse' : 'Address' }}</strong>
                    <small>{{ church.address }}</small>
                  </div>
                </div>
                <div class="visit-fact">
                  <span class="fact-icon"><app-icon name="phone" [size]="18" /></span>
                  <div>
                    <strong>{{ state.isFrench() ? 'Contact direct' : 'Direct Contact' }}</strong>
                    <small>{{ church.phone }} · {{ church.email }}</small>
                  </div>
                </div>
              </div>

              <div class="btn-row">
                <a routerLink="/join" class="btn btn-primary">
                  {{ state.isFrench() ? 'S’inscrire / Planifier une visite' : 'Join the Family' }}
                  <app-icon name="arrow-right" [size]="16" />
                </a>
                <a [href]="church.mapsUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                  {{ state.isFrench() ? 'Itinéraire' : 'Get Directions' }}
                  <app-icon name="arrow-up-right" [size]="15" />
                </a>
              </div>
            </div>
          </div>

          <!-- Dual Spotlight Strip -->
          <div class="spotlight-grid">
            <div class="spotlight-card spotlight-warm" appReveal [revealDelay]="0">
              <span class="spotlight-icon"><app-icon name="heart" [size]="22" /></span>
              <div>
                <h3>{{ state.isFrench() ? 'Partenaires de la mission' : 'Partner With the Ministry' }}</h3>
                <p>{{ state.isFrench()
                  ? 'Votre générosité soutient les rencontres, l’action solidaire et l’œuvre de BRAAM Family via Yoco ou virement FNB.'
                  : 'Your gift supports Vision Monday, outreach, and the ministry of BRAAM Family via Yoco or FNB bank transfer.' }}</p>
                <a routerLink="/donate" class="link-inline">
                  {{ state.isFrench() ? 'Faire un don' : 'Give & Partner' }}
                  <app-icon name="arrow-right" [size]="15" />
                </a>
              </div>
            </div>

            <div class="spotlight-card" appReveal [revealDelay]="90">
              <span class="spotlight-icon"><app-icon name="globe" [size]="22" /></span>
              <div>
                <h3>{{ state.isFrench() ? 'Rester connecté' : 'Stay Connected Everywhere' }}</h3>
                <p>{{ state.isFrench()
                  ? 'Suivez les annonces, les directs, les podcasts et les moments de vie sur nos chaînes officielles.'
                  : 'Follow teachings, announcements, and live-stream updates across every official BRAAM Family channel.' }}</p>
                <div class="mini-social-row">
                  @for (s of quickSocials; track s.name) {
                    <a [href]="s.href" target="_blank" rel="noopener noreferrer" class="mini-social-chip">
                      <app-icon [name]="s.icon" [size]="14" />
                      <span>{{ s.name }}</span>
                    </a>
                  }
                  <a routerLink="/connect" class="mini-social-chip chip-more">
                    {{ state.isFrench() ? 'Tout voir →' : 'All →' }}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `
})
export class HomePage implements OnInit {
  readonly state = inject(SiteStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('gatherTrack') gatherTrack!: ElementRef<HTMLElement>;
  @ViewChild('preachTrack') preachTrack!: ElementRef<HTMLElement>;
  @ViewChild('shopTrack') shopTrack!: ElementRef<HTMLElement>;

  readonly church = CHURCH_INFO;
  readonly stats = ARCHIVE_STATS;
  readonly media = LIVE_MEDIA;
  readonly photos = REAL_CHURCH_PHOTOS;
  readonly carolsEvent = SPECIAL_EVENTS[0];
  readonly carolsProduct = HOMEPAGE_PRODUCTS.find(p => p.wpId === 6282) ?? null;
  readonly featuredPost = LATEST_POSTS[0];
  readonly recentStackPosts = LATEST_POSTS.slice(1, 4);
  readonly featuredTestimonies = TESTIMONIES.slice(0, 2);
  readonly preachingGroups = PREACHING_GROUPS;
  readonly shopFilters = ['All', 'Tickets', 'Hoodies', 'T-shirts', 'Caps', 'Accessories', 'Stationery'] as const;
  readonly quickSocials = SOCIAL_LINKS.slice(0, 4);

  readonly searchIndex = signal<SearchItem[]>(buildSearchIndex());
  private archiveLoaded = false;

  readonly heroSlides = [
    { src: LIVE_MEDIA.gatheringHeroLocal, alt: REAL_CHURCH_PHOTOS[0].alt },
    { src: REAL_CHURCH_PHOTOS[1].src, alt: REAL_CHURCH_PHOTOS[1].alt },
    { src: REAL_CHURCH_PHOTOS[5].src, alt: REAL_CHURCH_PHOTOS[5].alt },
    { src: REAL_CHURCH_PHOTOS[8].src, alt: REAL_CHURCH_PHOTOS[8].alt }
  ];

  readonly highlightCards: HighlightCard[] = [
    {
      id: 'hl-carols',
      badge: 'Upcoming · 21 Dec',
      badgeFr: 'À venir · 21 déc.',
      headline: 'R250 / ticket',
      headlineFr: 'R250 / billet',
      specs: 'Mon 21 Dec 2026 · 18:00 · BF-CAROL-2026',
      specsFr: 'Lun 21 déc. 2026 · 18h00',
      title: 'Carols At Night',
      titleFr: 'Carols At Night',
      location: '286 Weltevreden Rd, Blackheath, Randburg',
      status: 'Tickets open',
      statusFr: 'Billets ouverts',
      statusTone: 'orange',
      photos: [LIVE_MEDIA.carols2026, LIVE_MEDIA.gatheringHeroLocal],
      route: '/carols-at-night-online-payment'
    },
    {
      id: 'hl-sunday',
      badge: 'Every Sunday',
      badgeFr: 'Chaque dimanche',
      headline: '10:00 – 12:30',
      headlineFr: '10h00 – 12h30',
      specs: 'Weekly · Worship · All Welcome',
      specsFr: 'Hebdo · Louange · Tous bienvenus',
      title: 'Dominical Service',
      titleFr: 'Culte dominical',
      location: '286 Weltevreden Rd, Cresta, Randburg',
      status: 'Open to visitors',
      statusFr: 'Ouvert à tous',
      statusTone: 'green',
      photos: [LIVE_MEDIA.gatheringHeroLocal, REAL_CHURCH_PHOTOS[1].src, REAL_CHURCH_PHOTOS[4].src],
      route: '/schedule'
    },
    {
      id: 'hl-monday',
      badge: 'Every Monday',
      badgeFr: 'Chaque lundi',
      headline: '18:00 – 20:30',
      headlineFr: '18h00 – 20h30',
      specs: 'Weekly · Word & Prayer · Discussion',
      specsFr: 'Hebdo · Parole & Prière · Échanges',
      title: 'Vision Monday',
      titleFr: 'Vision Monday',
      location: '286 Weltevreden Rd, Cresta, Randburg',
      status: 'Weekly highlight',
      statusFr: 'Rendez-vous clé',
      statusTone: 'orange',
      photos: [REAL_CHURCH_PHOTOS[9].src, REAL_CHURCH_PHOTOS[3].src],
      route: '/schedule'
    },
    {
      id: 'hl-camp',
      badge: '2026 Camp',
      badgeFr: 'Camp 2026',
      headline: '1–4 Sep 2026',
      headlineFr: '1–4 sept. 2026',
      specs: 'R1,700 · R400 deposit · Standard Bank EFT',
      specsFr: 'R1 700 · Acompte R400',
      title: 'Spring Camp – Anchored',
      titleFr: 'Camp – Anchored',
      location: 'BRAAM Family Annual Retreat',
      status: 'Concluded',
      statusFr: 'Terminé',
      statusTone: 'blue',
      photos: [LIVE_MEDIA.camp2026Poster, LIVE_MEDIA.campPhotos[0]],
      route: '/camp'
    },
    {
      id: 'hl-audio',
      badge: 'Audio Archive',
      badgeFr: 'Audio',
      headline: '17 MP3s',
      headlineFr: '17 MP3',
      specs: '15 English · 2 Français · Stream Free',
      specsFr: '15 Anglais · 2 Français',
      title: 'Audio Exhortation',
      titleFr: 'Exhortations audio',
      location: 'braamfamily.co.za · Built-in player',
      status: 'Free stream',
      statusFr: 'Écoute libre',
      statusTone: 'green',
      photos: [REAL_CHURCH_PHOTOS[8].src, REAL_CHURCH_PHOTOS[2].src],
      route: '/audio'
    },
    {
      id: 'hl-day1',
      badge: 'Workers Teaching',
      badgeFr: 'Équipes',
      headline: 'Jan 6, 2026',
      headlineFr: '6 jan 2026',
      specs: 'Official Post · PDF Included',
      specsFr: 'Article officiel · PDF inclus',
      title: 'Day 1 – Vision & Mission',
      titleFr: 'Day 1 – Vision & Mission',
      location: 'BRAAM Family Workers Archive',
      status: 'PDF guide',
      statusFr: 'Guide PDF',
      statusTone: 'orange',
      photos: [LIVE_MEDIA.day1Image, REAL_CHURCH_PHOTOS[6].src],
      route: '/workers'
    }
  ];

  readonly activeSlide = signal(0);
  readonly activeTab = signal<HeroTab>('gather');
  readonly searchQuery = signal('');
  readonly searchOpen = signal(false);
  readonly activeResult = signal(0);
  readonly selectedPreachingGroup = signal<(typeof PREACHING_GROUPS)[number]>('All');
  readonly selectedShopFilter = signal<(typeof this.shopFilters)[number]>('All');
  readonly photoIndices = signal<Record<string, number>>({});
  readonly failedProducts = signal<Set<string>>(new Set());

  private slideTimer: ReturnType<typeof setInterval> | null = null;
  private blurTimer: ReturnType<typeof setTimeout> | null = null;

  formatDate = formatPostDate;

  readonly currentPlaceholder = computed(() => {
    const fr = this.state.isFrench();
    switch (this.activeTab()) {
      case 'gather':
        return fr ? 'Rechercher Carols, Dimanche, Vision Monday ou Camp…' : 'Search Carols At Night, Sunday service, Vision Monday, or Camp…';
      case 'preachings':
        return fr ? 'Rechercher parmi 231 prédications, 19 séries, 17 audios…' : 'Search 231 posts, 19 categories, or 17 audio exhortations…';
      case 'shop':
        return fr ? 'Rechercher parmi 48 articles : hoodie, tee, billet, Anchored…' : 'Search 48 items: hoodies, tees, tickets, Anchored 2026…';
      default:
        return fr ? 'Rechercher sur BRAAM Family…' : 'Search preachings, services, testimonies, or shop…';
    }
  });

  readonly searchResults = computed<SearchItem[]>(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const tab = this.activeTab();
    const pool = this.searchIndex().filter(item => {
      if (q) return true;
      if (tab === 'gather') return ['Event', 'Schedule', 'Camp', 'Register', 'Contact', 'About'].includes(item.badge);
      if (tab === 'preachings') return ['Preachings', 'Post', 'Series', 'Audio', 'Teaching', 'Stories'].includes(item.badge);
      if (tab === 'shop') return item.badge === 'Shop' || item.badge === 'Event';
      return true;
    });
    if (!q) return pool.slice(0, 6);
    const terms = q.split(/\s+/).filter(Boolean);
    return pool
      .filter(item => terms.every(t => `${item.title} ${item.subtitle} ${item.badge} ${item.keywords}`.toLowerCase().includes(t)))
      .slice(0, 8);
  });

  readonly filteredCategories = computed(() => {
    const g = this.selectedPreachingGroup();
    return g === 'All' ? PREACHING_CATEGORIES : PREACHING_CATEGORIES.filter(c => c.group === g);
  });

  readonly featuredProducts = computed<Product[]>(() => {
    const f = this.selectedShopFilter();
    const list = f === 'All' ? HOMEPAGE_PRODUCTS : HOMEPAGE_PRODUCTS.filter(p => p.category === f);
    return list.slice(0, 12);
  });

  ngOnInit() {
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      this.slideTimer = setInterval(() => {
        this.activeSlide.update(i => (i + 1) % this.heroSlides.length);
      }, 6500);
    }
    this.destroyRef.onDestroy(() => {
      if (this.slideTimer) clearInterval(this.slideTimer);
      if (this.blurTimer) clearTimeout(this.blurTimer);
    });
  }

  private async ensureArchiveIndex() {
    if (this.archiveLoaded) return;
    this.archiveLoaded = true;
    try {
      const mod = await import('./braam-archive');
      const existing = this.searchIndex();
      const seenIds = new Set(existing.map(i => i.id));
      const seenPostRoutes = new Set(existing.map(i => i.route).filter((r): r is string => !!r && r.startsWith('/post/')));
      this.searchIndex.set([
        ...existing,
        ...mod.buildArchiveSearchItems().filter(i => {
          if (seenIds.has(i.id)) return false;
          if (i.route && i.route.startsWith('/post/') && seenPostRoutes.has(i.route)) return false;
          return true;
        })
      ]);
    } catch {
      this.archiveLoaded = false;
    }
  }

  onSearchFocus() {
    this.searchOpen.set(true);
    void this.ensureArchiveIndex();
  }

  onSearchInput(val: string) {
    this.searchQuery.set(val);
    this.activeResult.set(0);
    this.searchOpen.set(true);
    void this.ensureArchiveIndex();
  }

  goToSlide(index: number) {
    this.activeSlide.set(index);
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.slideTimer && !reduced) {
      clearInterval(this.slideTimer);
      this.slideTimer = setInterval(() => {
        this.activeSlide.update(i => (i + 1) % this.heroSlides.length);
      }, 6500);
    }
  }

  setHeroTab(tab: HeroTab) {
    this.activeTab.set(tab);
    this.activeResult.set(0);
  }

  scheduleCloseSearch() {
    this.blurTimer = setTimeout(() => this.searchOpen.set(false), 160);
  }

  onSearchKeydown(event: KeyboardEvent) {
    const list = this.searchResults();
    if (event.key === 'Escape') {
      this.searchOpen.set(false);
      return;
    }
    if (!list.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.searchOpen.set(true);
      this.activeResult.update(i => (i + 1) % list.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeResult.update(i => (i - 1 + list.length) % list.length);
    } else if (event.key === 'Enter' && this.searchOpen() && this.searchQuery().trim()) {
      event.preventDefault();
      const item = list[this.activeResult()] ?? list[0];
      if (item) this.pickSearchItem(item);
    }
  }

  submitHeroSearch() {
    const q = this.searchQuery().trim();
    if (q) {
      const first = this.searchResults()[this.activeResult()] ?? this.searchResults()[0];
      if (first) {
        this.pickSearchItem(first);
        return;
      }
    }
    this.searchOpen.set(false);
    const dest = this.activeTab() === 'preachings' ? '/preachings' : this.activeTab() === 'shop' ? '/shop' : '/schedule';
    void this.router.navigateByUrl(dest);
  }

  pickSearchItem(item: SearchItem) {
    this.searchOpen.set(false);
    if (item.route) {
      void this.router.navigate([item.route], { queryParams: item.queryParams });
    } else if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    }
  }

  scrollTrack(track: HTMLElement | undefined, dir: number) {
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.82, 300);
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  cardPhotoIndex(id: string): number {
    return this.photoIndices()[id] ?? 0;
  }

  currentCardPhoto(card: HighlightCard): string {
    return card.photos[this.cardPhotoIndex(card.id)] ?? card.photos[0];
  }

  stepCardPhoto(card: HighlightCard, delta: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    const len = card.photos.length;
    const next = (this.cardPhotoIndex(card.id) + delta + len) % len;
    this.photoIndices.update(map => ({ ...map, [card.id]: next }));
  }

  onFallbackImg(event: Event, fallback: string) {
    const img = event.target as HTMLImageElement;
    if (img.dataset['fb']) return;
    img.dataset['fb'] = '1';
    img.src = fallback;
  }

  markProductFailed(id: string) {
    this.failedProducts.update(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }
}
