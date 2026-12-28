import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';
import { RouterModule } from '@angular/router';

import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/core/services/language.service';

interface UxCaseItem {
  route: string;
  titleKey: string;
  descriptionKey: string;
  image?: string;
  imageAltKey: string;
  categoryKey: string;
  tagKeys: string[];
  accent: 'music' | 'fit' | 'sudoku' | 'battlefield';
}

@Component({
  selector: 'app-ux-cases',
  imports: [RouterModule, TranslateModule, PageHeaderComponent],
  templateUrl: './ux-cases.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ux-cases.component.scss'
})
export class UxCasesComponent {
  uxCases: UxCaseItem[] = [
    {
      route: '/features/ux-cases/ganesha-music',
      titleKey: 'UX_CASES.ganeshaMusic.title',
      descriptionKey: 'UX_CASES.ganeshaMusic.description',
      image: 'assets/img/ganesha_music.jpg',
      imageAltKey: 'UX_CASES.ganeshaMusic.imageAlt',
      categoryKey: 'UX_CASES.categories.webApp',
      tagKeys: ['UX_CASES.tags.wireframes', 'UX_CASES.tags.ui'],
      accent: 'music'
    },
    {
      route: '/features/ux-cases/ganesha-fit',
      titleKey: 'UX_CASES.ganeshaFit.title',
      descriptionKey: 'UX_CASES.ganeshaFit.description',
      image: 'assets/img/ganesha_battleship.jpg',
      imageAltKey: 'UX_CASES.ganeshaFit.imageAlt',
      categoryKey: 'UX_CASES.categories.website',
      tagKeys: ['UX_CASES.tags.userJourney', 'UX_CASES.tags.wireframes'],
      accent: 'fit'
    },
    {
      route: '/features/ux-cases/ganesha-sudoku',
      titleKey: 'UX_CASES.ganeshaSudoku.title',
      descriptionKey: 'UX_CASES.ganeshaSudoku.description',
      image: 'assets/img/ganesha_sudoku.jpg',
      imageAltKey: 'UX_CASES.ganeshaSudoku.imageAlt',
      categoryKey: 'UX_CASES.categories.game',
      tagKeys: ['UX_CASES.tags.ergonomics', 'UX_CASES.tags.responsive'],
      accent: 'sudoku'
    },
    {
      route: '/features/ux-cases/ganesha-battlefield',
      titleKey: 'UX_CASES.ganeshaBattlefield.title',
      descriptionKey: 'UX_CASES.ganeshaBattlefield.description',
      image: 'assets/img/ganesha_battleship.jpg',
      imageAltKey: 'UX_CASES.ganeshaBattlefield.imageAlt',
      categoryKey: 'UX_CASES.categories.game',
      tagKeys: ['UX_CASES.tags.visualHierarchy', 'UX_CASES.tags.feedback'],
      accent: 'battlefield'
    }
  ];

  constructor(private translate: TranslateService, private languageService: LanguageService) {
    this.languageService.currentLang$.subscribe((lang) => {
      this.translate.use(lang);
    });
  }
}
