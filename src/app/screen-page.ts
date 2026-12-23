import { Component, DestroyRef, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ARCHIVE_STATS,
  AudioExhortation,
  BraamPost,
  CHURCH_INFO,
  FIVE_PS,
  LIVE_MEDIA,
  MEET_WALK_BECOME,
  OFFICIAL_DAY1_IMAGE,
  OFFICIAL_DAY1_PDF,
  OFFICIAL_DAY1_URL,
  PREACHING_CATEGORIES,
  PREACHING_GROUPS,
  Product,
  REAL_CHURCH_PHOTOS,
  SOCIAL_LINKS,
  SPECIAL_EVENTS,
  TESTIMONIES,
  WEEKLY_EVENTS,
  WP_SITE,
  formatPostDate
} from './braam-data';
import {
  ALL_POSTS,
  ALL_PRODUCTS,
  AUDIO_EXHORTATIONS,
  OFFICIAL_VIDEOS,
  PDF_LIBRARY,
  POST_GALLERY_PATHS,
  SHOP_FILTERS
} from './braam-archive';
import { SiteStateService } from './site-state.service';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { CrestaMapComponent } from './cresta-map.component';

declare global {
  interface Window {
    BRAAM_CONFIG?: {
      yocoCheckoutEndpoint?: string;
      yocoPaymentLinks?: Record<number, string>;
    };
  }
}

