import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  styles: [`
    :host { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; line-height: 1; }
    svg { display: block; }
  `],
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24"
         [attr.fill]="filled ? 'currentColor' : 'none'"
         stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      @switch (name) {
        @case ('search') { <circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.8-3.8"/> }
        @case ('heart') { <path d="M12 20.4s-7.5-4.7-9.2-9C1.4 7.9 3.8 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.6 0 6 3.4 4.6 6.9-1.7 4.3-9.2 9-9.2 9Z"/> }
        @case ('chevron-down') { <path d="m6 9 6 6 6-6"/> }
        @case ('chevron-left') { <path d="m15 18-6-6 6-6"/> }
        @case ('chevron-right') { <path d="m9 18 6-6-6-6"/> }
        @case ('arrow-left') { <path d="M19 12H5"/><path d="m11 6-6 6 6 6"/> }
        @case ('arrow-right') { <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/> }
        @case ('arrow-up-right') { <path d="M7 17 17 7"/><path d="M8 7h9v9"/> }
        @case ('map-pin') { <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.2"/> }
        @case ('clock') { <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/> }
        @case ('calendar') { <rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18"/> }
        @case ('mail') { <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/> }
        @case ('phone') { <path d="M21 16.4v2.8a2 2 0 0 1-2.2 2A19 19 0 0 1 3 5.2 2 2 0 0 1 5 3h2.8a2 2 0 0 1 2 1.7c.14 1 .4 2 .76 2.9a2 2 0 0 1-.45 2.1L9 10.8a15 15 0 0 0 4.2 4.2l1.1-1.1a2 2 0 0 1 2.1-.45c.9.36 1.9.62 2.9.76a2 2 0 0 1 1.7 2.19Z"/> }
        @case ('globe') { <circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.5 13.5 0 0 1 3.6 9A13.5 13.5 0 0 1 12 21a13.5 13.5 0 0 1-3.6-9A13.5 13.5 0 0 1 12 3Z"/> }
        @case ('sun') { <circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/> }
        @case ('moon') { <path d="M20.2 14.5A8.5 8.5 0 1 1 9.5 3.8a6.8 6.8 0 0 0 10.7 10.7Z"/> }
        @case ('menu') { <path d="M4 7h16M4 12h16M4 17h16"/> }
        @case ('x') { <path d="M18 6 6 18M6 6l12 12"/> }
        @case ('book-open') { <path d="M2.5 6.5A3.5 3.5 0 0 1 6 5c2.2 0 4.2.9 6 2.5C13.8 5.9 15.8 5 18 5a3.5 3.5 0 0 1 3.5 1.5V19a3 3 0 0 0-3-1.2c-2.3 0-4.4.8-6.5 2.2-2.1-1.4-4.2-2.2-6.5-2.2A3 3 0 0 0 2.5 19Z"/><path d="M12 7.5V20"/> }
        @case ('users') { <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7.5" r="3.2"/><path d="M21 20v-1.5a3.8 3.8 0 0 0-2.6-3.6"/><path d="M15.5 4.4a3.2 3.2 0 0 1 0 6.2"/> }
        @case ('compass') { <circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/> }
        @case ('shopping-bag') { <path d="M5.5 7.5h13l-1 12.5a1.8 1.8 0 0 1-1.8 1.6H8.3a1.8 1.8 0 0 1-1.8-1.6l-1-12.5Z"/><path d="M9 7.5V6a3 3 0 0 1 6 0v1.5"/> }
        @case ('check') { <path d="m5 12.5 4.5 4.5L19 7.5"/> }
        @case ('copy') { <rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/> }
        @case ('play') { <polygon points="7 5 19 12 7 19 7 5"/> }
        @case ('external-link') { <path d="M14 4h6v6"/><path d="M10 14 20 4"/><path d="M18 13v5.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H11"/> }
        @case ('sparkles') { <path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"/><path d="M19 15.5 19.8 17.7 22 18.5l-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/> }
        @case ('grid') { <rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/> }
        @case ('list') { <path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.5" cy="6.5" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="17.5" r="1"/> }
        @case ('home') { <path d="m3 10.5 9-7 9 7"/><path d="M5.5 9.5V19.5a1 1 0 0 0 1 1H10v-5.5h4V20.5h3.5a1 1 0 0 0 1-1V9.5"/> }
        @case ('layers') { <polygon points="12 3 3 8 12 13 21 8 12 3"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5"/> }
        @case ('award') { <circle cx="12" cy="8.5" r="5"/><path d="m9 13-1 8 4-2.2L16 21l-1-8"/> }
        @case ('shield') { <path d="M12 2.8 4.5 6v5.5c0 4.9 3.2 8.7 7.5 9.7 4.3-1 7.5-4.8 7.5-9.7V6L12 2.8Z"/><path d="m9 12 2 2 4-4"/> }
        @case ('plus') { <path d="M12 5v14M5 12h14"/> }
        @case ('minus') { <path d="M5 12h14"/> }
        @case ('trash') { <path d="M4 7h16"/><path d="M9.5 4h5"/><path d="M6.5 7l.8 12.2a1.6 1.6 0 0 0 1.6 1.5h6.2a1.6 1.6 0 0 0 1.6-1.5L17.5 7"/><path d="M10 11v5.5M14 11v5.5"/> }
        @case ('download') { <path d="M12 4v11"/><path d="m7.5 11.5 4.5 4.5 4.5-4.5"/><path d="M4 19.5h16"/> }
        @case ('credit-card') { <rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/> }
        @case ('headphones') { <path d="M3 14v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Zm18 0v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M3 14v-2a9 9 0 0 1 18 0v2"/> }
        @case ('file-text') { <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z"/><path d="M14 2.5v6h6M8 13h8M8 17h5"/> }
        @case ('ticket') { <path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2.5 2.5 0 0 0 0-5Z"/><path d="M13 5v2M13 17v2M13 11v2"/> }
        @case ('quote') { <path d="M10 11H6a1 1 0 0 1-1-1V7.5A1.5 1.5 0 0 1 6.5 6H9a1 1 0 0 1 1 1v6c0 2.2-1.3 4-3.5 4.8"/><path d="M19 11h-4a1 1 0 0 1-1-1V7.5A1.5 1.5 0 0 1 15.5 6H18a1 1 0 0 1 1 1v6c0 2.2-1.3 4-3.5 4.8"/> }
        @case ('video') { <rect x="2.5" y="6" width="14" height="12" rx="2"/><path d="m16.5 10 5-3v10l-5-3Z"/> }
        @case ('flame') { <path d="M12 2.5c1.5 3 5 5.2 5 9.3a5 5 0 1 1-10 0c0-1.9.8-3.6 2-5 0 1.4.8 2.2 1.8 2.5-.5-2.2-.1-4.8 1.2-6.8Z"/> }
        @case ('share') { <circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 13.3 7.6 4.4M15.8 6.3l-7.6 4.4"/> }
        @case ('facebook') { <path stroke="none" fill="currentColor" d="M13.5 21v-7.7h2.6l.4-3h-3V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.2c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.22H7.8v3h2.56V21h3.14Z"/> }
        @case ('instagram') { <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/> }
        @case ('youtube') { <rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><polygon points="10 9.2 15.8 12 10 14.8" fill="currentColor" stroke="none"/> }
        @case ('spotify') { <circle cx="12" cy="12" r="9"/><path d="M7.5 9.8c3-1 6.6-.7 9.2.8"/><path d="M8.3 12.8c2.4-.7 5.2-.5 7.3.7"/><path d="M9.1 15.6c1.8-.5 3.9-.3 5.5.5"/> }
        @case ('whatsapp') { <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20.5l1.6-4.4a8.2 8.2 0 1 1 15.1-4.4Z"/><path d="M9.5 8.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1.1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3s-1.5-.7-1.7-.8c-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1s-1.2-.4-2.3-1.4c-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.8-1.9Z"/> }
        @case ('tiktok') { <path d="M14.5 3.5v11a3.8 3.8 0 1 1-3-3.7"/><path d="M14.5 6.8a5.2 5.2 0 0 0 5 2"/> }
        @default { <circle cx="12" cy="12" r="4"/> }
      }
    </svg>
  `
})
export class IconComponent {
  @Input({ required: true }) name = '';
  @Input() size = 18;
  @Input() filled = false;
}
