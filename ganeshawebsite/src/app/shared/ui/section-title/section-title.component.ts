import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type AppSectionTitleLevel = 1 | 2 | 3;
export type AppSectionTitleAlign = 'start' | 'center';

@Component({
  selector: 'app-section-title',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.scss',
})
export class SectionTitleComponent {
  readonly level = input<AppSectionTitleLevel>(2);
  readonly eyebrow = input<string | null>(null);
  readonly align = input<AppSectionTitleAlign>('start');
}
