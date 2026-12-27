import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

interface ColorToken {
  name: string;
  hex: string;
  token: string;
  usageKey: string;
  textOn: 'light' | 'dark';
}

interface ColorGroup {
  labelKey: string;
  items: ColorToken[];
}

interface TypeToken {
  label: string;
  sampleKey: string;
  font: string;
  size: string;
  weight: string;
  lineHeight: string;
  sampleClass: string;
}

interface ScaleToken {
  name: string;
  value: string;
  px: number;
}

@Component({
  selector: 'app-brand-guidelines',
  imports: [RouterModule, TranslateModule],
  templateUrl: './brand-guidelines.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './brand-guidelines.component.scss'
})
export class BrandGuidelinesComponent {
  copiedHex = signal<string | null>(null);

  readonly colorGroups: ColorGroup[] = [
    {
      labelKey: 'BRAND_GUIDELINES.colors.primary',
      items: [
        { name: 'Sky Deep', hex: '#23384E', token: '--ux-color-sky-deep', usageKey: 'BRAND_GUIDELINES.colors.usage.skyDeep', textOn: 'dark' },
        { name: 'Action', hex: '#2F7FC4', token: '--ux-color-action', usageKey: 'BRAND_GUIDELINES.colors.usage.action', textOn: 'dark' },
        { name: 'Sky', hex: '#6ABBF9', token: '--ux-color-sky', usageKey: 'BRAND_GUIDELINES.colors.usage.sky', textOn: 'light' },
        { name: 'White', hex: '#FFFFFF', token: '--ux-color-white', usageKey: 'BRAND_GUIDELINES.colors.usage.white', textOn: 'light' }
      ]
    },
    {
      labelKey: 'BRAND_GUIDELINES.colors.surfaces',
      items: [
        { name: 'Surface Dark', hex: '#1C3049', token: '--ux-color-surface-dark', usageKey: 'BRAND_GUIDELINES.colors.usage.surfaceDark', textOn: 'dark' },
        { name: 'Cloud', hex: '#F6F9FC', token: '--ux-color-cloud', usageKey: 'BRAND_GUIDELINES.colors.usage.cloud', textOn: 'light' },
        { name: 'Surface Soft', hex: '#EEF4FA', token: '--ux-color-surface-soft', usageKey: 'BRAND_GUIDELINES.colors.usage.surfaceSoft', textOn: 'light' },
        { name: 'Footer BG', hex: '#3B638B', token: '--ux-color-footer-bg', usageKey: 'BRAND_GUIDELINES.colors.usage.footerBg', textOn: 'dark' }
      ]
    },
    {
      labelKey: 'BRAND_GUIDELINES.colors.textAndUi',
      items: [
        { name: 'Ink', hex: '#101820', token: '--ux-color-ink', usageKey: 'BRAND_GUIDELINES.colors.usage.ink', textOn: 'dark' },
        { name: 'Muted', hex: '#4A5B6A', token: '--ux-color-muted', usageKey: 'BRAND_GUIDELINES.colors.usage.muted', textOn: 'dark' },
        { name: 'Sky Soft', hex: '#C6DDED', token: '--ux-color-sky-soft', usageKey: 'BRAND_GUIDELINES.colors.usage.skySoft', textOn: 'light' },
        { name: 'Sun', hex: '#FFC600', token: '--ux-color-sun', usageKey: 'BRAND_GUIDELINES.colors.usage.sun', textOn: 'light' }
      ]
    }
  ];

  readonly typeScale: TypeToken[] = [
    { label: 'H1', sampleKey: 'BRAND_GUIDELINES.typography.sampleH1', font: 'Segoe UI', size: 'clamp(2rem, 4vw, 3.25rem)', weight: '700', lineHeight: '1.2', sampleClass: 'type-h1' },
    { label: 'H2', sampleKey: 'BRAND_GUIDELINES.typography.sampleH2', font: 'Segoe UI', size: '2rem', weight: '700', lineHeight: '1.2', sampleClass: 'type-h2' },
    { label: 'H3', sampleKey: 'BRAND_GUIDELINES.typography.sampleH3', font: 'Segoe UI', size: '1.5rem', weight: '600', lineHeight: '1.2', sampleClass: 'type-h3' },
    { label: 'Body', sampleKey: 'BRAND_GUIDELINES.typography.sampleBody', font: 'Segoe UI', size: '1rem', weight: '400', lineHeight: '1.7', sampleClass: 'type-body' },
    { label: 'Quote', sampleKey: 'BRAND_GUIDELINES.typography.sampleQuote', font: 'Merriweather', size: '1.75rem', weight: '400', lineHeight: '1.7', sampleClass: 'type-quote' },
    { label: 'Small / Meta', sampleKey: 'BRAND_GUIDELINES.typography.sampleSmall', font: 'Segoe UI', size: '0.875rem', weight: '500', lineHeight: '1.5', sampleClass: 'type-small' }
  ];

  readonly spacingScale: ScaleToken[] = [
    { name: 'space-1', value: '0.25rem', px: 4 },
    { name: 'space-2', value: '0.5rem', px: 8 },
    { name: 'space-3', value: '0.75rem', px: 12 },
    { name: 'space-4', value: '1rem', px: 16 },
    { name: 'space-5', value: '1.5rem', px: 24 },
    { name: 'space-6', value: '2rem', px: 32 },
    { name: 'space-7', value: '3rem', px: 48 },
    { name: 'space-8', value: '4rem', px: 64 }
  ];

  readonly radiusScale: ScaleToken[] = [
    { name: 'radius-sm', value: '0.25rem', px: 4 },
    { name: 'radius-md', value: '0.5rem', px: 8 },
    { name: 'radius-lg', value: '0.75rem', px: 12 },
    { name: 'radius-pill', value: '999px', px: 999 }
  ];

  async copyHex(hex: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(hex);
      this.copiedHex.set(hex);
      window.setTimeout(() => {
        if (this.copiedHex() === hex) {
          this.copiedHex.set(null);
        }
      }, 1500);
    } catch {
      this.copiedHex.set(null);
    }
  }

  scrollTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  contrastLabel(hex: string): string {
    const ratioWhite = this.contrastRatio(hex, '#FFFFFF');
    const ratioInk = this.contrastRatio(hex, '#101820');
    const useOnWhite = ratioWhite >= ratioInk;
    const ratio = useOnWhite ? ratioWhite : ratioInk;
    const target = useOnWhite ? 'white' : 'ink';
    const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Fail';
    return `${level} ${target} (${ratio.toFixed(1)}:1)`;
  }

  private contrastRatio(hexA: string, hexB: string): number {
    const l1 = this.luminance(hexA);
    const l2 = this.luminance(hexB);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  private luminance(hex: string): number {
    const rgb = this.hexToRgb(hex);
    const channels = [rgb.r, rgb.g, rgb.b].map((value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  private hexToRgb(hex: string): { r: number; g: number; b: number } {
    const clean = hex.replace('#', '');
    const value = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean;
    const num = parseInt(value, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }
}
