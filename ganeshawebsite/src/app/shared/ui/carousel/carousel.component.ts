import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  TemplateRef,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export interface CarouselSlideContext<T = any> {
  $implicit: T;
  index: number;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselComponent {
  readonly items = input<readonly unknown[]>([]);
  /** Délai d'autoplay en ms (0 = désactivé). */
  readonly interval = input(0);
  readonly showIndicators = input(true);
  readonly ariaLabel = input<string | null>(null);

  @ContentChild('slideTemplate', { static: true })
  slideTemplate?: TemplateRef<CarouselSlideContext>;

  protected readonly activeIndex = signal(0);
  protected readonly isPaused = signal(false);
  protected readonly slideCount = computed(() => this.items().length);
  protected readonly currentIndex = computed(() => {
    const count = this.items().length;
    return count === 0 ? 0 : Math.min(this.activeIndex(), count - 1);
  });
  protected readonly trackTransform = computed(
    () => `translateX(-${this.currentIndex() * 100}%)`,
  );

  constructor() {
    effect((onCleanup) => {
      const intervalMs = this.interval();
      const paused = this.isPaused();
      const count = this.items().length;
      if (intervalMs <= 0 || paused || count <= 1) {
        return;
      }
      const timer = setInterval(() => this.next(), intervalMs);
      onCleanup(() => clearInterval(timer));
    });
  }

  protected goTo(index: number): void {
    const count = this.items().length;
    if (count === 0) {
      return;
    }
    this.activeIndex.set(((index % count) + count) % count);
  }

  protected next(): void {
    this.goTo(this.currentIndex() + 1);
  }

  protected previous(): void {
    this.goTo(this.currentIndex() - 1);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.previous();
    } else if (event.key === 'ArrowRight') {
      this.next();
    }
  }

  /** Repli image simple quand aucun `slideTemplate` n'est projeté. */
  protected resolveSrc(item: unknown): string {
    const slide = item as { src?: string; img?: string } | null;
    return slide?.src ?? slide?.img ?? '';
  }

  protected resolveAlt(item: unknown): string {
    const slide = item as { alt?: string } | null;
    return slide?.alt ?? '';
  }
}
