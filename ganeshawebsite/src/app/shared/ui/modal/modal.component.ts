import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  effect,
  input,
  model,
  untracked,
} from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class ModalComponent implements OnDestroy {
  /** Ouverture pilotée en two-way binding : `[(open)]="isOpen"`. */
  readonly open = model(false);
  readonly ariaLabel = input<string | null>(null);
  readonly closeLabel = input('Close');

  constructor() {
    effect(() => {
      const isOpen = this.open();
      untracked(() => this.toggleBodyScroll(isOpen));
    });
  }

  ngOnDestroy(): void {
    this.toggleBodyScroll(false);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected onEscape(): void {
    if (this.open()) {
      this.close();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  private toggleBodyScroll(isOpen: boolean): void {
    if (typeof document === 'undefined') {
      return;
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
}
