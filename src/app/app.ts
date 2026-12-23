import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ARCHIVE_STATS,
  CHURCH_INFO,
  LIVE_MEDIA,
  PREACHING_CATEGORIES,
  SOCIAL_LINKS,
  SearchItem,
  buildSearchIndex
} from './braam-data';
import { SiteStateService } from './site-state.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly state = inject(SiteStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly church = CHURCH_INFO;
  readonly stats = ARCHIVE_STATS;
  readonly media = LIVE_MEDIA;
  readonly preachingCategories = PREACHING_CATEGORIES;
  readonly socialLinks = SOCIAL_LINKS.slice(0, 6);

  readonly allSearchItems = signal<SearchItem[]>(buildSearchIndex());
  private archiveLoaded = false;

  readonly menuOpen = signal(false);
  readonly openDropdown = signal<string | null>(null);
  readonly scrolled = signal(false);
  readonly showCompactSearch = signal(false);
  readonly isHome = signal(true);
  readonly modalQuery = signal('');
  readonly activeResultIndex = signal(0);

  readonly modalResults = computed<SearchItem[]>(() => {
    const items = this.allSearchItems();
    const q = this.modalQuery().trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    const terms = q.split(/\s+/).filter(Boolean);
    return items
      .filter(item => {
        const hay = `${item.title} ${item.subtitle} ${item.badge} ${item.keywords}`.toLowerCase();
        return terms.every(t => hay.includes(t));
      })
      .slice(0, 10);
  });

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(event => {
        const url = event.urlAfterRedirects || event.url;
        this.isHome.set(url === '/' || url.startsWith('/#') || url.startsWith('/?'));
        this.closeNav();
        this.updateScroll();
      });

    this.updateScroll();
  }

  onLogoError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    if (img && !img.dataset['fallback']) {
      img.dataset['fallback'] = '1';
      img.src = LIVE_MEDIA.logoFallback;
    }
  }

  private async ensureArchiveIndex() {
    if (this.archiveLoaded) return;
    this.archiveLoaded = true;
    try {
      const mod = await import('./braam-archive');
      const existing = this.allSearchItems();
      const seenIds = new Set(existing.map(i => i.id));
      const seenPostRoutes = new Set(existing.map(i => i.route).filter((r): r is string => !!r && r.startsWith('/post/')));
      const merged = [
        ...existing,
        ...mod.buildArchiveSearchItems().filter(i => {
          if (seenIds.has(i.id)) return false;
          if (i.route && i.route.startsWith('/post/') && seenPostRoutes.has(i.route)) return false;
          return true;
        })
      ];
      this.allSearchItems.set(merged);
    } catch {
      this.archiveLoaded = false;
    }
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.updateScroll();
  }

  private updateScroll() {
    const y = typeof window !== 'undefined' ? window.scrollY : 0;
    this.scrolled.set(y > 24);
    this.showCompactSearch.set(!this.isHome() || y > 400);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.openSearchModal();
      return;
    }
    if (event.key === 'Escape') {
      this.openDropdown.set(null);
      this.menuOpen.set(false);
      this.state.savedDrawerOpen.set(false);
      this.state.searchModalOpen.set(false);
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (target && !target.closest('.nav-dropdown')) {
      this.openDropdown.set(null);
    }
  }

  toggleDropdown(name: string, event: Event) {
    event.stopPropagation();
    this.openDropdown.update(curr => curr === name ? null : name);
  }

  closeNav() {
    this.menuOpen.set(false);
    this.openDropdown.set(null);
  }

  openSearchModal() {
    this.closeNav();
    this.state.savedDrawerOpen.set(false);
    this.modalQuery.set('');
    this.activeResultIndex.set(0);
    this.state.searchModalOpen.set(true);
    void this.ensureArchiveIndex();
    setTimeout(() => {
      const input = document.getElementById('global-search-input') as HTMLInputElement | null;
      input?.focus();
    }, 40);
  }

  closeSearchModal() {
    this.state.searchModalOpen.set(false);
  }

  onModalInput(event: Event) {
    const el = event.target as HTMLInputElement | null;
    this.modalQuery.set(el?.value ?? '');
    this.activeResultIndex.set(0);
  }

  onModalKeydown(event: KeyboardEvent) {
    const list = this.modalResults();
    if (!list.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeResultIndex.update(i => (i + 1) % list.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeResultIndex.update(i => (i - 1 + list.length) % list.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = list[this.activeResultIndex()] ?? list[0];
      if (item) this.selectSearchItem(item);
    }
  }

  selectSearchItem(item: SearchItem) {
    this.closeSearchModal();
    if (item.route) {
      void this.router.navigate([item.route], { queryParams: item.queryParams });
    } else if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    }
  }

  openSavedDrawer() {
    this.closeNav();
    this.state.searchModalOpen.set(false);
    this.state.savedDrawerOpen.set(true);
  }

  navigateSaved(route?: string) {
    this.state.savedDrawerOpen.set(false);
    if (route) void this.router.navigateByUrl(route);
  }
}
