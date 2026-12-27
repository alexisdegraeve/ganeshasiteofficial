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
      image: 'assets/img/uno-ganesha.png', // TODO: Remplacer par une capture du Pokemon UNO
      class: 'project-contain',
      playUrl: '', // TODO: URL du jeu Pokemon UNO (ex: https://pokemon-uno.ganesha.ovh)
      githubUrl: '', // TODO: URL du repo GitHub Pokemon UNO
      imageLoaded: false
    },
    {
      title: 'IA_BUILDER.ganopoly.title',
      description: 'IA_BUILDER.ganopoly.description',
      image: 'assets/img/logo-ganopoly-deal.svg', // TODO: Remplacer par une capture du Ganopoly
      class: 'project-contain ganopoly',
      playUrl: '', // TODO: URL du jeu Ganopoly
      githubUrl: '', // TODO: URL du repo GitHub Ganopoly
      imageLoaded: false
    },
    {
      title: 'IA_BUILDER.christmas-shop.title',
      description: 'IA_BUILDER.christmas-shop.description',
      image: 'assets/img/portfolio/preview/digital_creation.png', // TODO: Remplacer par une capture du site vitrine de Noël
      class: 'project-cover',
      playUrl: '', // TODO: URL du site vitrine de Noël (sous-domaine OVH)
      githubUrl: '', // TODO: URL du repo GitHub vitrine de Noël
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
