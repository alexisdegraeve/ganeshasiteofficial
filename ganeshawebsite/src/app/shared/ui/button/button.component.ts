import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type AppButtonVariant = 'primary' | 'outline' | 'ghost' | 'link';
export type AppButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly variant = input<AppButtonVariant>('primary');
  readonly type = input<AppButtonType>('button');
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);
}
