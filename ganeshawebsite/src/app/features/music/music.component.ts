
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-music',
  imports: [TranslateModule, RouterModule, PageHeaderComponent],
  templateUrl: './music.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './music.component.scss'
})
export class MusicComponent {
  translationsLoaded = false;
  currentLang: string = 'en';


  musicData = [
    {
      icon: 'fa-brands fa-instagram',
      title: 'MUSIC.insta',
      description: 'MUSIC.resume-insta',
      class: 'instagram',
      href: 'https://www.instagram.com/alexisdegraeve/',
      ctaKey: 'MUSIC.btn-instagram'
    },
    {
      icon: 'fa-brands fa-youtube',
      title: 'MUSIC.youtube',
      description: 'MUSIC.resume-youtube',
      class: 'youtube',
      href: 'https://www.youtube.com/@ganeshamusicme657',
      ctaKey: 'MUSIC.btn-youtube'
    },
  ];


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
