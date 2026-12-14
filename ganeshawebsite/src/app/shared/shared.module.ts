import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ThemeService } from '../core/services/theme.service';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { PageHeaderComponent } from './ui/page-header/page-header.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    PageHeaderComponent,
    TranslateModule.forChild({
      defaultLanguage: 'en'
    })
  ],
  exports : [
    HeaderComponent,
    FooterComponent,
    PageHeaderComponent,
    CommonModule,
    TranslateModule
  ],
  providers: [
    ThemeService
  ]
})
export class SharedModule { }
