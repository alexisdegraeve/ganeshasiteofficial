import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-ia-builder',
  templateUrl: './ia-builder.component.html',
  styleUrls: ['./ia-builder.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CommonModule, RouterModule, TranslateModule, PageHeaderComponent]
})
export class IaBuilderComponent {
  projects = [
    {
      title: 'IA_BUILDER.pokemon-uno.title',
      description: 'IA_BUILDER.pokemon-uno.description',
      image: 'assets/img/ia-builder/pokemon-uno.svg',
      class: 'project-cover',
      playUrl: 'http://uno-pokemon.ganesha.ovh/',
      githubUrl: 'https://github.com/alexisdegraeve/unopokemon',
      imageLoaded: false
    },
    {
      title: 'IA_BUILDER.wonderland-deal.title',
      description: 'IA_BUILDER.wonderland-deal.description',
      image: 'assets/img/ia-builder/wonderland-deal.svg',
      class: 'project-cover',
      playUrl: 'https://ganesha.ovh/games/wonderland-deal',
      githubUrl: 'https://github.com/alexisdegraeve/wonderland-deal',
      imageLoaded: false
    },
    {
      title: 'IA_BUILDER.christmas-shop.title',
      description: 'IA_BUILDER.christmas-shop.description',
      image: 'assets/img/ia-builder/xmas-shop.svg',
      class: 'project-cover',
      playUrl: 'http://xmas-shop.ganesha.ovh/',
      githubUrl: 'https://github.com/alexisdegraeve/xmas-shop',
      imageLoaded: false
    }
  ];

  onImageLoad(index: number): void {
    this.projects[index].imageLoaded = true;
  }

  constructor(private translate: TranslateService, private languageService: LanguageService) {
    this.languageService.currentLang$.subscribe((lang) => {
      this.translate.use(lang);
    });
  }
}
