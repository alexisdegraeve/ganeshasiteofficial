import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

export interface ChannelVideo {
  title: string;
  description: string;
  /** Renseigner l'id YouTube (ex. « dQw4w9WgXcQ ») : la vidéo s'affiche alors directement dans la page. Vide = vignette d'attente. */
  youtubeId?: string;
}

export interface ChannelTab {
  id: string;
  label: string;
  icon: string;
  videos: ChannelVideo[];
}

@Component({
  selector: 'app-youtube',
  imports: [TranslateModule, PageHeaderComponent],
  templateUrl: './youtube.component.html',
  styleUrl: './youtube.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class YoutubeComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly channelUrl = 'https://www.youtube.com/@ganeshamusicme657';
  protected readonly selectedTab = signal(0);

  // Vignettes factices : remplacer titre, description et youtubeId par les vraies vidéos.
  readonly tabs: ChannelTab[] = [
    {
      id: 'francais',
      label: 'Français',
      icon: 'bi-chat-text',
      videos: [
        { title: 'Bienvenue sur la chaîne', description: 'Présentation en français : qui je suis, ce que je partage et pourquoi cette chaîne existe.' },
        { title: "Coulisses d'un projet", description: "Retour sur la conception d'un projet, de l'idée aux premières maquettes." },
        { title: 'Questions & réponses', description: 'Je réponds à vos questions sur le design, le code et la 3D.' },
      ],
    },
    {
      id: 'blender',
      label: 'Blender',
      icon: 'bi-box',
      videos: [
        { title: 'Premiers pas en 3D', description: 'Modéliser et éclairer une première scène dans Blender, pas à pas.' },
        { title: 'Hommage à Magritte : la pipe', description: 'Recréer « Ceci n\'est pas une pipe » en 3D : formes simples, éclairage doux.' },
        { title: 'Rendre une scène propre', description: 'Matériaux, ombres et rendu final : mes réglages favoris.' },
      ],
    },
    {
      id: 'python',
      label: 'Python',
      icon: 'bi-filetype-py',
      videos: [
        { title: 'Python pour les designers', description: 'Automatiser des petites tâches répétitives avec quelques scripts simples.' },
        { title: 'Générer des visuels avec le code', description: 'Explorer les formes et les couleurs en générant des images par programme.' },
        { title: 'Petit outil, grande aide', description: 'Un script maison pour renommer et organiser des fichiers en un clic.' },
      ],
    },
    {
      id: 'angular',
      label: 'Angular',
      icon: 'bi-filetype-js',
      videos: [
        { title: 'Mon portfolio en Angular', description: 'Comment ce site est construit : composants standalone, signaux et Design System.' },
        { title: 'Design System maison', description: 'Boutons, cartes et tokens : unifier l\'interface pas à pas.' },
        { title: 'Astuces Angular du quotidien', description: 'Petites techniques qui changent la vie au quotidien en développement front-end.' },
      ],
    },
  ];

  protected selectTab(index: number): void {
    this.selectedTab.set(index);
  }

  /** URL d'intégration YouTube (iframe) — nulle tant que youtubeId est vide. */
  protected embedUrl(video: ChannelVideo): SafeResourceUrl | null {
    return video.youtubeId
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${video.youtubeId}`)
      : null;
  }

  protected watchUrl(video: ChannelVideo): string {
    return video.youtubeId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : this.channelUrl;
  }
}
