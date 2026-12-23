import { Component, Input } from '@angular/core';
import { CHURCH_INFO } from './braam-data';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-cresta-map',
  standalone: true,
  imports: [IconComponent],
  template: `
    <a class="cresta-map-card" [class.compact]="compact"
       [href]="church.mapsUrl" target="_blank" rel="noopener noreferrer"
       [attr.aria-label]="isFrench ? 'Ouvrir 286 Weltevreden Rd, Cresta, Randburg dans Google Maps' : 'Open 286 Weltevreden Rd, Cresta, Randburg in Google Maps'">
      <svg class="map-svg" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="mapBlocks" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="none"/>
            <path d="M 80 0 L 0 0 0 80" fill="none" class="map-grid-line" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="640" height="420" class="map-land"/>
        <rect width="640" height="420" fill="url(#mapBlocks)" opacity="0.55"/>

        <!-- Park / greenbelt parcels -->
        <polygon points="0,0 215,0 185,115 40,145 0,105" class="map-park"/>
        <polygon points="445,250 640,210 640,420 490,420 410,335" class="map-park"/>
        <polygon points="275,20 415,10 430,90 295,105" class="map-park" opacity="0.7"/>
        <rect x="65" y="290" width="115" height="75" rx="18" class="map-park" opacity="0.65"/>

        <!-- Subtle creek -->
        <path d="M 520 -10 C 495 85, 535 160, 485 255 C 445 330, 415 385, 370 435"
              fill="none" class="map-water" stroke-width="14" stroke-linecap="round"/>

        <!-- Secondary neighborhood roads -->
        <g class="map-road-minor" fill="none" stroke-width="6" stroke-linecap="round">
          <path d="M -10 155 L 650 85"/>
          <path d="M -10 295 L 650 225"/>
          <path d="M 110 -10 L 185 430"/>
          <path d="M 465 -10 L 535 430"/>
          <path d="M 215 110 L 420 90 L 445 245"/>
          <path d="M 135 245 L 295 360"/>
        </g>

        <!-- Primary arterial: Weltevreden Rd & Beyers Naudé Dr -->
        <g class="map-road-major-casing" fill="none" stroke-width="16" stroke-linecap="round">
          <path d="M -20 220 C 160 208, 390 188, 660 152"/>
          <path d="M 335 -20 C 315 140, 285 280, 240 440"/>
        </g>
        <g class="map-road-major" fill="none" stroke-width="11" stroke-linecap="round">
          <path d="M -20 220 C 160 208, 390 188, 660 152"/>
          <path d="M 335 -20 C 315 140, 285 280, 240 440"/>
        </g>

        <!-- Subtle district & road labels -->
        <text x="58" y="68" class="map-area-label">NORTHCLIFF</text>
        <text x="488" y="64" class="map-area-label">CRESTA</text>
        <text x="478" y="348" class="map-area-label">BLACKHEATH</text>
        <text x="72" y="388" class="map-area-label">RANDBURG</text>

        <text x="115" y="206" transform="rotate(-5 115 206)" class="map-road-label">Weltevreden Rd</text>
        <text x="312" y="102" transform="rotate(-82 312 102)" class="map-road-label">Beyers Naudé Dr</text>
      </svg>

      <!-- Floating Homes.com-style interactive pin + callout -->
      <div class="map-pin-anchor">
        <div class="map-pin-callout">
          <strong>BRAAM Family Church</strong>
          <span>286 Weltevreden Rd, Cresta</span>
        </div>
        <div class="map-pin-dot">
          <span class="map-pin-pulse"></span>
          <span class="map-pin-core"><app-icon name="map-pin" [size]="16" /></span>
        </div>
      </div>

      <span class="map-open-chip">
        <span>{{ isFrench ? 'Ouvrir dans Google Maps' : 'Open in Google Maps' }}</span>
        <app-icon name="arrow-up-right" [size]="14" />
      </span>
    </a>
  `
})
export class CrestaMapComponent {
  @Input() isFrench = false;
  @Input() compact = false;
  readonly church = CHURCH_INFO;
}
