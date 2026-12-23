import { Injectable, computed, effect, signal } from '@angular/core';
import { Product } from './braam-data';

export interface SavedItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  route?: string;
  url?: string;
}

export interface CartLine {
  product: Product;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class SiteStateService {
  readonly isFrench = signal<boolean>(this.readStorage('braam-language') === 'fr');
  readonly isDark = signal<boolean>(this.readStorage('braam-ui-theme') === 'dark');
  readonly savedItems = signal<SavedItem[]>(this.readSaved());
  readonly savedDrawerOpen = signal<boolean>(false);
  readonly searchModalOpen = signal<boolean>(false);
  readonly toastMessage = signal<string | null>(null);

  readonly cart = signal<CartLine[]>([]);
  readonly cartCount = computed(() => this.cart().reduce((sum, line) => sum + line.qty, 0));
  readonly cartTotal = computed(() => this.cart().reduce((sum, line) => sum + line.qty * line.product.price, 0));
  readonly savedCount = computed(() => this.savedItems().length);

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const fr = this.isFrench();
      document.documentElement.lang = fr ? 'fr' : 'en';
      this.writeStorage('braam-language', fr ? 'fr' : 'en');
    });

    effect(() => {
      const dark = this.isDark();
      document.body.classList.toggle('dark-theme', dark);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', dark ? '#111215' : '#ffffff');
      this.writeStorage('braam-ui-theme', dark ? 'dark' : 'light');
    });

    effect(() => {
      try {
        localStorage.setItem('braam-saved', JSON.stringify(this.savedItems()));
      } catch {
        // Ignore storage errors in restricted contexts.
      }
    });
  }

  toggleLanguage() {
    this.isFrench.update(v => !v);
    this.showToast(this.isFrench() ? 'Langue : Français' : 'Language: English');
  }

  toggleTheme() {
    this.isDark.update(v => !v);
    const fr = this.isFrench();
    this.showToast(
      this.isDark()
        ? (fr ? 'Thème sombre activé' : 'Dark appearance enabled')
        : (fr ? 'Thème clair activé' : 'Light appearance enabled')
    );
  }

  isSaved(id: string): boolean {
    return this.savedItems().some(item => item.id === id);
  }

  toggleSaved(item: SavedItem, event?: Event) {
    event?.preventDefault();
    event?.stopPropagation();
    const exists = this.isSaved(item.id);
    if (exists) {
      this.savedItems.update(list => list.filter(x => x.id !== item.id));
      this.showToast(this.isFrench() ? 'Retiré de vos favoris' : 'Removed from saved');
    } else {
      this.savedItems.update(list => [item, ...list]);
      this.showToast(this.isFrench() ? 'Ajouté à vos favoris' : 'Saved for later');
    }
  }

  removeSaved(id: string) {
    this.savedItems.update(list => list.filter(x => x.id !== id));
  }

  clearSaved() {
    this.savedItems.set([]);
  }

  addToCart(product: Product) {
    this.cart.update(lines => {
      const existing = lines.find(l => l.product.id === product.id);
      if (existing) {
        return lines.map(l => l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l);
      }
      return [...lines, { product, qty: 1 }];
    });
    this.showToast(
      this.isFrench()
        ? `Ajouté au panier démo : ${product.name}`
        : `Added to demo basket: ${product.name}`
    );
  }

  changeQty(productId: string, delta: number) {
    this.cart.update(lines =>
      lines
        .map(l => l.product.id === productId ? { ...l, qty: l.qty + delta } : l)
        .filter(l => l.qty > 0)
    );
  }

  removeCartLine(productId: string) {
    this.cart.update(lines => lines.filter(l => l.product.id !== productId));
  }

  clearCart() {
    this.cart.set([]);
  }

  showToast(message: string) {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2600);
  }

  async copyText(value: string, successLabel?: string) {
    try {
      await navigator.clipboard.writeText(value);
      this.showToast(successLabel ?? (this.isFrench() ? 'Copié dans le presse-papiers' : 'Copied to clipboard'));
    } catch {
      this.showToast(value);
    }
  }

  private readStorage(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeStorage(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors.
    }
  }

  private readSaved(): SavedItem[] {
    try {
      const raw = localStorage.getItem('braam-saved');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
