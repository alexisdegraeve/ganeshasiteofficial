import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from './core/services/theme.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements  AfterViewInit {
  darkTheme$ = this.themeService.darkThemeSource$;
  isWinterSeason = false;
  isLoading = true; // Affiche le spinner au début

  private hideLoader() {
    if (!this.isLoading) return;
    this.isLoading = false;
    const loader = document.getElementById('app-loading');
    if (loader) {
      loader.remove();
    }
    this.cdr.detectChanges();
  }

  constructor(private themeService: ThemeService,private translate: TranslateService, private cdr: ChangeDetectorRef) {
    // Vérifiez si la date actuelle est entre le 1er décembre et le 10 janvier
    const currentDate = new Date();
    const startDate = new Date(currentDate.getFullYear(), 11, 1); // 1er décembre
    const endDate = new Date(currentDate.getFullYear() + 1, 0, 10); // 10 janvier
    this.isWinterSeason = false; //(currentDate >= startDate && currentDate <= endDate);
    // this language will be used as a fallback when a translation isn't found in the current language
    translate.setDefaultLang('en');
    // the lang to use, if the lang isn't available, it will use the current loader to get them
    translate.use('en');
  }
  ngAfterViewInit(): void {
    // setTimeout(() => {
    //   this.isLoading = false;
    //   this.cdr.detectChanges(); // Déclenche un check manuel
    // });

        this.translate.use(this.translate.getBrowserLang() || 'en').subscribe({
      next: () => { /* passe par ici après chargement */ },
      complete: () => {
        this.hideLoader();
      },
      error: () => {
        this.hideLoader(); // même si échec
      }
    });
  }


}
