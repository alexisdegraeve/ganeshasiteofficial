
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-animal',
  imports: [TranslateModule, PageHeaderComponent],
  templateUrl: './animal.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './animal.component.scss'
})
export class AnimalComponent {
  translationsLoaded = false;
  currentLang: string = 'en';

  constructor(private translate: TranslateService, private languageService: LanguageService) {
    this.translationsLoaded = false;
    this.languageService.currentLang$.subscribe((lang) => {
      this.currentLang = lang;
      this.translationsLoaded = false;
      this.translate.use(lang); // Mettre à jour la langue dans ngx-translate
      console.log('change language welcome ', lang)
    });

    this.translate.get('ARTIST.citation').subscribe(() => {
      this.translationsLoaded = true;
    });


    this.translate.onLangChange.subscribe(() => {
      this.translationsLoaded = true;
    });

  }
}
