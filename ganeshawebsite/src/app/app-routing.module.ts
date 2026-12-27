import { UxCasesComponent } from './features/ux/ux-cases/ux-cases.component';
import { ArtistComponent } from './features/artist/artist.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PortfolioComponent } from './features/portfolio/portfolio.component';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { GalleryArchComponent } from './features/galleries/gallery-arch/gallery-arch.component';
import { GalleryLogoComponent } from './features/galleries/gallery-logo/gallery-logo.component';
import { Gallery3dComponent } from './features/galleries/gallery3d/gallery3d.component';
import { BusinessCardComponent } from './features/galleries/business-card/business-card.component';
import { MockupsComponent } from './features/galleries/mockups/mockups.component';
import { WelcomeComponent } from './features/home/welcome.component';
import { GamesComponent } from './features/games/games.component';
import { IaBuilderComponent } from './features/ia-builder/ia-builder.component';
import { DesignerComponent } from './features/designer/designer.component';
import { MusicComponent } from './features/music/music.component';
import { AnimalComponent } from './features/galleries/animal/animal.component';
import { HumanComponent } from './features/galleries/human/human.component';
import { AdobePhotoshopComponent } from './features/design-tools/adobe-photoshop/adobe-photoshop.component';
import { FigmaComponent } from './features/design-tools/figma/figma.component';
import { AdobeIllustratorComponent } from './features/design-tools/adobe-illustrator/adobe-illustrator.component';
import { BrandGuidelinesComponent } from './features/brand-guidelines/brand-guidelines.component';
import { CreditsComponent } from './features/credits/credits.component';
import { AdobeInDesignComponent } from './features/design-tools/adobe-in-design/adobe-in-design.component';
import { DrawComponent } from './features/design-tools/draw/draw.component';
import { YoutubeComponent } from './features/youtube/youtube.component';
import { UxCaseGaneshaSudokuComponent } from './features/ux/ganesha-sudoku/ux-case-ganesha-sudoku.component';
import { UxCaseGaneshaBattlefieldComponent } from './features/ux/ganesha-battlefield/ux-case-ganesha-battlefield.component';
import { UxCaseGaneshaFitComponent } from './features/ux/ganesha-fit/ux-case-ganesha-fit.component';
import { UxCaseGaneshaMusicComponent } from './features/ux/ganesha-music/ux-case-ganesha-music.component';

const routes: Routes = [
  { path: '', component: WelcomeComponent }, // Redirige vers Welcome par défaut
  { path: 'welcome', component: WelcomeComponent },
  { path: 'artist', component: ArtistComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'galleryarch', component: GalleryArchComponent },
  { path: 'gallerylogo', component: GalleryLogoComponent },
  { path: 'gallery3D', component: Gallery3dComponent },
  { path: 'businessCard', component: BusinessCardComponent },
  { path: 'mockups', component: MockupsComponent },
  { path: 'games', component: GamesComponent },
  { path: 'ia-builder', component: IaBuilderComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'designer', component: DesignerComponent },
  { path: 'music', component: MusicComponent },
  { path: 'animal', component: AnimalComponent },
  { path: 'human', component: HumanComponent },
  { path: 'photoshop', component: AdobePhotoshopComponent },
  { path: 'indesign', component: AdobeInDesignComponent },
  { path: 'figma', component: FigmaComponent },
  { path: 'draw', component: DrawComponent },
  { path: 'ma-chaine', component: YoutubeComponent },
  { path: 'illustrator', component: AdobeIllustratorComponent },
  { path: 'brandguidelines', component: BrandGuidelinesComponent },
  { path: 'ux-cases', component: UxCasesComponent },
  { path: '3d-live', loadComponent: () => import('./features/three-d-live/three-d-live.component').then(m => m.ThreeDLiveComponent) },
  {
    path: 'features/ux-cases/ganesha-music',
    component: UxCaseGaneshaMusicComponent
  },
    {
    path: 'features/ux-cases/ganesha-fit',
    component: UxCaseGaneshaFitComponent
  },
  {
    path: 'features/ux-cases/ganesha-sudoku',
    component: UxCaseGaneshaSudokuComponent
  },
  {
    path: 'features/ux-cases/ganesha-battlefield',
    component: UxCaseGaneshaBattlefieldComponent
  },
  { path: 'credits', component: CreditsComponent },
  { path: '**', component: NotfoundComponent } // Route 404 pour URL incorrecte
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