@Component({
  selector: 'app-screen-page',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, FormsModule, RouterLink, IconComponent, RevealDirective, CrestaMapComponent],
  template: `
  <main class="screen-page">
    @switch (pageKey) {

      <!-- ABOUT -->
      @case ('about') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">{{ state.isFrench() ? 'Accueil' : 'Home' }}</a><span>/</span><span>{{ state.isFrench() ? 'À propos' : 'About Us' }}</span></nav>
            <span class="kicker-tag">{{ state.isFrench() ? 'À PROPOS · ROMAINS 12:2' : 'ABOUT US · ROMANS 12:2' }}</span>
            <h1>{{ state.isFrench() ? 'Notre histoire, notre famille' : 'Our Story, Our Family' }}</h1>
            <p class="masthead-lead">{{ state.isFrench()
              ? 'Née d’un groupe de prière en 2009 à Johannesburg sous l’impulsion du Pasteur Elie Hamuli, BRAAM Family Church est devenue une église mondiale en 2023.'
              : 'Born from a prayer group in 2009 in Johannesburg under Lead Pastor Elie Hamuli, BRAAM Family Church evolved into a vibrant global church in 2023.' }}</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container split-2">
            <div class="prose-col">
              <span class="kicker-tag">{{ state.isFrench() ? 'NOS ORIGINES' : 'HOW IT ALL BEGAN' }}</span>
              <h2>{{ state.isFrench() ? 'D’un groupe de prière à une église mondiale' : 'How It All Began' }}</h2>
              <p><strong>B.R.A.A.M.</strong> stands for <em>Believers with a Renewed And Awakened Mindset</em> (Romans 12:2). Founded in 2009 in Johannesburg, South Africa, from the godly burden of Lead Pastor <strong>{{ church.founder }}</strong> — with the unwavering support of destiny helper, mentor, and friend <strong>{{ church.foundingMentor }}</strong> (head of Free State JTL Ministries) — BRAAM Family began as a prayer group and grew into a global church in 2023.</p>
              <p>We are a Spirit-inspired movement, church, spiritual academy, mentorship space, and place of social orientation — welcoming all ages, backgrounds, and nationalities.</p>
              <p>Today BRAAM Family gathers every <strong>Sunday (Dominical Service) from 10:00 AM to 12:30 PM</strong> and every <strong>Monday (Vision Monday) from 6:00 PM to 8:30 PM</strong> at {{ church.shortAddress }}, Johannesburg.</p>
              <div class="btn-row">
                <a routerLink="/vision" class="btn btn-primary">{{ state.isFrench() ? 'Vision & Mission' : 'Vision & Mission' }} <app-icon name="arrow-right" [size]="16" /></a>
                <a routerLink="/organigram" class="btn btn-outline">{{ state.isFrench() ? 'Organigramme (56p)' : 'Organigram (56p PDF)' }}</a>
              </div>
            </div>
            <div class="photo-mosaic">
              <img class="mosaic-main" [src]="photos[0].src" [alt]="photos[0].alt">
              <img [src]="photos[1].src" [alt]="photos[1].alt" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
              <img [src]="photos[2].src" [alt]="photos[2].alt" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
            </div>
          </div>
        </section>

        <section class="quote-band" appReveal>
          <div class="container">
            <blockquote>“A fire of fellowship. A revolution of the expressive love of God. <span>A threat to the world of darkness.</span>”</blockquote>
            <small class="quote-ref">ROMANS 12:2 · B.R.A.A.M. FAMILY</small>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="section-head">
              <div>
                <span class="kicker-tag">{{ state.isFrench() ? 'VIE DE L’ÉGLISE' : 'AUTHENTIC CHURCH LIFE' }}</span>
                <h2>{{ state.isFrench() ? 'Une place pour chacun' : 'Everyone Is Welcome' }}</h2>
                <p>Students, professionals, married couples, and single individuals from every nationality — united in Jesus Christ.</p>
              </div>
              <a routerLink="/schedule" class="btn btn-outline btn-sm">{{ state.isFrench() ? 'Voir nos horaires' : 'Find Us This Week' }}</a>
            </div>
            <div class="church-mosaic-10">
              @for (ph of photos; track ph.src; let i = $index) {
                <figure class="mosaic-tile" [class.mosaic-wide]="i === 0 || i === 5">
                  <img [src]="ph.src" [alt]="ph.alt" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                </figure>
              }
            </div>
          </div>
        </section>

        <section class="cta-band" appReveal>
          <div class="container">
            <h2>Ready to Learn More?</h2>
            <p>Explore our 2026 theme, vision and mission, or get in touch with us directly — we would love to hear from you.</p>
            <div class="btn-row btn-row-center">
              <a routerLink="/vision" class="btn btn-primary">Vision &amp; Mission <app-icon name="arrow-right" [size]="16" /></a>
              <a routerLink="/contact" class="btn btn-outline">Contact Us</a>
            </div>
          </div>
        </section>
      }

      <!-- VISION & MISSION -->
      @case ('vision') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Vision &amp; Mission</span></nav>
            <span class="kicker-tag">2026 THEME · {{ church.theme2026 | uppercase }}</span>
            <h1>Vision &amp; Mission</h1>
            <p class="masthead-lead">Our vision is to spread the Kingdom of God globally through connection and outreach — empowering individuals and communities to fulfill their divine purpose.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="theme-hero-grid">
              <article class="surface-card theme-video-card">
                <div class="video-frame">
                  <video controls preload="metadata" playsinline [poster]="media.theme2026Banner">
                    <source [src]="media.theme2026Video" type="video/mp4">
                  </video>
                </div>
                <div class="theme-video-copy">
                  <span class="kicker-tag">OFFICIAL 2026 VIDEO</span>
                  <h2>{{ church.theme2026 }}</h2>
                  <p>Official 2026 launch video published on braamfamily.co.za. Watch above or open the companion theme artwork and Workers Teaching below.</p>
                  <a class="btn btn-outline btn-sm" [href]="media.theme2026Video" target="_blank" rel="noopener noreferrer">
                    <app-icon name="download" [size]="14" /> Open MP4 directly
                  </a>
                </div>
              </article>

              <article class="surface-card theme-poster-card">
                <img [src]="media.theme2026Banner" alt="2026 Theme — The Year of Establishment" (error)="onImgError($event, media.gatheringHeroLocal)">
                <img [src]="media.theme2026BannerAlt" alt="2026 Theme — Establishment artwork" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
              </article>
            </div>
          </div>
        </section>

        <section class="section section-tinted" appReveal>
          <div class="container">
            <div class="section-head">
              <div>
                <span class="kicker-tag">OUR MISSION IN PRACTICE</span>
                <h2>The Five Ps</h2>
                <p>Resting on the finished work of the Cross, BRAAM Family’s mission empowers believers with five essentials.</p>
              </div>
            </div>
            <div class="five-p-grid">
              @for (item of fivePs; track item.num) {
                <article class="surface-card num-card">
                  <span class="num-pill">{{ item.num }}</span>
                  <h3>{{ state.isFrench() ? item.titleFr : item.title }}</h3>
                  <p>{{ state.isFrench() ? item.descFr : item.desc }}</p>
                </article>
              }
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="section-head">
              <div>
                <span class="kicker-tag">OUR APPROACH · PROVERBS 13:20A</span>
                <h2>Meet. Walk. Become.</h2>
                <p>“Walk with the wise and become wise.” — A simple path for connection, growth, wisdom, and maturity.</p>
              </div>
            </div>
            <div class="grid-3 mb-48">
              @for (step of meetWalkBecome; track step.num) {
                <article class="surface-card num-card">
                  <span class="num-pill num-pill-soft">{{ step.num }}</span>
                  <h3>{{ state.isFrench() ? step.titleFr : step.title }}</h3>
                  <p>{{ state.isFrench() ? step.descFr : step.desc }}</p>
                </article>
              }
            </div>

            <article class="feature-banner-card">
              <div class="feature-banner-media">
                <img [src]="day1Image" alt="Day 1 – Vision and Mission" (error)="onImgError($event, media.gatheringHeroLocal)">
              </div>
              <div class="feature-banner-copy">
                <span class="kicker-tag">WORKERS TEACHING · JANUARY 6, 2026</span>
                <h2>Day 1 – Vision &amp; Mission</h2>
                <p>Read the official Workers Teaching post and download the PDF presentation from braamfamily.co.za.</p>
                <div class="btn-row">
                  <a class="btn btn-primary" routerLink="/workers">Open Workers Teaching <app-icon name="arrow-right" [size]="15" /></a>
                  <a class="btn btn-outline" [href]="day1Pdf" target="_blank" rel="noopener noreferrer"><app-icon name="download" [size]="15" /> Download PDF</a>
                </div>
              </div>
            </article>
          </div>
        </section>
      }

      <!-- ORGANIGRAM -->
      @case ('organigram') {
        <section class="page-masthead">
          <div class="container masthead-split">
            <div>
              <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Organigram</span></nav>
              <span class="kicker-tag">HOW WE ARE STRUCTURED · {{ stats.organigramPages }} PAGES</span>
              <h1>BRAAM Family Organigram</h1>
              <p class="masthead-lead">Official {{ stats.organigramPages }}-page presentation embedded directly from braamfamily.co.za. Leadership, teams, and ministry roles are maintained there.</p>
            </div>
            <div class="masthead-actions">
              <a class="btn btn-primary" [href]="media.organigramPdf" target="_blank" rel="noopener noreferrer">
                <app-icon name="download" [size]="15" /> Download PDF
              </a>
              <a class="btn btn-outline" [href]="wpSite + '/braam-family-organigram/'" target="_blank" rel="noopener noreferrer">
                Official page <app-icon name="arrow-up-right" [size]="15" />
              </a>
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="pdf-viewer-shell">
              <iframe class="pdf-embed-frame pdf-embed-tall" [src]="safeOrganigramPdf" title="BRAAM Family Official 56-page Organigram PDF"></iframe>
            </div>
            <p class="helper-note mt-16">
              <app-icon name="file-text" [size]="14" />
              <span>If your browser blocks inline PDF viewing, use <a [href]="media.organigramPdf" target="_blank" rel="noopener noreferrer">Download PDF</a> or open the <a [href]="wpSite + '/braam-family-organigram/'" target="_blank" rel="noopener noreferrer">official organigram page</a>.</span>
            </p>
          </div>
        </section>
      }

      <!-- SCHEDULE -->
      @case ('schedule') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">{{ state.isFrench() ? 'Accueil' : 'Home' }}</a><span>/</span><span>{{ state.isFrench() ? 'Horaires' : 'Schedule' }}</span></nav>
            <span class="kicker-tag">{{ state.isFrench() ? 'PROGRAMME & ÉVÉNEMENTS' : 'PROGRAMME & SPECIAL EVENTS' }}</span>
            <h1>{{ state.isFrench() ? 'Calendrier des cultes' : 'Schedule & Events' }}</h1>
            <p class="masthead-lead">Special 2026 events and weekly worship gatherings listed on braamfamily.co.za.</p>
          </div>
        </section>

        <section class="section section-tinted" appReveal>
          <div class="container">
            <div class="section-head">
              <div>
                <span class="kicker-tag">SPECIAL EVENTS · 2026</span>
                <h2>Featured Gatherings</h2>
              </div>
            </div>
            <div class="season-grid">
              @for (se of specialEvents; track se.id) {
                <article class="season-banner-card">
                  <div class="season-banner-media">
                    <img [src]="se.image" [alt]="se.title" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                    <span class="media-badge">{{ se.status === 'upcoming' ? (state.isFrench() ? se.badgeFr : se.badge) : 'Concluded · 2026' }}</span>
                  </div>
                  <div class="season-banner-copy">
                    <span class="kicker-tag">{{ se.dateLabel }} · {{ se.timeLabel }}</span>
                    <h3>{{ se.title }} — {{ se.priceLabel }}</h3>
                    <p>{{ state.isFrench() ? se.summaryFr : se.summary }}</p>
                    <small class="muted-txt">{{ se.venue }}</small>
                    <div class="btn-row mt-12">
                      <a class="btn btn-primary btn-sm" [routerLink]="se.route">
                        {{ se.status === 'upcoming' ? 'Carols Tickets (R250)' : 'View 2026 Camp Page' }}
                      </a>
                      <a class="btn btn-outline btn-sm" [href]="se.officialUrl" target="_blank" rel="noopener noreferrer">
                        Official page <app-icon name="arrow-up-right" [size]="14" />
                      </a>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="toolbar-row">
              <div class="pill-rail">
                @for (f of scheduleFilters; track f) {
                  <button type="button" class="filter-pill" [class.is-active]="scheduleFilter === f" (click)="scheduleFilter = f">{{ f }}</button>
                }
              </div>
              <div class="segmented-switch">
                <button type="button" [class.is-active]="scheduleView === 'Week'" (click)="scheduleView = 'Week'">
                  <app-icon name="grid" [size]="15" /> Week
                </button>
                <button type="button" [class.is-active]="scheduleView === 'List'" (click)="scheduleView = 'List'">
                  <app-icon name="list" [size]="15" /> All Week
                </button>
              </div>
            </div>

            @if (scheduleView === 'Week') {
              <div class="week-strip">
                @for (d of weekDays; track d) {
                  <button type="button" class="day-tile"
                          [class.is-selected]="selectedDay === d"
                          [class.is-today]="isToday(d)"
                          [attr.aria-pressed]="selectedDay === d"
                          (click)="selectScheduleDay(d)">
                    <span class="day-name">{{ d.slice(0, 3) }}</span>
                    <strong class="day-num">{{ dateForDay(d) }}</strong>
                    <span class="day-dot" [class.has-event]="countForDay(d) > 0"></span>
                    <small>{{ countForDay(d) > 0 ? countForDay(d) + ' service' : '—' }}</small>
                  </button>
                }
              </div>
            }

            <div class="schedule-subhead">
              <h2>{{ scheduleView === 'Week' ? selectedDay : 'All Weekly Gatherings' }}</h2>
              <span>
                @if (scheduleView === 'Week') { {{ selectedDate | date:'d MMM yyyy' }} · }
                {{ filteredEvents.length }} {{ filteredEvents.length === 1 ? 'event' : 'events' }}
              </span>
            </div>

            <div class="event-list">
              @for (ev of filteredEvents; track ev.id) {
                <article class="event-card">
                  <div class="event-thumb">
                    <img [src]="ev.image" [alt]="ev.title" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                  </div>
                  <div class="event-time-col">
                    <span class="event-day-pill">{{ ev.day }}</span>
                    <strong>{{ ev.time }}</strong>
                    <small>until {{ ev.end }}</small>
                  </div>
                  <div class="event-content">
                    <div class="event-badges">
                      <span class="kpi-chip chip-orange">{{ ev.kind }}</span>
                      <span class="kpi-chip chip-neutral">{{ ev.frequency }}</span>
                    </div>
                    <h3>{{ ev.title }}</h3>
                    <p>{{ ev.desc }}</p>
                    <div class="event-loc">
                      <app-icon name="map-pin" [size]="15" />
                      <span>{{ ev.place }}</span>
                    </div>
                  </div>
                  <div class="event-cta-col">
                    <a routerLink="/join" class="btn btn-primary btn-sm">Plan Visit</a>
                    <a [href]="church.mapsUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                      Directions <app-icon name="arrow-up-right" [size]="13" />
                    </a>
                  </div>
                </article>
              } @empty {
                <div class="empty-card">
                  <app-icon name="calendar" [size]="28" />
                  <h3>No gathering listed on {{ selectedDay }}</h3>
                  <p>Weekly published services take place on Sunday (10:00) and Monday (18:00).</p>
                  <div class="btn-row btn-row-center">
                    <button type="button" class="btn btn-primary btn-sm" (click)="selectScheduleDay('Sunday')">Jump to Sunday (10:00)</button>
                    <button type="button" class="btn btn-outline btn-sm" (click)="selectScheduleDay('Monday')">Jump to Monday (18:00)</button>
                    <button type="button" class="btn btn-ghost btn-sm" (click)="scheduleView = 'List'">View all week</button>
                  </div>
                </div>
              }
            </div>
          </div>
        </section>
      }

      <!-- CAMP – ANCHORED 2026 -->
      @case ('camp') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Camp – Anchored</span></nav>
            <span class="kicker-tag">SPRING CAMP 2026 · CONCLUDED (1–4 SEP 2026)</span>
            <h1>BRAAM Family Spring Camp 2026 – Anchored</h1>
            <p class="masthead-lead">Tuesday, 1 September – Friday, 4 September 2026. As published on braamfamily.co.za/camp/ — this 2026 camp has passed; check the official site for future camp announcements.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container split-2">
            <div class="prose-col">
              <div class="notice-strip">Note: Spring Camp 2026 took place on <strong>1–4 September 2026</strong>. Details, official ticket links, and the 14-field registration form below reflect the published 2026 camp page.</div>
              <span class="kicker-tag">PHILIPPIANS 4:4 · DIVINE ENCOUNTERS &amp; JOY</span>
              <h2>Anchored in Christ</h2>
              <p>Experience God-appointed moments of divine encounters, breakthroughs, and unforgettable fun times together as one family (Philippians 4:4).</p>

              <div class="camp-facts-grid">
                <div class="surface-card mini-kpi">
                  <small>DATES</small>
                  <strong>1–4 Sep 2026</strong>
                  <span>Tuesday to Friday</span>
                </div>
                <div class="surface-card mini-kpi">
                  <small>FULL PRICE</small>
                  <strong>R1,700</strong>
                  <span>Accommodation, meals, transport &amp; t-shirt</span>
                </div>
                <div class="surface-card mini-kpi">
                  <small>DEPOSIT (NON-REFUNDABLE)</small>
                  <strong>R400</strong>
                  <span>Due Mon 29 March 2026</span>
                </div>
                <div class="surface-card mini-kpi">
                  <small>FULL PAYMENT DEADLINE</small>
                  <strong>7 Aug 2026</strong>
                  <span>Monday 7th August 2026</span>
                </div>
              </div>

              <div class="btn-row mt-16">
                <a class="btn btn-primary btn-sm" [href]="wpSite + '/?add-to-cart=5890'" target="_blank" rel="noopener noreferrer">Deposit · R400 <app-icon name="arrow-up-right" [size]="13" /></a>
                <a class="btn btn-outline btn-sm" [href]="wpSite + '/?add-to-cart=5891'" target="_blank" rel="noopener noreferrer">Full Ticket · R1,700 <app-icon name="arrow-up-right" [size]="13" /></a>
                <a class="btn btn-outline btn-sm" [href]="wpSite + '/?add-to-cart=5892'" target="_blank" rel="noopener noreferrer">Installment <app-icon name="arrow-up-right" [size]="13" /></a>
                <a class="btn btn-ghost btn-sm" routerLink="/shop" [queryParams]="{ filter: 'Anchored Camp 2026' }">Anchored Merch →</a>
              </div>
            </div>

            <div class="camp-poster-col">
              <img class="camp-poster-img" [src]="media.camp2026Poster" alt="Spring Camp 2026 – Anchored poster" (error)="onImgError($event, media.gatheringHeroLocal)">
              <div class="camp-photo-strip">
                @for (cp of media.campPhotos; track cp; let i = $index) {
                  <img [src]="cp" [alt]="'BRAAM Family camp memory ' + (i + 1)" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                }
              </div>
            </div>
          </div>
        </section>

        <section class="section section-tinted" appReveal>
          <div class="container donate-grid">
            <div class="stack-col">
              <article class="surface-card bank-card">
                <div class="bank-head">
                  <div>
                    <span class="kicker-tag">CAMP EFT ONLY</span>
                    <h3>Standard Bank Details</h3>
                  </div>
                  <button type="button" class="btn btn-outline btn-xs" (click)="state.copyText(church.campBank.accountNumber, 'Standard Bank account copied!')">
                    <app-icon name="copy" [size]="14" /> Copy account
                  </button>
                </div>
                <dl class="bank-list">
                  <div><dt>Bank</dt><dd>{{ church.campBank.name }}</dd></div>
                  <div><dt>Account Name</dt><dd>{{ church.campBank.accountName }}</dd></div>
                  <div><dt>Account Number</dt><dd class="mono-dd">{{ church.campBank.accountNumber }}</dd></div>
                  <div><dt>Reference</dt><dd>{{ church.campBank.reference }}</dd></div>
                </dl>
                <p class="helper-note mt-12">
                  <app-icon name="shield" [size]="14" />
                  <span>Note: Camp payments use <strong>Standard Bank</strong> (separate from general church donations, which use FNB on <a routerLink="/donate">/donate</a>).</span>
                </p>
              </article>

              <article class="surface-card">
                <img class="rounded-img mb-16" [src]="media.campValley" alt="Scenic mountain valley landscape" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                <h3>What’s Included</h3>
                <ul class="clean-list">
                  <li>Accommodation for the entire retreat</li>
                  <li>All meals throughout the camp</li>
                  <li>Return transport</li>
                  <li>Official Anchored Camp t-shirt</li>
                </ul>
                <a class="btn btn-outline btn-sm mt-12" [href]="wpSite + '/camp/'" target="_blank" rel="noopener noreferrer">
                  View official /camp/ page <app-icon name="arrow-up-right" [size]="14" />
                </a>
              </article>
            </div>

            <article class="surface-card form-panel">
              @if (!campSent) {
                <h2>Camp Registration Form (14 Fields)</h2>
                <p class="form-sub">Matches the official form on braamfamily.co.za/camp/. Submitting prepares an email draft to {{ church.email }} (attach proof of payment in your email client).</p>
                <form (ngSubmit)="submitCampForm()" class="form-stack">
                  <div class="form-grid-2">
                    <label class="field"><span>1. First Name *</span><input name="cFirst" [(ngModel)]="camp.firstName" required></label>
                    <label class="field"><span>2. Last Name *</span><input name="cLast" [(ngModel)]="camp.lastName" required></label>
                    <label class="field"><span>3. Street Address *</span><input name="cStreet" [(ngModel)]="camp.street" required></label>
                    <label class="field"><span>4. Town / City *</span><input name="cCity" [(ngModel)]="camp.city" required></label>
                    <label class="field"><span>5. Phone Number *</span><input name="cPhone" [(ngModel)]="camp.phone" required></label>
                    <label class="field"><span>6. Email Address *</span><input name="cEmail" type="email" [(ngModel)]="camp.email" required></label>
                    <label class="field"><span>7. WhatsApp Number *</span><input name="cWa" [(ngModel)]="camp.whatsapp" required></label>
                    <label class="field"><span>8. HT Number (optional)</span><input name="cHt" [(ngModel)]="camp.htNumber" placeholder="Optional"></label>
                  </div>
                  <label class="field"><span>9. Medical Conditions / Food Allergies (optional)</span><input name="cMed" [(ngModel)]="camp.medical" placeholder="None / specify"></label>
                  <div class="form-grid-2">
                    <label class="field"><span>10. T-shirt Size *</span>
                      <select name="cSize" [(ngModel)]="camp.shirtSize" required>
                        <option value="">Select size</option>
                        <option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
                      </select>
                    </label>
                    <label class="field"><span>11. Baptism During Camp? *</span>
                      <select name="cBaptism" [(ngModel)]="camp.baptism" required>
                        <option value="">Select</option>
                        <option>Yes</option><option>No</option><option>Already baptized</option><option>Would like to learn more</option>
                      </select>
                    </label>
                    <label class="field"><span>12. Next of Kin Name *</span><input name="cNokName" [(ngModel)]="camp.nokName" required></label>
                    <label class="field"><span>13. Next of Kin Phone *</span><input name="cNokPhone" [(ngModel)]="camp.nokPhone" required></label>
                  </div>
                  <label class="field"><span>14. Proof of Payment Upload (reference file)</span><input type="file" accept="image/*,.pdf" (change)="onCampFileChange($event)"></label>
                  <button type="submit" class="btn btn-primary btn-full btn-lg">Prepare Registration Email <app-icon name="arrow-up-right" [size]="15" /></button>
                </form>
              } @else {
                <div class="success-box">
                  <span class="success-circle"><app-icon name="check" [size]="28" /></span>
                  <h2>Registration draft prepared</h2>
                  <p>Your email client should open addressed to <strong>{{ church.email }}</strong>. Remember to attach your proof of payment@if (camp.proofFileName) { ({{ camp.proofFileName }})} before sending.</p>
                  <button type="button" class="btn btn-outline" (click)="campSent = false">Edit registration</button>
                </div>
              }
            </article>
          </div>
        </section>
      }

      <!-- PREACHINGS ARCHIVE (ALL 231 POSTS + 19 CATEGORIES + 92 PDFS) -->
      @case ('preachings') {
        <section class="page-masthead">
          <div class="container masthead-split">
            <div>
              <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Preachings</span></nav>
              <span class="kicker-tag">COMPLETE ARCHIVE · 2019–2026</span>
              <h1>Preachings &amp; Teachings ({{ stats.posts }})</h1>
              <p class="masthead-lead">All {{ stats.posts }} published posts, {{ stats.categories }} categories, and {{ stats.pdfDownloads }} downloadable PDFs from braamfamily.co.za.</p>
            </div>
            <div class="masthead-actions">
              <a routerLink="/audio" class="btn btn-outline btn-sm"><app-icon name="headphones" [size]="14" /> Audio (17)</a>
              <a routerLink="/quotes" class="btn btn-outline btn-sm"><app-icon name="quote" [size]="14" /> Quotes (29)</a>
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="toolbar-row">
              <div class="inline-search">
                <app-icon name="search" [size]="17" />
                <input type="search" [(ngModel)]="preachingSearch" (ngModelChange)="postPage = 1" placeholder="Search 231 posts by title, speaker, or topic…">
              </div>

              <div class="archive-select-row">
                <label class="sr-only" for="cat-select">Filter category</label>
                <select id="cat-select" class="select-pill" [(ngModel)]="selectedCategorySlug" (ngModelChange)="postPage = 1">
                  <option value="">All 19 categories ({{ stats.posts }})</option>
                  @for (c of preachingCategories; track c.id) {
                    <option [value]="c.slug">{{ c.name }} ({{ c.count }})</option>
                  }
                </select>

                <button type="button" class="filter-pill" [class.is-active]="pdfOnly" (click)="pdfOnly = !pdfOnly; postPage = 1">
                  <app-icon name="file-text" [size]="13" /> PDF only
                </button>
              </div>
            </div>

            <div class="pill-rail mb-16" role="tablist" aria-label="Filter by year">
              @for (yr of postYears; track yr) {
                <button type="button" class="filter-pill" [class.is-active]="selectedYear === yr" (click)="selectedYear = yr; postPage = 1">
                  {{ yr }}
                </button>
              }
            </div>

            <div class="archive-tabs-row">
              <p class="result-count">
                Showing <strong>{{ filteredPosts.length }}</strong> of {{ stats.posts }} posts
                @if (activeCategoryObj; as ac) { in <strong>{{ ac.name }}</strong> }
                @if (selectedYear !== 'All') { · {{ selectedYear }} }
                @if (pdfOnly) { · PDF only }
                @if (preachingSearch || selectedCategorySlug || selectedYear !== 'All' || pdfOnly) {
                  <button type="button" class="link-reset-btn" (click)="resetArchiveFilters()">Reset</button>
                }
              </p>
              <div class="segmented-switch">
                <button type="button" [class.is-active]="archiveTab === 'posts'" (click)="archiveTab = 'posts'">Posts ({{ filteredPosts.length }})</button>
                <button type="button" [class.is-active]="archiveTab === 'categories'" (click)="archiveTab = 'categories'">19 Categories</button>
                <button type="button" [class.is-active]="archiveTab === 'pdfs'" (click)="archiveTab = 'pdfs'">92 PDFs</button>
              </div>
            </div>

            @if (archiveTab === 'posts') {
              <div class="archive-grid">
                @for (p of pagedPosts; track p.id) {
                  <article class="post-card">
                    <div class="post-card-media">
                      <a [routerLink]="['/post', p.slug]" class="listing-photo-link" [attr.aria-label]="p.title">
                        <img [src]="p.image" [alt]="p.title" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                      </a>
                      @if (p.pdfUrl) { <span class="media-badge-pill">PDF</span> }
                      @else if (p.hasFullBody) { <span class="media-badge-pill badge-full">Full text</span> }
                      <button type="button" class="heart-btn" [class.is-saved]="state.isSaved('post-' + p.id)"
                              [attr.aria-label]="'Save ' + p.title"
                              (click)="state.toggleSaved({ id: 'post-' + p.id, title: p.title, subtitle: p.speaker + ' · ' + formatDate(p.date), image: p.image, route: '/post/' + p.slug }, $event)">
                        <app-icon name="heart" [size]="16" [filled]="state.isSaved('post-' + p.id)" />
                      </button>
                    </div>
                    <div class="post-card-body">
                      <div class="post-meta-line">
                        <span>{{ p.categoryNames[0] || 'Teaching' }}</span>
                        <span>·</span>
                        <span>{{ formatDate(p.date) }}</span>
                      </div>
                      <h3><a [routerLink]="['/post', p.slug]">{{ p.title }}</a></h3>
                      <p class="post-excerpt">{{ p.excerpt }}</p>
                      <div class="post-card-foot">
                        <span class="post-speaker">{{ p.speaker }}</span>
                        <a class="shop-ext-link" [routerLink]="['/post', p.slug]">Read <app-icon name="arrow-right" [size]="13" /></a>
                      </div>
                    </div>
                  </article>
                } @empty {
                  <div class="empty-card grid-span-all">
                    <h3>No posts match those filters</h3>
                    <button type="button" class="btn btn-outline btn-sm" (click)="resetArchiveFilters()">Show all 231 posts</button>
                  </div>
                }
              </div>

              @if (totalPostPages > 1) {
                <nav class="pagination-bar" aria-label="Archive pagination">
                  <button type="button" class="btn btn-outline btn-sm" [disabled]="postPage <= 1" (click)="setPostPage(postPage - 1)">
                    <app-icon name="chevron-left" [size]="15" /> Previous
                  </button>
                  <span class="page-indicator">Page <strong>{{ postPage }}</strong> of {{ totalPostPages }}</span>
                  <button type="button" class="btn btn-outline btn-sm" [disabled]="postPage >= totalPostPages" (click)="setPostPage(postPage + 1)">
                    Next <app-icon name="chevron-right" [size]="15" />
                  </button>
                </nav>
              }
            }

            @if (archiveTab === 'categories') {
              <div class="grid-3">
                @for (cat of preachingCategories; track cat.id) {
                  <article class="learn-card">
                    <div class="learn-media">
                      <button type="button" class="shop-media-btn" (click)="pickCategory(cat.slug)">
                        <img [src]="cat.image" [alt]="cat.name" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                      </button>
                      <span class="media-badge">{{ cat.count }} {{ cat.count === 1 ? 'post' : 'posts' }}</span>
                    </div>
                    <div class="learn-body">
                      <span class="learn-cat">{{ cat.group }}</span>
                      <h3><button type="button" class="title-btn" (click)="pickCategory(cat.slug)">{{ cat.name }}</button></h3>
                      <p>{{ state.isFrench() ? cat.summaryFr : cat.summary }}</p>
                      <span class="learn-foot">
                        <button type="button" class="link-reset-btn" (click)="pickCategory(cat.slug)">Filter posts →</button>
                      </span>
                    </div>
                  </article>
                }
              </div>
            }

            @if (archiveTab === 'pdfs') {
              <div class="pdf-grid">
                @for (doc of filteredPdfs; track doc.id) {
                  <a class="surface-card pdf-row-card" [href]="doc.url" target="_blank" rel="noopener noreferrer">
                    <span class="reader-pdf-icon"><app-icon name="file-text" [size]="18" /></span>
                    <div class="pdf-row-text">
                      <strong>{{ doc.title }}</strong>
                      <small>{{ formatDate(doc.date) }} · PDF</small>
                    </div>
                    <app-icon name="download" [size]="16" class="muted-icon" />
                  </a>
                }
              </div>
            }
          </div>
        </section>
      }

      <!-- AUDIO EXHORTATION (17 MP3s) -->
      @case ('audio') {
        <section class="page-masthead">
          <div class="container masthead-split">
            <div>
              <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Audio Exhortation</span></nav>
              <span class="kicker-tag">OFFICIAL MP3 ARCHIVE · EN &amp; FR</span>
              <h1>Audio Exhortation ({{ stats.audioExhortations }})</h1>
              <p class="masthead-lead">Stream all 17 official BRAAM Family audio exhortations (15 English, 2 Français) directly in your browser, or download for offline listening.</p>
            </div>
            <div class="masthead-actions">
              <a class="btn btn-outline btn-sm" href="https://open.spotify.com/show/4o9YuutAp0sVEt1dogYevS?si=4a4c0bcd6ddb4928" target="_blank" rel="noopener noreferrer">
                <app-icon name="spotify" [size]="15" /> Spotify Podcast
              </a>
              <a class="btn btn-outline btn-sm" [href]="wpSite + '/audio-exhortation/'" target="_blank" rel="noopener noreferrer">
                Official page <app-icon name="arrow-up-right" [size]="14" />
              </a>
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="audio-hero-strip surface-card">
              <img [src]="media.audioPagePhoto" alt="BRAAM Family Audio Exhortation" class="audio-banner-img" loading="lazy" (error)="onImgError($event, media.audioCoverPhoto)">
              <div class="audio-hero-copy">
                <span class="kicker-tag">2020 – 2021 ARCHIVE</span>
                <h2>Listen to the Word Anywhere</h2>
                <p>Every MP3 hosted on braamfamily.co.za/audio-exhortation/ — 15 English exhortations and 2 French exhortations, plus our ongoing Spotify podcast.</p>
                <div class="btn-row">
                  <button type="button" class="btn btn-primary btn-sm" (click)="playAudio(audioList[0])">
                    <app-icon name="play" [size]="14" /> Play latest
                  </button>
                  <a class="btn btn-outline btn-sm" href="https://open.spotify.com/show/4o9YuutAp0sVEt1dogYevS?si=4a4c0bcd6ddb4928" target="_blank" rel="noopener noreferrer">
                    <app-icon name="spotify" [size]="14" /> Open Spotify
                  </a>
                </div>
              </div>
              <img [src]="media.audioCoverPhoto" alt="The Power of Testimony audio artwork" class="audio-cover-thumb" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
            </div>

            @if (activeAudio; as track) {
              <div class="audio-player-dock surface-card">
                <div class="audio-dock-meta">
                  <span class="reader-pdf-icon"><app-icon name="headphones" [size]="20" /></span>
                  <div>
                    <small>NOW PLAYING · {{ track.lang }} · {{ track.date }}</small>
                    <strong>{{ track.title }}</strong>
                  </div>
                </div>
                <audio #audioPlayer controls preload="none" [src]="track.url" class="audio-el"></audio>
              </div>
            }

            <div class="toolbar-row">
              <div class="inline-search">
                <app-icon name="search" [size]="17" />
                <input type="search" [(ngModel)]="audioSearch" placeholder="Filter 17 audio exhortations…">
              </div>
              <div class="pill-rail">
                @for (lang of audioLangs; track lang) {
                  <button type="button" class="filter-pill" [class.is-active]="audioLang === lang" (click)="audioLang = lang">
                    {{ lang === 'All' ? 'All (17)' : lang === 'EN' ? 'English (15)' : 'Français (2)' }}
                  </button>
                }
              </div>
            </div>

            <div class="audio-list">
              @for (a of visibleAudio; track a.id; let i = $index) {
                <article class="surface-card audio-track-row" [class.is-playing]="activeAudio?.id === a.id">
                  <button type="button" class="audio-play-btn" (click)="playAudio(a)" [attr.aria-label]="'Play ' + a.title">
                    <app-icon name="play" [size]="16" [filled]="true" />
                  </button>
                  <div class="audio-track-info">
                    <strong>{{ a.title }}</strong>
                    <small>{{ a.date }} · MP3</small>
                  </div>
                  <span class="kpi-chip" [class.chip-blue]="a.lang === 'FR'" [class.chip-neutral]="a.lang === 'EN'">{{ a.lang }}</span>
                  <div class="audio-track-actions">
                    <button type="button" class="btn btn-outline btn-xs" (click)="playAudio(a)">
                      {{ activeAudio?.id === a.id ? 'Selected' : 'Listen' }}
                    </button>
                    <a class="icon-btn" [href]="a.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'Download ' + a.title">
                      <app-icon name="download" [size]="16" />
                    </a>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>
      }

      <!-- QUOTES GALLERY (29 POSTS) -->
      @case ('quotes') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Quotes</span></nav>
            <span class="kicker-tag">CATEGORY ARCHIVE · {{ stats.quotes }} COLLECTIONS · {{ stats.quoteSlides }} SLIDES</span>
            <h1>Quotes Gallery ({{ stats.quotes }})</h1>
            <p class="masthead-lead">All {{ stats.quotes }} official visual quote collections ({{ stats.quoteSlides }} total slides including covers) published on braamfamily.co.za. Open any collection to browse every slide in full-screen lightbox view.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="toolbar-row">
              <div class="inline-search">
                <app-icon name="search" [size]="17" />
                <input type="search" [(ngModel)]="quoteSearch" placeholder="Search quote collections…">
              </div>
              <a routerLink="/preachings" class="btn btn-outline btn-sm">Browse all 231 posts</a>
            </div>

            <div class="quote-gallery-grid">
              @for (q of visibleQuotes; track q.id) {
                <article class="post-card">
                  <div class="post-card-media quote-media">
                    <a [routerLink]="['/post', q.slug]" class="listing-photo-link" [attr.aria-label]="q.title">
                      <img [src]="q.image" [alt]="q.title" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                    </a>
                    <span class="media-badge-pill">{{ slideCount(q.id) }} slides</span>
                    <button type="button" class="heart-btn" [class.is-saved]="state.isSaved('post-' + q.id)"
                            [attr.aria-label]="'Save ' + q.title"
                            (click)="state.toggleSaved({ id: 'post-' + q.id, title: q.title, subtitle: 'Quotes · ' + formatDate(q.date), image: q.image, route: '/post/' + q.slug }, $event)">
                      <app-icon name="heart" [size]="16" [filled]="state.isSaved('post-' + q.id)" />
                    </button>
                  </div>
                  <div class="post-card-body">
                    <div class="post-meta-line">
                      <span>Quotes</span><span>·</span><span>{{ formatDate(q.date) }}</span>
                    </div>
                    <h3><a [routerLink]="['/post', q.slug]">{{ q.title }}</a></h3>
                    <div class="post-card-foot">
                      <a class="shop-ext-link" [routerLink]="['/post', q.slug]">Open gallery <app-icon name="arrow-right" [size]="13" /></a>
                      <a class="shop-ext-link" [href]="q.link" target="_blank" rel="noopener noreferrer">Source <app-icon name="arrow-up-right" [size]="12" /></a>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>
      }

      <!-- WORKERS -->
      @case ('workers') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Workers Teachings</span></nav>
            <span class="kicker-tag">EQUIPPING THE TEAM</span>
            <h1>Workers Teachings</h1>
            <p class="masthead-lead">Official training resources published for BRAAM Family ministry workers, featuring Day 1 – Vision &amp; Mission and its downloadable PDF guide.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <article class="feature-banner-card mb-24">
              <div class="feature-banner-media">
                <img [src]="day1Image" alt="Official Day 1 – Vision and Mission teaching cover" (error)="onImgError($event, media.gatheringHeroLocal)">
              </div>
              <div class="feature-banner-copy">
                <span class="kicker-tag">OFFICIAL WORKERS TEACHING · JANUARY 6, 2026</span>
                <h2>Day 1 – Vision &amp; Mission</h2>
                <p>The published Workers Teachings entry from braamfamily.co.za, including the full downloadable PDF version.</p>
                <div class="btn-row">
                  <button type="button" class="btn btn-primary" (click)="workersPdfOpen = !workersPdfOpen">
                    <app-icon name="file-text" [size]="15" /> {{ workersPdfOpen ? 'Hide PDF viewer' : 'Preview PDF inline' }}
                  </button>
                  <a class="btn btn-outline" [href]="day1Pdf" target="_blank" rel="noopener noreferrer"><app-icon name="download" [size]="15" /> Download PDF</a>
                  <a class="btn btn-ghost" [href]="day1Url" target="_blank" rel="noopener noreferrer">Official post <app-icon name="arrow-up-right" [size]="14" /></a>
                </div>
              </div>
            </article>

            @if (workersPdfOpen) {
              <div class="pdf-viewer-shell">
                <iframe class="pdf-embed-frame" [src]="safeDay1Pdf" title="Day 1 – Vision & Mission PDF"></iframe>
              </div>
            }
          </div>
        </section>

        <section class="section section-tinted" appReveal>
          <div class="container split-2">
            <div class="prose-col">
              <span class="kicker-tag">CONNECT</span>
              <h2>Interested in Serving?</h2>
              <p>Contact BRAAM Family directly or complete the member registration form to explore serving in worship, media, ushering, hospitality, intercession, youth, or outreach.</p>
              <div class="btn-row">
                <a class="btn btn-primary" routerLink="/join">Register to Serve <app-icon name="arrow-right" [size]="15" /></a>
                <a class="btn btn-outline" routerLink="/organigram">View 56p Organigram</a>
              </div>
            </div>
            <div class="media-frame">
              <img [src]="media.gatheringHeroLocal" alt="BRAAM Family gathering">
            </div>
          </div>
        </section>
      }

      <!-- BLOG & VIDEOS -->
      @case ('blog') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Blog &amp; Reflections</span></nav>
            <span class="kicker-tag">THE WORD · {{ featuredBlogPosts.length }} FULL-TEXT TEACHINGS · VIDEOS</span>
            <h1>Teachings, Reflections &amp; Videos</h1>
            <p class="masthead-lead">Read all {{ featuredBlogPosts.length }} embedded full-text teachings (plus 7 full testimonies = {{ stats.fullTextArticles }} full-text posts total, covering 100% of 2025–2026 text and 100% of 2019–2020 classic posts), and watch all 5 official MP4 videos and {{ stats.youtubeVideos }} embedded YouTube videos.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="section-head">
              <div>
                <span class="kicker-tag">VERBATIM EMBEDDED READS</span>
                <h2>Full-Text Teachings ({{ featuredBlogPosts.length }})</h2>
              </div>
              <a routerLink="/preachings" class="text-cta">All 231 posts <app-icon name="arrow-right" [size]="15" /></a>
            </div>
            <div class="archive-grid mb-48">
              @for (p of featuredBlogPosts; track p.id) {
                <a class="post-card" [routerLink]="['/post', p.slug]">
                  <div class="post-card-media">
                    <img [src]="p.image" [alt]="p.title" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                    <span class="media-badge-pill badge-full">Full text</span>
                  </div>
                  <div class="post-card-body">
                    <div class="post-meta-line">
                      <span>{{ p.categoryNames[0] || 'Teaching' }}</span><span>·</span><span>{{ formatDate(p.date) }}</span>
                    </div>
                    <h3>{{ p.title }}</h3>
                    <p class="post-excerpt">{{ p.excerpt }}</p>
                    <span class="post-speaker">{{ p.speaker }}</span>
                  </div>
                </a>
              }
            </div>

            <div class="section-head">
              <div>
                <span class="kicker-tag">OFFICIAL MP4 ARCHIVE</span>
                <h2>Official Videos ({{ videos.length }})</h2>
              </div>
            </div>
            <div class="grid-3">
              @for (v of videos; track v.id) {
                <article class="surface-card video-card">
                  <div class="video-frame">
                    <video controls preload="metadata" playsinline [poster]="v.id === 5719 ? media.theme2026Banner : media.gatheringHeroLocal">
                      <source [src]="v.url" type="video/mp4">
                    </video>
                  </div>
                  <div class="video-card-body">
                    <small>{{ v.date }}</small>
                    <h3>{{ v.title }}</h3>
                    <a class="shop-ext-link" [href]="v.url" target="_blank" rel="noopener noreferrer">Open MP4 <app-icon name="arrow-up-right" [size]="13" /></a>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>
      }

      <!-- TESTIMONIES (ALL 7 FULL VERBATIM) -->
      @case ('testimonies') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Testimonies</span></nav>
            <span class="kicker-tag">REVELATION 12:11A · ALL {{ stats.testimonies }} STORIES</span>
            <h1>Testimonies</h1>
            <p class="masthead-lead">“Only God can turn a MESS into a MESSAGE, a TEST into a TESTIMONY, a TRIAL into a TRIUMPH, a VICTIM into a VICTORY !!” — Click any testimony to read the full story.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <article class="feature-banner-card mb-48">
              <div class="feature-banner-media">
                <img [src]="media.gatheringHeroLocal" alt="BRAAM Family Cresta sanctuary testimony">
              </div>
              <div class="feature-banner-copy">
                <span class="kicker-tag">LATEST STORY · MAY 22, 2025</span>
                <h2>The Miracle Of The Move Of BRAAM Family Church To Cresta Building</h2>
                <p>Living in the area since 2005, Alleta Liebenberg prayed for years at the corner of Beyers and Weltevreden for the building to change — and rejoiced when the BRAAM Family Church sign went up.</p>
                <div class="byline-row">
                  <span class="byline-avatar">A</span>
                  <div><strong>Alleta Liebenberg</strong><small>BRAAM Family testimony</small></div>
                </div>
                <a class="btn btn-primary" routerLink="/post/alleta-liebenberg-testimony">
                  Read full testimony <app-icon name="arrow-right" [size]="15" />
                </a>
              </div>
            </article>

            <div class="grid-2">
              @for (t of testimonies; track t.id) {
                <article class="learn-card story-card">
                  <div class="learn-media story-media">
                    <a [routerLink]="['/post', t.slug]" class="listing-photo-link">
                      <img [src]="t.image" [alt]="t.name" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                    </a>
                  </div>
                  <div class="learn-body">
                    <span class="learn-cat">Official Testimony · {{ t.date }}</span>
                    <h3><a [routerLink]="['/post', t.slug]">{{ state.isFrench() ? t.titleFr : t.title }}</a></h3>
                    <p>{{ state.isFrench() ? t.textFr : t.text }}</p>
                    <div class="story-card-foot">
                      <div class="byline-row">
                        <span class="byline-avatar">{{ t.name[0] }}</span>
                        <div><strong>{{ t.name }}</strong><small>BRAAM Family</small></div>
                      </div>
                      <a class="link-inline" [routerLink]="['/post', t.slug]">Read full <app-icon name="arrow-right" [size]="14" /></a>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>

        <section class="cta-band" appReveal>
          <div class="container">
            <h2>Share Your Testimony</h2>
            <p>Your story matters. Testimonies build faith, encourage the body of Christ, and glorify God. If God has done something in your life, we want to hear it.</p>
            <div class="btn-row btn-row-center">
              <a class="btn btn-primary" routerLink="/testimony-form">
                Open Testimony Form <app-icon name="arrow-right" [size]="15" />
              </a>
              <a class="btn btn-outline" [href]="wpSite + '/testimony-form/'" target="_blank" rel="noopener noreferrer">
                Submit on braamfamily.co.za <app-icon name="arrow-up-right" [size]="15" />
              </a>
            </div>
          </div>
        </section>
      }

      <!-- DONATE -->
      @case ('donate') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">{{ state.isFrench() ? 'Accueil' : 'Home' }}</a><span>/</span><span>{{ state.isFrench() ? 'Donner' : 'Give & Partner' }}</span></nav>
            <span class="kicker-tag">{{ state.isFrench() ? 'DONNER ET SOUTENIR' : 'GIVE & PARTNER' }}</span>
            <h1>{{ state.isFrench() ? 'Semer dans le Royaume' : 'Sow Into the Kingdom' }}</h1>
            <p class="masthead-lead">“The Kingdom of God never produces an empty harvest for any seed that is sown there.”</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container donate-grid">
            <div class="stack-col">
              <article class="surface-card">
                <img class="rounded-img mb-16" [src]="media.donationsPhoto" alt="Giving to BRAAM Family" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
                <h3>{{ state.isFrench() ? 'Partenaires de la mission' : 'Partner with the ministry' }}</h3>
                <p>Giving is a practice that Jesus encouraged and engaged in. The Kingdom of God never produces an empty harvest for any seed that is sown there. Partner with BRAAM Family or make a financial contribution to support our gatherings, outreach, and ministry.</p>
                <p>Thank you for your act of love and obedience as you sow into this ministry. Be richly blessed!</p>
              </article>

              <article class="surface-card bank-card">
                <div class="bank-head">
                  <h3>{{ state.isFrench() ? 'Virement bancaire (EFT · FNB)' : 'Bank Transfer (EFT · FNB)' }}</h3>
                  <button type="button" class="btn btn-outline btn-xs" (click)="state.copyText(church.bank.accountNumber, state.isFrench() ? 'Numéro de compte copié !' : 'Account number copied!')">
                    <app-icon name="copy" [size]="14" /> {{ state.isFrench() ? 'Copier le n°' : 'Copy account' }}
                  </button>
                </div>
                <dl class="bank-list">
                  <div><dt>Bank</dt><dd>{{ church.bank.name }}</dd></div>
                  <div><dt>{{ state.isFrench() ? 'Titulaire' : 'Account Name' }}</dt><dd>{{ church.bank.accountName }}</dd></div>
                  <div><dt>{{ state.isFrench() ? 'N° de compte' : 'Account Number' }}</dt><dd class="mono-dd">{{ church.bank.accountNumber }}</dd></div>
                  <div><dt>{{ state.isFrench() ? 'Référence' : 'Reference' }}</dt><dd>{{ state.isFrench() ? church.bank.referenceFr : church.bank.reference }}</dd></div>
                </dl>
                <p class="helper-note mt-12">
                  <app-icon name="shield" [size]="14" />
                  <span>Looking for Camp EFT details? Spring Camp uses a separate <strong>Standard Bank</strong> account on <a routerLink="/camp">/camp</a>.</span>
                </p>
              </article>
            </div>

            <article class="surface-card donate-card-main">
              <div class="donate-card-head">
                <span class="spotlight-icon"><app-icon name="heart" [size]="22" /></span>
                <div>
                  <h3>{{ state.isFrench() ? 'Donner en ligne avec Yoco' : 'Give Online via Yoco' }}</h3>
                  <small>Secure · Fast · South African</small>
                </div>
              </div>
              <p>BRAAM Family uses <strong>Yoco</strong> — South Africa’s trusted payment platform — for all online giving. Select an amount below or enter your own securely on Yoco.</p>

              <label class="field-label-sm">SUGGESTED AMOUNTS</label>
              <div class="amount-grid">
                @for (amount of [50, 100, 200, 500, 1000]; track amount) {
                  <button type="button" class="amount-chip" [class.is-selected]="donationAmount === amount"
                          (click)="donationAmount = amount; demoDonationReceipt = ''">
                    R{{ amount }}
                  </button>
                }
              </div>

              <a class="btn btn-primary btn-full btn-lg" [href]="resolvedYocoLink" target="_blank" rel="noopener noreferrer">
                <app-icon name="credit-card" [size]="18" />
                <span>Continue to Yoco secure checkout</span>
                <app-icon name="arrow-up-right" [size]="16" />
              </a>
              <p class="helper-note">
                <app-icon name="shield" [size]="14" />
                <span>{{ hasConfiguredAmountLink
                  ? 'Opens the configured BRAAM Family Yoco link for R' + donationAmount + '.'
                  : 'Opens the official BRAAM Family Yoco page (pay.yoco.com/BRAAMFAMILY) — enter your gift amount there, or use the FNB bank-transfer details on the left.' }}</span>
              </p>

              <div class="demo-box">
                <div class="demo-box-head">
                  <strong>{{ state.isFrench() ? 'Don rapide (démo)' : 'Quick demo payment' }}</strong>
                  <span>{{ state.isFrench() ? 'Données test · aucun débit' : 'Test data only · no charge' }}</span>
                </div>
                <button type="button" class="btn btn-outline btn-full" (click)="quickDemoDonation()">
                  {{ state.isFrench() ? 'Simuler un don de' : 'Simulate' }} R{{ donationAmount }} {{ state.isFrench() ? 'en démo' : 'demo gift' }}
                  <app-icon name="arrow-right" [size]="15" />
                </button>
                <small>Demo payer: {{ demoPayer.name }} · test card ending {{ demoPayer.cardLast4 }}. No details are verified and no money moves.</small>
              </div>

              @if (demoDonationReceipt) {
                <div class="receipt-box" role="status">
                  <app-icon name="check" [size]="18" />
                  <div>
                    <strong>{{ state.isFrench() ? 'Don démo effectué' : 'Demo donation complete' }}</strong>
                    <span>R{{ donationAmount }} · {{ demoDonationReceipt }}</span>
                    <small>Simulated payment only. No real donation was made.</small>
                  </div>
                </div>
              }

              <blockquote class="inline-quote">
                “Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.”
                <cite>— 2 Corinthians 9:7</cite>
              </blockquote>
            </article>
          </div>
        </section>

        <section class="quote-band" appReveal>
          <div class="container">
            <blockquote>“It is more blessed to give than to receive.”</blockquote>
            <small class="quote-ref">ACTS 20:35</small>
          </div>
        </section>
      }

      <!-- SHOP (ALL 48 PRODUCTS) -->
      @case ('shop') {
        <section class="page-masthead">
          <div class="container masthead-split">
            <div>
              <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">{{ state.isFrench() ? 'Accueil' : 'Home' }}</a><span>/</span><span>{{ state.isFrench() ? 'Boutique' : 'Shop' }}</span></nav>
              <span class="kicker-tag">OFFICIAL BRAAM FAMILY STORE · {{ stats.products }} ITEMS</span>
              <h1>{{ state.isFrench() ? 'La Boutique' : 'The Shop' }} ({{ stats.products }})</h1>
              <p class="masthead-lead">All {{ stats.products }} official products and tickets from braamfamily.co.za — including Carols At Night 2026 (R250), Holy Spirit Edition, Anchored Camp 2026, 2HWTHS Edition, Quote Edition, and stationery.</p>
            </div>
            <div class="masthead-actions">
              <a class="btn btn-primary" [href]="wpSite + '/shop/'" target="_blank" rel="noopener noreferrer">
                Official Store <app-icon name="arrow-up-right" [size]="15" />
              </a>
              <button type="button" class="btn btn-outline" (click)="cartOpen = true">
                <app-icon name="shopping-bag" [size]="16" />
                <span>Demo Basket ({{ state.cartCount() }})</span>
              </button>
            </div>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container">
            <div class="toolbar-row shop-toolbar">
              <div class="inline-search">
                <app-icon name="search" [size]="17" />
                <input type="search" [(ngModel)]="shopSearch" placeholder="Search 48 items: Carols, hoodie, tee, SKU…">
              </div>

              <div class="sort-wrap">
                <label class="sr-only" for="shop-sort">Sort products</label>
                <select id="shop-sort" [(ngModel)]="shopSort" class="select-pill">
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            <div class="pill-rail mb-16">
              @for (f of productFilters; track f) {
                <button type="button" class="filter-pill" [class.is-active]="productFilter === f" (click)="productFilter = f">{{ f }}</button>
              }
            </div>

            <p class="result-count">
              {{ visibleProducts.length }} {{ visibleProducts.length === 1 ? 'item' : 'items' }} ·
              <span class="muted-txt">All in stock on braamfamily.co.za · Demo basket for preview</span>
            </p>

            <div class="product-grid">
              @for (p of visibleProducts; track p.id) {
                <article class="shop-card">
                  <div class="shop-media">
                    <button type="button" class="shop-media-btn" (click)="openProductModal(p)" [attr.aria-label]="'Inspect ' + p.name">
                      @if (!failedProducts.has(p.id)) {
                        <img [src]="p.image" [alt]="p.name" loading="lazy" (error)="markProductFailed(p.id)">
                      } @else {
                        <div class="shop-fallback">
                          <app-icon [name]="p.category === 'Tickets' ? 'ticket' : 'shopping-bag'" [size]="28" />
                          <span>{{ p.tag || p.category }}</span>
                          <small>BRAAM Family</small>
                        </div>
                      }
                    </button>
                    <span class="media-badge">{{ p.tag || p.collection }}</span>
                    @if (modalGallery(p).length > 1) {
                      <span class="media-count-pill">{{ modalGallery(p).length }} photos</span>
                    }
                    <button type="button" class="heart-btn" [class.is-saved]="state.isSaved(p.id)"
                            [attr.aria-label]="'Save ' + p.name"
                            (click)="state.toggleSaved({ id: p.id, title: p.name, subtitle: p.collection + ' · ' + (p.priceLabel || 'R' + p.price), image: failedProducts.has(p.id) ? undefined : p.image, route: '/shop' }, $event)">
                      <app-icon name="heart" [size]="17" [filled]="state.isSaved(p.id)" />
                    </button>
                  </div>
                  <div class="shop-body">
                    <div class="shop-price-row">
                      <strong>{{ p.priceLabel || ('R' + p.price) }}</strong>
                      <span>{{ p.category }}</span>
                    </div>
                    <h3><button type="button" class="title-btn" (click)="openProductModal(p)">{{ p.name }}</button></h3>
                    <div class="shop-actions">
                      <button type="button" class="btn btn-outline btn-xs" (click)="openProductModal(p)">Quick view</button>
                      <button type="button" class="btn btn-ghost btn-xs" (click)="state.addToCart(p)">+ Add</button>
                    </div>
                  </div>
                </article>
              } @empty {
                <div class="empty-card grid-span-all">
                  <h3>No products match your filter</h3>
                  <button type="button" class="btn btn-outline btn-sm" (click)="productFilter = 'All'; shopSearch = ''">Show all 48 products</button>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- Floating Cart Bar -->
        @if (state.cartCount() > 0 && !cartOpen && !checkoutStep) {
          <div class="cart-float-bar">
            <span class="cart-float-icon">
              <app-icon name="shopping-bag" [size]="20" />
              <i>{{ state.cartCount() }}</i>
            </span>
            <div class="cart-float-info">
              <strong>{{ state.cartCount() }} {{ state.cartCount() === 1 ? 'item' : 'items' }} in demo basket</strong>
              <small>{{ state.cart()[0]?.product?.name }}</small>
            </div>
            <strong class="cart-float-total">R{{ state.cartTotal() }}</strong>
            <button type="button" class="btn btn-outline btn-sm" (click)="cartOpen = true">View Basket</button>
            <button type="button" class="btn btn-primary btn-sm" (click)="startCheckout()">Checkout <app-icon name="arrow-right" [size]="14" /></button>
          </div>
        }

        <!-- Product Modal with Gallery Thumbnails -->
        @if (selectedProduct; as sp) {
          <div class="modal-backdrop" (click)="selectedProduct = null">
            <div class="detail-modal-card" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
              <button type="button" class="icon-btn modal-close" (click)="selectedProduct = null" aria-label="Close modal">
                <app-icon name="x" [size]="20" />
              </button>
              <div class="modal-product-media">
                @if (!failedProducts.has(sp.id + '-' + activeModalImage)) {
                  <img [src]="activeModalImage || sp.image" [alt]="sp.name" (error)="markProductFailed(sp.id + '-' + activeModalImage)">
                } @else {
                  <div class="shop-fallback"><app-icon name="shopping-bag" [size]="36" /><span>{{ sp.tag || sp.category }}</span></div>
                }
              </div>
              @if (modalGallery(sp).length > 1) {
                <div class="modal-gallery-thumbs">
                  @for (img of modalGallery(sp); track img; let gi = $index) {
                    <button type="button" class="gallery-thumb-btn" [class.is-active]="(activeModalImage || sp.image) === img"
                            (click)="activeModalImage = img" [attr.aria-label]="'View photo ' + (gi + 1)">
                      <img [src]="img" [alt]="sp.name + ' photo ' + (gi + 1)" loading="lazy">
                    </button>
                  }
                </div>
              }
              <span class="kicker-tag">{{ sp.collection }} · {{ sp.category }} @if (sp.sku) { · SKU {{ sp.sku }} }</span>
              <h2>{{ sp.name }}</h2>
              <strong class="modal-price">{{ sp.priceLabel || ('R' + sp.price) }}</strong>
              @if (sp.options) {
                <p class="modal-options"><strong>Options:</strong> {{ sp.options }}</p>
              }
              <p>{{ sp.desc }}</p>
              <div class="notice-strip">This site’s basket and demo payment are for preview only. For real purchases, size/color selection, and live shipping (2–5 business days), use the official store. See <a routerLink="/terms" (click)="selectedProduct = null">Terms &amp; Conditions</a> and <a routerLink="/returns" (click)="selectedProduct = null">Return Policy</a>.</div>
              <div class="btn-row">
                <button type="button" class="btn btn-primary" (click)="state.addToCart(sp); selectedProduct = null">Add to demo basket</button>
                <a class="btn btn-outline" [href]="sp.officialUrl" target="_blank" rel="noopener noreferrer">Official product <app-icon name="arrow-up-right" [size]="14" /></a>
              </div>
            </div>
          </div>
        }

        <!-- Cart Drawer -->
        @if (cartOpen) {
          <div class="drawer-backdrop" (click)="cartOpen = false">
            <aside class="saved-drawer" role="dialog" aria-modal="true" aria-label="Demo basket" (click)="$event.stopPropagation()">
              <div class="drawer-top">
                <div>
                  <h3>Demo Basket</h3>
                  <small>{{ state.cartCount() }} {{ state.cartCount() === 1 ? 'item' : 'items' }}</small>
                </div>
                <button type="button" class="icon-btn" (click)="cartOpen = false" aria-label="Close basket"><app-icon name="x" [size]="20" /></button>
              </div>
              <div class="saved-list">
                @for (line of state.cart(); track line.product.id) {
                  <div class="cart-line-row">
                    @if (!failedProducts.has(line.product.id)) {
                      <img [src]="line.product.image" [alt]="line.product.name" (error)="markProductFailed(line.product.id)">
                    } @else {
                      <div class="saved-thumb-fallback"><app-icon name="shopping-bag" [size]="18" /></div>
                    }
                    <div class="saved-info">
                      <strong class="cart-line-title">{{ line.product.name }}</strong>
                      <div class="qty-bar">
                        <button type="button" (click)="state.changeQty(line.product.id, -1)" aria-label="Decrease quantity"><app-icon name="minus" [size]="13" /></button>
                        <span>{{ line.qty }}</span>
                        <button type="button" (click)="state.changeQty(line.product.id, 1)" aria-label="Increase quantity"><app-icon name="plus" [size]="13" /></button>
                        <button type="button" class="qty-del" (click)="state.removeCartLine(line.product.id)" aria-label="Remove item"><app-icon name="trash" [size]="13" /></button>
                      </div>
                    </div>
                    <strong class="cart-line-price">R{{ line.qty * line.product.price }}</strong>
                  </div>
                } @empty {
                  <div class="saved-empty">
                    <span class="saved-empty-icon"><app-icon name="shopping-bag" [size]="26" /></span>
                    <h4>Your demo basket is empty</h4>
                    <p>Select any item from the shop to preview the basket and demo checkout flow.</p>
                  </div>
                }
              </div>
              <div class="saved-footer">
                <div class="total-line"><span>Total (ZAR)</span><strong>R{{ state.cartTotal() }}</strong></div>
                <button type="button" class="btn btn-primary btn-full" [disabled]="!state.cartCount()" (click)="startCheckout()">Proceed to Checkout <app-icon name="arrow-right" [size]="15" /></button>
                @if (state.cartCount() > 0) {
                  <button type="button" class="btn btn-ghost btn-full btn-sm" (click)="state.clearCart()">Clear basket</button>
                }
              </div>
            </aside>
          </div>
        }

        <!-- Checkout Modal (PAYMENTS.md compliant) -->
        @if (checkoutStep) {
          <div class="modal-backdrop" (click)="checkoutStep = 0">
            <section class="detail-modal-card checkout-card" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
              <button type="button" class="icon-btn modal-close" (click)="checkoutStep = 0" aria-label="Close checkout"><app-icon name="x" [size]="20" /></button>
              <div class="stepper compact-stepper">
                @for (label of ['Order', 'Details', 'Payment']; track label; let i = $index) {
                  <div class="step-node" [class.is-current]="checkoutStep === i + 1" [class.is-done]="checkoutStep > i + 1">
                    <span>@if (checkoutStep > i + 1) { <app-icon name="check" [size]="13" /> } @else { {{ i + 1 }} }</span>
                    <small>{{ label }}</small>
                  </div>
                }
              </div>

              @if (checkoutStep === 1) {
                <h2>Review Your Order</h2>
                <div class="review-list">
                  @for (line of state.cart(); track line.product.id) {
                    <div class="review-row">
                      <span>{{ line.product.name }} <small>× {{ line.qty }}</small></span>
                      <strong>R{{ line.product.price * line.qty }}</strong>
                    </div>
                  }
                </div>
                <div class="total-line"><span>Total (ZAR)</span><strong>R{{ state.cartTotal() }}</strong></div>
                <button type="button" class="btn btn-primary btn-full" (click)="checkoutStep = 2">Continue to Details <app-icon name="arrow-right" [size]="15" /></button>
                <button type="button" class="btn btn-ghost btn-full btn-sm" (click)="quickDemoOrder()">Quick demo checkout · test only →</button>
              }

              @if (checkoutStep === 2) {
                <h2>Delivery Details</h2>
                <form #deliveryForm="ngForm" (ngSubmit)="deliveryForm.valid && (checkoutStep = 3)" class="form-stack">
                  <label class="field"><span>Full Name *</span><input name="deliveryName" [(ngModel)]="delivery.name" placeholder="Your full name" required></label>
                  <div class="form-grid-2">
                    <label class="field"><span>Email Address *</span><input name="deliveryEmail" [(ngModel)]="delivery.email" type="email" placeholder="your@email.com" required></label>
                    <label class="field"><span>Phone Number *</span><input name="deliveryPhone" [(ngModel)]="delivery.phone" placeholder="+27..." required></label>
                  </div>
                  <label class="field"><span>Street Address *</span><input name="address" [(ngModel)]="delivery.address" placeholder="123 Example St" required></label>
                  <label class="field"><span>City / Area</span><input name="city" [(ngModel)]="delivery.city" placeholder="e.g. Randburg, Sandton"></label>
                  <label class="field"><span>Special Instructions (sizes, colors, invoice request)</span><textarea name="instructions" [(ngModel)]="delivery.instructions" rows="2"></textarea></label>
                  <div class="btn-row">
                    <button type="button" class="btn btn-outline" (click)="checkoutStep = 1">Back</button>
                    <button type="submit" class="btn btn-primary">Continue to Payment</button>
                  </div>
                </form>
              }

              @if (checkoutStep === 3) {
                <h2>Payment</h2>
                <div class="notice-strip">This frontend never stores card details or Yoco secrets. One-tap demo checkout uses sample data only — no real payment is taken.</div>
                @if (yocoCheckoutEndpoint) {
                  <button type="button" class="btn btn-primary btn-full mb-12" (click)="completeOrder()">Continue to secure Yoco checkout <app-icon name="arrow-up-right" [size]="15" /></button>
                } @else {
                  <div class="stack-col mb-12">
                    <a class="btn btn-outline btn-full" [href]="wpSite + '/shop/'" target="_blank" rel="noopener noreferrer">Purchase live on braamfamily.co.za <app-icon name="arrow-up-right" [size]="15" /></a>
                    <button type="button" class="btn btn-outline btn-full" (click)="prepareEftOrderEmail()">Prepare EFT order email request <app-icon name="mail" [size]="15" /></button>
                  </div>
                }
                @if (checkoutError) { <p class="error-banner" role="alert">{{ checkoutError }}</p> }
                <div class="total-line"><span>Demo order total</span><strong>R{{ state.cartTotal() }}</strong></div>
                <div class="btn-row">
                  <button type="button" class="btn btn-outline" (click)="checkoutStep = 2">Back</button>
                  <button type="button" class="btn btn-primary" (click)="quickDemoOrder()">Complete demo payment →</button>
                </div>
              }

              @if (orderReceived) {
                <div class="success-box">
                  <span class="success-circle"><app-icon name="check" [size]="28" /></span>
                  <h2>Demo Checkout Complete</h2>
                  <p>Test order simulated with sample data. No details were validated and no payment was taken. Reference: <strong>{{ demoOrderReference }}</strong>.</p>
                  <button type="button" class="btn btn-primary" (click)="checkoutStep = 0; orderReceived = false; state.clearCart(); cartOpen = false">Continue Shopping</button>
                </div>
              }
            </section>
          </div>
        }
      }

      <!-- CONTACT -->
      @case ('contact') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Contact Us</span></nav>
            <span class="kicker-tag">GET IN TOUCH</span>
            <h1>We’d Love to Hear From You</h1>
            <p class="masthead-lead">Whether you have a question, want to know more, or are ready to visit — reach out and someone from our family will get back to you.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container contact-grid">
            <div class="stack-col">
              <figure class="surface-card contact-photo-card">
                <img [src]="media.contactPhoto" alt="Contact BRAAM Family Church" loading="lazy" (error)="onImgError($event, media.gatheringHeroLocal)">
              </figure>
              <div class="contact-tiles">
                <article class="surface-card contact-tile">
                  <span class="fact-icon"><app-icon name="map-pin" [size]="18" /></span>
                  <div><small>MEETING ADDRESS</small><strong>{{ church.address }}</strong><span>Sunday &amp; Monday Services</span></div>
                </article>
                <article class="surface-card contact-tile">
                  <span class="fact-icon"><app-icon name="mail" [size]="18" /></span>
                  <div><small>EMAIL</small><a [href]="'mailto:' + church.email">{{ church.email }}</a><span>For enquiries and support</span></div>
                </article>
                <article class="surface-card contact-tile">
                  <span class="fact-icon"><app-icon name="phone" [size]="18" /></span>
                  <div><small>PHONE</small><a [href]="church.phoneHref">{{ church.phone }}</a><span>Contact during normal hours</span></div>
                </article>
                <article class="surface-card contact-tile">
                  <span class="fact-icon"><app-icon name="clock" [size]="18" /></span>
                  <div><small>GATHERING TIMES</small><strong>Sunday 10:00–12:30 · Monday 18:00–20:30</strong><span>All are welcome</span></div>
                </article>
              </div>
              <app-cresta-map [isFrench]="state.isFrench()" [compact]="true" />
            </div>

            <article class="surface-card form-panel">
              @if (!contactSent) {
                <h2>Send Us a Message</h2>
                <p class="form-sub">All fields marked * are required. Submitting prepares an email draft addressed to BRAAM Family.</p>
                <form (ngSubmit)="sendContact()" class="form-stack">
                  <div class="form-grid-2">
                    <label class="field"><span>Full Name *</span><input name="contactName" [(ngModel)]="contact.name" placeholder="Your name" required></label>
                    <label class="field"><span>Email *</span><input name="contactEmail" [(ngModel)]="contact.email" type="email" placeholder="your@email.com" required></label>
                    <label class="field"><span>Phone</span><input name="contactPhone" [(ngModel)]="contact.phone" placeholder="+27..."></label>
                    <label class="field"><span>Subject *</span>
                      <select name="contactSubject" [(ngModel)]="contact.subject" required>
                        <option value="">Select a subject</option>
                        <option>Prayer request</option>
                        <option>Visiting BRAAM Family</option>
                        <option>General enquiry</option>
                        <option>Serving and volunteering</option>
                        <option>Shop &amp; orders</option>
                      </select>
                    </label>
                  </div>
                  <label class="field"><span>Message *</span><textarea name="contactMessage" [(ngModel)]="contact.message" placeholder="Write your message here…" required rows="5"></textarea></label>
                  <button class="btn btn-primary btn-full btn-lg" type="submit">Prepare Email Draft <app-icon name="arrow-up-right" [size]="16" /></button>
                </form>
              } @else {
                <div class="success-box">
                  <span class="success-circle"><app-icon name="check" [size]="28" /></span>
                  <h2>Email draft prepared.</h2>
                  <p>Your email app should open with this message addressed to BRAAM Family. Send the email there to complete your enquiry.</p>
                  <button type="button" class="btn btn-outline" (click)="contactSent = false">Send another message</button>
                </div>
              }
            </article>
          </div>
        </section>
      }

      <!-- CONNECT -->
      @case ('connect') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Connect</span></nav>
            <span class="kicker-tag">STAY CONNECTED</span>
            <h1>Find Us Everywhere</h1>
            <p class="masthead-lead">Follow BRAAM Family across all official platforms — never miss a teaching, a testimony, or a moment from our community.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container grid-4">
            @for (s of socialLinks; track s.name) {
              <a class="surface-card social-platform-card" [href]="s.href" target="_blank" rel="noopener noreferrer">
                <div class="social-card-top">
                  <span class="social-badge-icon" [attr.data-platform]="s.icon" [style.color]="s.tone" [style.background]="s.tone + '14'">
                    <app-icon [name]="s.icon" [size]="21" />
                  </span>
                  <app-icon name="arrow-up-right" [size]="16" class="tile-arrow" />
                </div>
                <h3>{{ s.name }}</h3>
                <span class="social-handle">{{ s.handle }}</span>
                <p>{{ state.isFrench() ? s.textFr : s.text }}</p>
              </a>
            }
          </div>
        </section>

        <section class="cta-band" appReveal>
          <div class="container">
            <span class="kicker-tag">OFFICIAL CHANNELS</span>
            <h2>Watch Vision Monday Live</h2>
            <p>Follow BRAAM Family’s official Facebook and YouTube pages for announcements and live-stream updates.</p>
            <div class="btn-row btn-row-center">
              <a class="btn btn-outline" href="https://www.facebook.com/BraamFamily7/" target="_blank" rel="noopener noreferrer"><app-icon name="facebook" [size]="16" /> Facebook Live</a>
              <a class="btn btn-primary" routerLink="/schedule">Join In Person <app-icon name="arrow-right" [size]="16" /></a>
            </div>
          </div>
        </section>
      }

      <!-- JOIN -->
      @case ('join') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Join the Family</span></nav>
            <span class="kicker-tag">WELCOME HOME</span>
            <h1>Join the BRAAM Family</h1>
            <p class="masthead-lead">Register as a member or visitor of the BRAAM Family. We’d love to know who you are and how we can serve you on your journey.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container narrow-container">
            <div class="stepper">
              @for (label of joinLabels; track label; let i = $index) {
                <div class="step-node" [class.is-current]="joinStep === i + 1 && !joinSent" [class.is-done]="joinStep > i + 1 || joinSent">
                  <span>@if (joinStep > i + 1 || joinSent) { <app-icon name="check" [size]="14" /> } @else { {{ i + 1 }} }</span>
                  <small>{{ label }}</small>
                </div>
              }
            </div>
            <div class="progress-track"><div class="progress-fill" [style.width.%]="joinSent ? 100 : (joinStep / 3) * 100"></div></div>

            @if (!joinSent && joinStep === 1) {
              <form class="surface-card form-panel form-stack" #personalForm="ngForm" (ngSubmit)="personalForm.valid && (joinStep = 2)">
                <h2>Personal Information</h2>
                <div class="form-grid-2">
                  <label class="field"><span>First Name *</span><input name="firstName" [(ngModel)]="member.firstName" placeholder="Your first name" required></label>
                  <label class="field"><span>Last Name *</span><input name="lastName" [(ngModel)]="member.lastName" placeholder="Your last name" required></label>
                  <label class="field"><span>Email *</span><input name="email" [(ngModel)]="member.email" type="email" placeholder="your@email.com" required></label>
                  <label class="field"><span>Phone *</span><input name="phone" [(ngModel)]="member.phone" placeholder="+27..." required></label>
                  <label class="field"><span>Date of Birth</span><input name="dob" [(ngModel)]="member.dob" type="date"></label>
                  <label class="field"><span>Gender</span>
                    <select name="gender" [(ngModel)]="member.gender"><option value="">Select</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select>
                  </label>
                </div>
                <button class="btn btn-primary btn-full btn-lg" type="submit" [disabled]="!personalForm.valid">Next — Background <app-icon name="arrow-right" [size]="16" /></button>
              </form>
            }

            @if (!joinSent && joinStep === 2) {
              <form class="surface-card form-panel form-stack" #bgForm="ngForm" (ngSubmit)="bgForm.valid && (joinStep = 3)">
                <h2>Your Background</h2>
                <div class="form-grid-2">
                  <label class="field"><span>Occupation</span><input name="occupation" [(ngModel)]="member.occupation" placeholder="Student / Professional / etc."></label>
                  <label class="field"><span>City / Area</span><input name="area" [(ngModel)]="member.area" placeholder="e.g. Randburg, Braamfontein, Sandton…"></label>
                  <label class="field"><span>Marital Status</span><select name="marital" [(ngModel)]="member.marital"><option value="">Select</option><option>Single</option><option>Married</option><option>Other</option></select></label>
                  <label class="field"><span>Are you born again?</span><select name="bornAgain" [(ngModel)]="member.bornAgain"><option value="">Select</option><option>Yes</option><option>Not yet</option><option>I would like to talk about it</option></select></label>
                  <label class="field"><span>How did you find us?</span><select name="foundUs" [(ngModel)]="member.foundUs"><option value="">Select</option><option>Friend or family</option><option>Social media</option><option>Online search</option><option>Community event</option></select></label>
                  <label class="field"><span>Membership Type</span><select name="membership" [(ngModel)]="member.membership"><option value="">Select</option><option>Member</option><option>Regular visitor</option><option>New to BRAAM</option></select></label>
                </div>
                <div class="btn-row">
                  <button type="button" class="btn btn-outline" (click)="joinStep = 1">Back</button>
                  <button type="submit" class="btn btn-primary">Next — Involvement <app-icon name="arrow-right" [size]="16" /></button>
                </div>
              </form>
            }

            @if (!joinSent && joinStep === 3) {
              <form class="surface-card form-panel form-stack" (ngSubmit)="joinSent = true">
                <h2>Areas of Interest</h2>
                <p class="form-sub">Where would you like to serve or get involved? Select all that apply.</p>
                <div class="interest-pills">
                  @for (area of interestAreas; track area) {
                    <label class="interest-chip" [class.is-checked]="interests[area]">
                      <input type="checkbox" [(ngModel)]="interests[area]" [name]="'interest-' + area">
                      <span>{{ area }}</span>
                    </label>
                  }
                </div>
                <label class="field"><span>Additional Notes</span><textarea name="notes" [(ngModel)]="member.notes" placeholder="Anything you’d like us to know…" rows="4"></textarea></label>
                <div class="btn-row">
                  <button type="button" class="btn btn-outline" (click)="joinStep = 2">Back</button>
                  <button type="submit" class="btn btn-primary">Complete Registration <app-icon name="check" [size]="16" /></button>
                </div>
              </form>
            }

            @if (joinSent) {
              <div class="surface-card success-box">
                <span class="success-circle"><app-icon name="check" [size]="28" /></span>
                <h2>Welcome to the Family!</h2>
                <p>Thank you for registering, <strong>{{ member.firstName }}</strong>. Someone from our pastoral team will reach out to you soon to welcome you personally. We look forward to doing life together.</p>
                <a routerLink="/schedule" class="btn btn-primary">View Weekly Schedule <app-icon name="arrow-right" [size]="16" /></a>
              </div>
            }
          </div>
        </section>
      }

      <!-- RETURNS -->
      @case ('returns') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Return Policy</span></nav>
            <span class="kicker-tag">SHOPPING INFORMATION</span>
            <h1>Return Policy</h1>
            <p class="masthead-lead">Return and refund information from BRAAM Family’s official store policy.</p>
          </div>
        </section>
        <section class="section" appReveal>
          <div class="container narrow-container">
            <article class="surface-card legal-prose">
              <h2>Return of standard products</h2>
              <p>Standard products may be returned within <strong>5 days from delivery</strong>. Items must be unused and in their original packaging, or securely repackaged to prevent damage in transit.</p>
              <p>To start a return, email <a href="mailto:info@braamfamily.co.za">info&#64;braamfamily.co.za</a> for your order number and return instructions. Send the return using a courier of your choice.</p>
              <h3>Return shipping</h3>
              <p>The customer is responsible for return shipping costs; these are deducted from the refund. If an item is damaged during return shipping because it was inadequately packaged, the refund cannot be processed and the item will be returned to you.</p>
              <h3>Special items</h3>
              <p>Returns are not accepted for products customized with personalized sizes, custom patterns, or colors.</p>
              <h3>Refunds</h3>
              <p>Approved refunds are made to the original payment method after the return is received and inspected. BRAAM Family will notify you by email. If the refund has not appeared within <strong>14 days</strong> of the confirmation email, contact your bank.</p>
              <p>Questions? Contact <a href="mailto:info@braamfamily.co.za">info&#64;braamfamily.co.za</a>.</p>
              <div class="btn-row">
                <a class="btn btn-outline" [href]="wpSite + '/return-policy/'" target="_blank" rel="noopener noreferrer">Official Return Policy <app-icon name="arrow-up-right" [size]="15" /></a>
                <a class="btn btn-ghost" routerLink="/terms">Terms &amp; Conditions →</a>
              </div>
            </article>
          </div>
        </section>
      }

      <!-- PRIVACY -->
      @case ('privacy') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Privacy Policy</span></nav>
            <span class="kicker-tag">YOUR INFORMATION</span>
            <h1>Privacy Policy</h1>
            <p class="masthead-lead">How BRAAM Family describes the collection and use of personal information on its official website.</p>
          </div>
        </section>
        <section class="section" appReveal>
          <div class="container narrow-container">
            <article class="surface-card legal-prose">
              <p>BRAAM Family says privacy is important and describes below how personal information is collected, used, stored, and protected. Use of its services constitutes consent to the practices described in this policy.</p>
              <h2>Information collected</h2>
              <ul>
                <li>Contact details: name, email, phone number, and physical address.</li>
                <li>Order details: product preferences, order history, and payment details processed securely.</li>
                <li>Account details, where an account is registered.</li>
                <li>Messages and inquiries sent by email, phone, or website.</li>
                <li>Device information such as IP address and browser type.</li>
              </ul>
              <h2>How information is used</h2>
              <ul>
                <li>Processing, fulfilling, and delivering orders.</li>
                <li>Customer support, including inquiries, returns, and complaints.</li>
                <li>Marketing communications, with an option to opt out.</li>
                <li>Improving the website and complying with legal obligations.</li>
              </ul>
              <h2>Sharing and retention</h2>
              <p>BRAAM Family does not sell personal information. Information may be shared with service providers for payment, shipping, or email, and with legal authorities when required. Information is retained as long as needed for these purposes, legal obligations, and dispute resolution.</p>
              <h2>Your rights and data security</h2>
              <p>You may request access to, correction of, or deletion of your personal data, subject to legal obligations, and opt out of marketing. Contact <a href="mailto:info@braamfamily.co.za">info&#64;braamfamily.co.za</a> to exercise these rights. Security measures are maintained, though no system can guarantee absolute security.</p>
              <h2>Cookies and updates</h2>
              <p>The website uses cookies to improve browsing and analyse performance. You can disable cookies in your browser, though some features may not work. Policy changes are posted on the website with an updated date.</p>
              <div class="btn-row">
                <a class="btn btn-outline" [href]="wpSite + '/privacy-policy/'" target="_blank" rel="noopener noreferrer">Official Privacy Policy <app-icon name="arrow-up-right" [size]="15" /></a>
                <a class="btn btn-ghost" routerLink="/terms">Terms &amp; Conditions →</a>
              </div>
            </article>
          </div>
        </section>
      }

      <!-- TERMS & CONDITIONS (ALL 10 SECTIONS) -->
      @case ('terms') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><span>Terms &amp; Conditions</span></nav>
            <span class="kicker-tag">OFFICIAL LEGAL · 10 SECTIONS</span>
            <h1>Terms and Conditions</h1>
            <p class="masthead-lead">Official store and website terms published on braamfamily.co.za/terms-and-conditions/.</p>
          </div>
        </section>
        <section class="section" appReveal>
          <div class="container narrow-container">
            <article class="surface-card legal-prose">
              <h2>1. General Terms</h2>
              <p>By accessing or purchasing from BRAAM Family’s website, you agree to these Terms and Conditions. BRAAM Family reserves the right to update or modify these terms at any time without prior notice.</p>

              <h2>2. Product Information</h2>
              <p>All products are subject to availability. Items are printed and/or customized per order. Minor color variations may occur between screen previews and finished products. BRAAM Family reserves the right to modify or discontinue any product at any time.</p>

              <h2>3. Pricing and Payment</h2>
              <p>All prices are listed in <strong>South African Rand (ZAR)</strong>. Full payment is required at the time of purchase using the accepted checkout payment methods.</p>

              <h2>4. Orders and Shipping</h2>
              <p>Shipping costs are borne by the customer. Standard delivery is estimated at <strong>2–5 business days</strong>, though delivery times may vary depending on destination, carrier, and order customization.</p>

              <h2>5. Limitation of Liability</h2>
              <p>BRAAM Family is not liable for any indirect, incidental, or consequential damages arising from the use of this website or its products. Total liability is capped at the purchase price of the relevant order.</p>

              <h2>6. Intellectual Property Rights</h2>
              <p>BRAAM Family owns all website content, designs, graphics, logos, and text. No content may be copied, reproduced, or distributed without prior written consent.</p>

              <h2>7. Governing Law</h2>
              <p>These Terms and Conditions are governed by the laws of the <strong>Republic of South Africa</strong>, and any disputes fall under the jurisdiction of the courts of <strong>Gauteng</strong>.</p>

              <h2>8. Invoices</h2>
              <p>Official invoices may be requested during the order process.</p>

              <h2>9. Website Use</h2>
              <p>Visitors may shop either as a guest or with a registered account. Guest orders receive email confirmations sent to the address supplied at checkout.</p>

              <h2>10. Contact</h2>
              <p>For questions regarding these Terms and Conditions, email <a href="mailto:info@braamfamily.co.za">info&#64;braamfamily.co.za</a>.</p>

              <div class="btn-row">
                <a class="btn btn-outline" [href]="wpSite + '/terms-and-conditions/'" target="_blank" rel="noopener noreferrer">Official Terms &amp; Conditions <app-icon name="arrow-up-right" [size]="15" /></a>
                <a class="btn btn-ghost" routerLink="/returns">Return Policy →</a>
              </div>
            </article>
          </div>
        </section>
      }

      <!-- CAROLS AT NIGHT | ONLINE PAYMENT (OFFICIAL PAGE /carols-at-night-online-payment/) -->
      @case ('carols') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><a routerLink="/schedule">Events</a><span>/</span><span>Carols At Night</span></nav>
            <span class="kicker-tag">SPECIAL EVENT · SKU BF-CAROL-2026</span>
            <h1>Carols At Night | Online Payment</h1>
            <p class="masthead-lead">Four days before Christmas, take one evening to slow down and sing. Christmas Carol Night brings family and friends together to celebrate the birth of Jesus through the carols of the season.</p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container carols-layout">
            <figure class="surface-card carols-poster-card">
              <img [src]="media.carols2026" alt="Carols At Night 2026 official poster" (error)="onImgError($event, media.gatheringHeroLocal)">
            </figure>
            <div class="surface-card form-panel form-stack">
              <div class="carols-price-head">
                <span class="kicker-tag">EVENT TICKET</span>
                <strong class="carols-price">R250 <span>per ticket</span></strong>
              </div>
              <div class="contact-tiles">
                <article class="contact-tile">
                  <span class="fact-icon"><app-icon name="calendar" [size]="18" /></span>
                  <div><small>DATE</small><strong>Monday, 21 December 2026</strong><span>Four days before Christmas</span></div>
                </article>
                <article class="contact-tile">
                  <span class="fact-icon"><app-icon name="clock" [size]="18" /></span>
                  <div><small>TIME</small><strong>18:00</strong><span>Doors open ahead of evening service</span></div>
                </article>
                <article class="contact-tile">
                  <span class="fact-icon"><app-icon name="map-pin" [size]="18" /></span>
                  <div><small>VENUE</small><strong>286 Weltevreden Rd, Blackheath, Randburg</strong><span>Across from Cresta Mall</span></div>
                </article>
                <article class="contact-tile">
                  <span class="fact-icon"><app-icon name="ticket" [size]="18" /></span>
                  <div><small>DELIVERY</small><strong>No shipping required</strong><span>Please bring your order confirmation to the event</span></div>
                </article>
              </div>
              <div class="notice-strip">
                For real ticket purchases and official payment confirmation, use the official BRAAM Family WooCommerce checkout link below. The in-site basket is a demo preview only.
              </div>
              <div class="btn-row">
                <a class="btn btn-primary btn-lg" [href]="wpSite + '/cart/?add-to-cart=6282'" target="_blank" rel="noopener noreferrer">
                  <app-icon name="ticket" [size]="16" /> Buy Official Ticket — R250 <app-icon name="arrow-up-right" [size]="15" />
                </a>
                @if (carolsProduct; as cp) {
                  <button type="button" class="btn btn-outline" (click)="state.addToCart(cp)">Add to demo basket</button>
                }
              </div>
              <div class="btn-row">
                <a class="btn btn-ghost btn-sm" [href]="wpSite + '/carols-at-night-online-payment/'" target="_blank" rel="noopener noreferrer">
                  Official event page <app-icon name="arrow-up-right" [size]="13" />
                </a>
                <a class="btn btn-ghost btn-sm" routerLink="/shop" [queryParams]="{ filter: 'Tickets' }">View all tickets in shop →</a>
              </div>
            </div>
          </div>
        </section>
      }

      <!-- TESTIMONY FORM (OFFICIAL PAGE /testimony-form/) -->
      @case ('testimony-form') {
        <section class="page-masthead">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a><span>/</span><a routerLink="/testimonies">Testimonies</a><span>/</span><span>Share Your Testimony</span></nav>
            <span class="kicker-tag">REVELATION 12:11A · TESTIMONY FORM</span>
            <h1>Share Your Testimony</h1>
            <p class="masthead-lead"><em>“So we are called to be victorious by our testimony. By our words and lives we must consistently declare the truth that Jesus is Lord.”</em></p>
          </div>
        </section>

        <section class="section" appReveal>
          <div class="container carols-layout">
            <div class="stack-col">
              <figure class="surface-card carols-poster-card">
                <img [src]="media.testimonyFormPhoto" alt="BRAAM Family testimony encouragement" (error)="onImgError($event, media.testimonyArtwork)">
              </figure>
              <div class="surface-card form-panel">
                <span class="kicker-tag">OFFICIAL SUBMISSION</span>
                <h3>Protected by reCAPTCHA on braamfamily.co.za</h3>
                <p>The live Contact Form 7 submission endpoint lives on the official BRAAM Family website. To guarantee your testimony reaches the church team, submit directly there or email <a href="mailto:info@braamfamily.co.za">info&#64;braamfamily.co.za</a>.</p>
                <a class="btn btn-outline btn-sm" [href]="wpSite + '/testimony-form/'" target="_blank" rel="noopener noreferrer">
                  Open official form on braamfamily.co.za <app-icon name="arrow-up-right" [size]="14" />
                </a>
              </div>
            </div>

            @if (!testimonySent) {
              <form class="surface-card form-panel form-stack" #testForm="ngForm" (ngSubmit)="testForm.valid && (testimonySent = true)">
                <span class="kicker-tag">PREVIEW FORM (DEMO ONLY)</span>
                <h2>Draft Your Testimony</h2>
                <div class="notice-strip">
                  This form is a local preview and does not transmit to BRAAM Family’s server. After drafting, use the official form link to send it directly to the team.
                </div>
                <label class="field">
                  <span>Full Name *</span>
                  <input name="tfName" [(ngModel)]="testimonyDraft.name" placeholder="Your full name" required>
                </label>
                <label class="field">
                  <span>Your email *</span>
                  <input name="tfEmail" type="email" [(ngModel)]="testimonyDraft.email" placeholder="your@email.com" required>
                </label>
                <label class="field">
                  <span>Paste your testimony *</span>
                  <textarea name="tfBody" [(ngModel)]="testimonyDraft.body" rows="7" placeholder="Share what God has done in your life…" required></textarea>
                </label>
                <div class="btn-row">
                  <button type="submit" class="btn btn-primary" [disabled]="!testForm.valid">Preview submission (demo)</button>
                  <button type="button" class="btn btn-outline" [disabled]="!testimonyDraft.body" (click)="state.copyText(testimonyDraft.body, 'Testimony copied to clipboard')">Copy text</button>
                </div>
              </form>
            } @else {
              <div class="surface-card success-box">
                <span class="success-circle"><app-icon name="check" [size]="28" /></span>
                <h2>Draft Ready (Not Yet Sent)</h2>
                <p>Thank you, <strong>{{ testimonyDraft.name }}</strong>. Because this redesigned preview has no backend email server, copy your text and submit it on the official BRAAM Family form so the pastoral team receives it.</p>
                <div class="btn-row btn-row-center">
                  <button type="button" class="btn btn-outline" (click)="state.copyText(testimonyDraft.body, 'Testimony copied')">Copy testimony</button>
                  <a class="btn btn-primary" [href]="wpSite + '/testimony-form/'" target="_blank" rel="noopener noreferrer">
                    Submit on braamfamily.co.za <app-icon name="arrow-up-right" [size]="14" />
                  </a>
                </div>
                <button type="button" class="btn btn-ghost btn-sm mt-12" (click)="testimonySent = false">Edit draft</button>
              </div>
            }
          </div>
        </section>
      }
    }
  </main>
  `
})
export class ScreenPage implements OnInit {
  readonly state = inject(SiteStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('audioPlayer') audioPlayerRef?: ElementRef<HTMLAudioElement>;

  pageKey = 'about';
  readonly wpSite = WP_SITE;
  readonly church = CHURCH_INFO;
  readonly stats = ARCHIVE_STATS;
  readonly media = LIVE_MEDIA;
  readonly photos = REAL_CHURCH_PHOTOS;
  readonly day1Image = OFFICIAL_DAY1_IMAGE;
  readonly day1Url = OFFICIAL_DAY1_URL;
  readonly day1Pdf = OFFICIAL_DAY1_PDF;
  readonly preachingCategories = PREACHING_CATEGORIES;
  readonly preachingGroups = PREACHING_GROUPS;
  readonly testimonies = TESTIMONIES;
  readonly socialLinks = SOCIAL_LINKS;
  readonly fivePs = FIVE_PS;
  readonly meetWalkBecome = MEET_WALK_BECOME;
  readonly events = WEEKLY_EVENTS;
  readonly specialEvents = SPECIAL_EVENTS;
  readonly allPosts = ALL_POSTS;
  readonly products = ALL_PRODUCTS;
  readonly productFilters = SHOP_FILTERS;
  readonly audioList = AUDIO_EXHORTATIONS;
  readonly videos = OFFICIAL_VIDEOS;
  readonly pdfLibrary = PDF_LIBRARY;
  readonly featuredBlogPosts = ALL_POSTS.filter(p => p.hasFullBody && !p.categories.includes(352));
  readonly quotePosts = ALL_POSTS.filter(p => p.categories.includes(154));
  readonly carolsProduct = ALL_PRODUCTS.find(p => p.wpId === 6282) ?? null;

  // Hardcoded trusted official PDF constants
  readonly safeOrganigramPdf: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(LIVE_MEDIA.organigramPdf);
  readonly safeDay1Pdf: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(LIVE_MEDIA.day1Pdf);

  // Workers
  workersPdfOpen = false;

  // Schedule
  scheduleFilters = ['All Events', 'Services'];
  scheduleFilter = 'All Events';
  scheduleView: 'Week' | 'List' = 'List';
  weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  selectedDay = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  selectedDate = new Date();

  // Preachings Archive
  archiveTab: 'posts' | 'categories' | 'pdfs' = 'posts';
  preachingSearch = '';
  selectedCategorySlug = '';
  selectedYear = 'All';
  postYears = ['All', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];
  pdfOnly = false;
  postPage = 1;
  readonly postsPerPage = 18;

  // Audio
  audioSearch = '';
  audioLang: 'All' | 'EN' | 'FR' = 'All';
  audioLangs = ['All', 'EN', 'FR'] as const;
  activeAudio: AudioExhortation | null = AUDIO_EXHORTATIONS[0] ?? null;

  // Quotes
  quoteSearch = '';

  // Camp
  camp = {
    firstName: '', lastName: '', street: '', city: '', phone: '', email: '',
    whatsapp: '', htNumber: '', medical: '', shirtSize: '', baptism: '',
    nokName: '', nokPhone: '', proofFileName: ''
  };
  campSent = false;

  // Shop
  productFilter: string = 'All';
  shopSearch = '';
  shopSort: 'featured' | 'price-asc' | 'price-desc' | 'name' = 'featured';
  failedProducts = new Set<string>();
  selectedProduct: Product | null = null;
  activeModalImage = '';
  cartOpen = false;
  checkoutStep = 0;
  orderReceived = false;
  checkoutError = '';
  demoOrderReference = '';
  delivery = { name: '', email: '', phone: '', address: '', city: '', instructions: '' };
  yocoCheckoutEndpoint = typeof window !== 'undefined' ? (window.BRAAM_CONFIG?.yocoCheckoutEndpoint ?? '') : '';

  // Donate
  donationAmount = 100;
  demoDonationReceipt = '';
  demoPayer = { name: 'Alex Test', cardLast4: '4242' };

  // Contact & Testimony draft
  contact = { name: '', email: '', phone: '', subject: '', message: '' };
  contactSent = false;
  testimonyDraft = { name: '', email: '', body: '' };
  testimonySent = false;

  // Join
  joinStep = 1;
  joinSent = false;
  joinLabels = ['Personal Info', 'Background', 'Involvement'];
  member = {
    firstName: '', lastName: '', email: '', phone: '', dob: '', gender: '',
    occupation: '', area: '', marital: '', bornAgain: '', foundUs: '', membership: '', notes: ''
  };
  interestAreas = ['Worship Team', 'Ushering', 'Media & Audio', 'Youth Ministry', 'Outreach', 'Intercession', 'Hospitality', 'Administration'];
  interests: Record<string, boolean> = {};

  formatDate = formatPostDate;

  ngOnInit() {
    this.route.data.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
      const next = data['page'] ?? 'about';
      if (next !== this.pageKey) this.resetPageState();
      this.pageKey = next;
    });

    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const cat = params.get('category');
      if (cat !== null) {
        this.selectedCategorySlug = cat;
        this.archiveTab = 'posts';
        this.postPage = 1;
      }
      const filter = params.get('filter');
      if (filter && (SHOP_FILTERS as readonly string[]).includes(filter)) {
        this.productFilter = filter;
      }
    });
  }

  private resetPageState() {
    this.selectedProduct = null;
    this.activeModalImage = '';
    this.cartOpen = false;
    this.checkoutStep = 0;
    this.orderReceived = false;
    this.checkoutError = '';
    this.contactSent = false;
    this.testimonySent = false;
    this.campSent = false;
    this.joinSent = false;
    this.joinStep = 1;
    this.workersPdfOpen = false;
  }

  // Schedule helpers
  isToday(day: string): boolean {
    return day === new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  }

  dateForDay(day: string): number {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + this.weekDays.indexOf(day));
    return d.getDate();
  }

  selectScheduleDay(day: string) {
    this.selectedDay = day;
    this.scheduleView = 'Week';
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + this.weekDays.indexOf(day));
    this.selectedDate = d;
  }

  countForDay(day: string): number {
    return this.events.filter(e => e.day === day).length;
  }

  get filteredEvents() {
    return this.events.filter(e =>
      (this.scheduleView === 'List' || e.day === this.selectedDay) &&
      (this.scheduleFilter === 'All Events' || e.kind.toLowerCase().includes(this.scheduleFilter.replace(/s$/, '').toLowerCase()))
    );
  }

  // Archive helpers
  get activeCategoryObj() {
    return this.selectedCategorySlug
      ? PREACHING_CATEGORIES.find(c => c.slug === this.selectedCategorySlug) ?? null
      : null;
  }

  get filteredPosts(): BraamPost[] {
    const q = this.preachingSearch.trim().toLowerCase();
    const catId = this.activeCategoryObj?.wpId ?? null;
    return this.allPosts.filter(p => {
      if (catId !== null && !p.categories.includes(catId)) return false;
      if (this.selectedYear !== 'All' && !p.date.startsWith(this.selectedYear)) return false;
      if (this.pdfOnly && !p.pdfUrl) return false;
      if (q && !`${p.title} ${p.speaker} ${p.excerpt} ${p.categoryNames.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  get totalPostPages(): number {
    return Math.max(1, Math.ceil(this.filteredPosts.length / this.postsPerPage));
  }

  get pagedPosts(): BraamPost[] {
    const start = (this.postPage - 1) * this.postsPerPage;
    return this.filteredPosts.slice(start, start + this.postsPerPage);
  }

  get filteredPdfs() {
    const q = this.preachingSearch.trim().toLowerCase();
    return this.pdfLibrary.filter(d => {
      if (this.selectedYear !== 'All' && !d.date.startsWith(this.selectedYear)) return false;
      if (q && !d.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  pickCategory(slug: string) {
    this.selectedCategorySlug = slug;
    this.archiveTab = 'posts';
    this.postPage = 1;
    if (typeof window !== 'undefined') window.scrollTo({ top: 180, behavior: 'smooth' });
  }

  setPostPage(page: number) {
    this.postPage = Math.min(Math.max(1, page), this.totalPostPages);
    if (typeof window !== 'undefined') window.scrollTo({ top: 200, behavior: 'smooth' });
  }

  resetArchiveFilters() {
    this.preachingSearch = '';
    this.selectedCategorySlug = '';
    this.selectedYear = 'All';
    this.pdfOnly = false;
    this.postPage = 1;
  }

  // Audio helpers
  get visibleAudio(): AudioExhortation[] {
    const q = this.audioSearch.trim().toLowerCase();
    return this.audioList.filter(a =>
      (this.audioLang === 'All' || a.lang === this.audioLang) &&
      (!q || `${a.title} ${a.date} ${a.lang}`.toLowerCase().includes(q))
    );
  }

  playAudio(track: AudioExhortation) {
    this.activeAudio = track;
    setTimeout(() => {
      const el = this.audioPlayerRef?.nativeElement;
      if (!el) return;
      el.load();
      el.play().catch(() => undefined);
    }, 30);
  }

  // Quotes helper
  get visibleQuotes(): BraamPost[] {
    const q = this.quoteSearch.trim().toLowerCase();
    return this.quotePosts.filter(p => !q || `${p.title} ${p.date}`.toLowerCase().includes(q));
  }

  // Camp helpers
  onCampFileChange(event: Event) {
    const input = event.target as HTMLInputElement | null;
    this.camp.proofFileName = input?.files?.[0]?.name ?? '';
  }

  submitCampForm() {
    const subject = encodeURIComponent(`Spring Camp 2026 Registration — ${this.camp.firstName} ${this.camp.lastName}`);
    const body = encodeURIComponent([
      `Name: ${this.camp.firstName} ${this.camp.lastName}`,
      `Address: ${this.camp.street}, ${this.camp.city}`,
      `Phone: ${this.camp.phone}`,
      `Email: ${this.camp.email}`,
      `WhatsApp: ${this.camp.whatsapp}`,
      `HT Number: ${this.camp.htNumber || 'N/A'}`,
      `Medical / Allergies: ${this.camp.medical || 'None'}`,
      `T-shirt Size: ${this.camp.shirtSize}`,
      `Baptism During Camp: ${this.camp.baptism}`,
      `Next of Kin: ${this.camp.nokName} (${this.camp.nokPhone})`,
      `Proof of Payment file: ${this.camp.proofFileName || 'Please attach'}`,
      `Reference format: ${this.camp.firstName}/CampTicket`
    ].join('\n'));
    window.location.href = `mailto:${this.church.email}?subject=${subject}&body=${body}`;
    this.campSent = true;
  }

  // Shop helpers
  get visibleProducts(): Product[] {
    const q = this.shopSearch.trim().toLowerCase();
    const f = this.productFilter.toLowerCase();
    const list = this.products.filter(p =>
      (f === 'all' || p.category.toLowerCase() === f || p.collection.toLowerCase() === f) &&
      (!q || `${p.name} ${p.category} ${p.collection} ${p.tag ?? ''} ${p.sku ?? ''} ${p.desc}`.toLowerCase().includes(q))
    );
    if (this.shopSort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (this.shopSort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (this.shopSort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  slideCount(postId: number): number {
    return (POST_GALLERY_PATHS[postId]?.length ?? 0) + 1;
  }

  openProductModal(p: Product) {
    this.selectedProduct = p;
    this.activeModalImage = p.image;
  }

  modalGallery(p: Product): string[] {
    const imgs = [p.image, ...(p.gallery ?? [])];
    return [...new Set(imgs)];
  }

  markProductFailed(key: string) {
    this.failedProducts.add(key);
  }

  onImgError(event: Event, fallback: string) {
    const img = event.target as HTMLImageElement;
    if (img.dataset['fb']) return;
    img.dataset['fb'] = '1';
    img.src = fallback;
  }

  startCheckout() {
    this.cartOpen = false;
    this.checkoutStep = 1;
    this.orderReceived = false;
    this.checkoutError = '';
  }

  quickDemoOrder() {
    this.demoOrderReference = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    this.checkoutError = '';
    this.orderReceived = true;
    this.checkoutStep = 4;
  }

  prepareEftOrderEmail() {
    const lines = this.state.cart().map(l => `- ${l.product.name} × ${l.qty} (R${l.product.price * l.qty})`);
    const subject = encodeURIComponent(`Shop EFT Order Request — R${this.state.cartTotal()}`);
    const body = encodeURIComponent([
      'Hello BRAAM Family,',
      '',
      'I would like to request the following items via EFT (note: prices and stock to be confirmed by BRAAM Family):',
      ...lines,
      `Estimated total: R${this.state.cartTotal()} ZAR`,
      '',
      `Name: ${this.delivery.name}`,
      `Email: ${this.delivery.email}`,
      `Phone: ${this.delivery.phone}`,
      `Address: ${this.delivery.address}, ${this.delivery.city}`,
      `Notes: ${this.delivery.instructions || 'None'}`
    ].join('\n'));
    window.location.href = `mailto:${this.church.email}?subject=${subject}&body=${body}`;
    this.state.showToast('EFT order email draft opened — payment is not complete until confirmed.');
  }

  async completeOrder() {
    this.checkoutError = '';
    if (!this.yocoCheckoutEndpoint) {
      this.checkoutError = 'No real checkout is configured in this preview. Use the official store, EFT email draft, or demo checkout.';
      return;
    }
    try {
      const response = await fetch(this.yocoCheckoutEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currency: 'ZAR',
          amountInCents: this.state.cartTotal() * 100,
          items: this.state.cart().map(line => ({
            id: line.product.id,
            wpId: line.product.wpId,
            sku: line.product.sku,
            name: line.product.name,
            quantity: line.qty,
            unitAmountInCents: line.product.price * 100
          }))
        })
      });
      if (!response.ok) throw new Error('Checkout could not be created.');
      const result = await response.json() as { redirectUrl?: string };
      if (!result.redirectUrl || !/^https:\/\//.test(result.redirectUrl)) {
        throw new Error('The payment provider returned an invalid checkout link.');
      }
      window.location.assign(result.redirectUrl);
    } catch (error) {
      this.checkoutError = error instanceof Error ? error.message : 'Unable to start secure checkout.';
    }
  }

  get hasConfiguredAmountLink(): boolean {
    const link = typeof window !== 'undefined'
      ? (window.BRAAM_CONFIG?.yocoPaymentLinks?.[this.donationAmount]?.trim() ?? '')
      : '';
    return /^https:\/\//.test(link);
  }

  get resolvedYocoLink(): string {
    const link = typeof window !== 'undefined'
      ? (window.BRAAM_CONFIG?.yocoPaymentLinks?.[this.donationAmount]?.trim() ?? '')
      : '';
    return /^https:\/\//.test(link) ? link : this.church.yocoUrl;
  }

  quickDemoDonation() {
    this.demoDonationReceipt = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  }

  sendContact() {
    const subject = encodeURIComponent(this.contact.subject || 'Website enquiry');
    const body = encodeURIComponent(`Name: ${this.contact.name}\nEmail: ${this.contact.email}\nPhone: ${this.contact.phone}\n\n${this.contact.message}`);
    window.location.href = `mailto:${this.church.email}?subject=${subject}&body=${body}`;
    this.contactSent = true;
  }
}
