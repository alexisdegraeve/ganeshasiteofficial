import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-brand-guidelines',
  imports: [TranslateModule, PageHeaderComponent],
  templateUrl: './brand-guidelines.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './brand-guidelines.component.scss'
})
export class BrandGuidelinesComponent {

}
