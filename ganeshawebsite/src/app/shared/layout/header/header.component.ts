import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  protected darkTheme: boolean = true;
  currentLang: string = 'en';
  translationsLoaded = false;
  isDesktop = window.innerWidth >= 992;

  menuItems = [
    {
      url: '/welcome',  // Chemin vers la page d'accueil
      icon: 'bi-house-door',
      title: 'MENU.home',
      description: 'MENU.home-description',
      visibleOn: 'both'  // 'both' signifie visible sur desktop et mobile
    },
    {
      url: '/artist',  // Chemin vers la page d'accueil
      icon: 'bi-easel-fill',
      title: 'MENU.artist',
      description: 'MENU.artist-description',
      visibleOn: 'both'  // 'both' signifie visible sur desktop et mobile
    },
    {
      url: '/portfolio',  // Chemin vers la page portfolio
      icon: 'bi-briefcase',
      title: 'MENU.portfolio',
      description: 'MENU.portfolio-description',
      visibleOn: 'both'
    },
    {
      url: '/about',  // Chemin vers la page about
      icon: 'bi-person',
      title: 'MENU.about',
      description: 'MENU.about-description',
      visibleOn: 'both'
    },
    {
      url: '/contact',  // Chemin vers la page contact
      icon: 'bi-envelope',
      title: 'MENU.contact',
      description: 'MENU.contact-description',
      visibleOn: 'both'
    },
    {
      url: '/ma-chaine',  // Chemin vers la page ma chaîne (YouTube)
      icon: 'bi-youtube',
      title: 'MENU.youtube',
      description: 'MENU.youtube-description',
      visibleOn: 'both'
    },
    {
      url: '/3d-live',
      icon: 'bi-box',
      title: 'MENU.3d-live',
      description: 'MENU.3d-live',
      visibleOn: 'both'
    }
  ];

  constructor(private themeService: ThemeService, private languageService: LanguageService, private translate: TranslateService) {  // Injectez le router et le ThemeService
    window.addEventListener('resize', () => {
      this.isDesktop = window.innerWidth >= 992;
    });
    this.themeService.darkThemeSource$.subscribe((theme) => {
      this.darkTheme = theme;
    });
    this.languageService.currentLang$.subscribe((lang) => {
      this.translationsLoaded = false;
      this.currentLang = lang;
      this.translate.use(lang); // Mettre à jour la langue dans ngx-translate
      setTimeout(() => {
        this.translationsLoaded = true;
    }, 300); // 300ms de délai pour éviter un effet de latence visuelle
    });

    this.translate.get('MENU.home').subscribe(() => {
      this.translationsLoaded = true;
    });

    this.translate.onLangChange.subscribe(() => {
      setTimeout(() => {
        this.translationsLoaded = true;
    }, 300); // 300ms de délai pour éviter un effet de latence visuelle
    });

  }

  // Mobile uniquement : referme le menu apres le clic sur un lien.
  closeMobileMenu() {
    if (window.innerWidth >= 992) return;
    document.getElementById('navbarNav')?.classList.remove('show');
    document.querySelector('.navbar-toggler')?.setAttribute('aria-expanded', 'false');
  }

  // Changer de langue
  switchLanguage(lang: string) {
    this.languageService.setLanguage(lang);
  }


  switchTheme() {
    this.themeService.toggleDarkTheme();
  }

}
