import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';

export interface ChannelVideo {
  /** Titre exact de la vidéo sur la chaîne. */
  title: string;
  /** Renseigner l'id YouTube (ex. « dQw4w9WgXcQ ») : miniature réelle + lecture embeddée au clic sur la vignette. Vide = vignette d'attente. */
  youtubeId?: string;
  /** Durée affichée sur la miniature, comme sur YouTube (ex. « 13:07 »). */
  duration?: string;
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

  readonly channelUrl = 'https://www.youtube.com/@alexisdegraeve5';
  protected readonly selectedTab = signal(0);
  /** Vidéo dont le lecteur embeddé remplace la miniature (null = toutes les miniatures). */
  protected readonly playingId = signal<string | null>(null);

  // Vidéos réelles de la chaîne (@alexisdegraeve5, titres et durées
  // d'origine) ; le reste est disponible via « Voir la chaîne YouTube ».
  // Français : 12 leçons les plus vues. Blender : d'abord les 6 tutoriels
  // les plus vus (dont la chaussure Louboutin), puis les 6 créations
  // récentes. Python / Angular : les 6 plus récentes.
  readonly tabs: ChannelTab[] = [
    {
      id: 'francais',
      label: 'Français',
      icon: 'bi-chat-text',
      videos: [
        { title: '🇫🇷 TOUT, TOUS, TOUTE ou TOUTES ? 🤔 | TOUX, TOUTS… Toutes les différences | A2-B1', youtubeId: 'VYGBZGgxbRc', duration: '15:12' },
        { title: '🇫🇷 VERS ou ENVERS ? 🤔 | Quelle différence ? | Français A2-B1', youtubeId: 'qwSQCNjpONo', duration: '4:40' },
        { title: '🇫🇷 PASSÉ COMPOSÉ ou IMPARFAIT ? 🤔 | Comprendre la différence en français', youtubeId: 'l6vq2OpIRHo', duration: '10:25' },
        { title: '🇫🇷 Les PRÉPOSITIONS DE LIEU en français 📍 | SUR, SOUS, DANS, DEVANT… | A1-A2', youtubeId: 'NhG0gfG1XCE', duration: '5:03' },
        { title: 'French Verbs 🇫🇷 | First Group Verbs (-ER) Conjugation Explained (A1)', youtubeId: 'oKQACbiHh2A', duration: '7:22' },
        { title: 'French B2 🇫🇷 | Le Subjonctif expliqué simplement (règles + erreurs)', youtubeId: 'IzmDiBXYmSU', duration: '5:36' },
        { title: 'French B2 🇫🇷 | L’écologie au quotidien 🌍 (Conseils, cause & conséquence)', youtubeId: 'JjVMw80WqDI', duration: '8:14' },
        { title: 'French Grammar 🇫🇷 | COD Explained + Agreement Rules (B1)', youtubeId: 'TL7zEaz4R7s', duration: '6:08' },
        { title: 'French Pronunciation 🇫🇷 | Accents Explained + Easy Guide (A1 Beginners)', youtubeId: 'KK1-vDz3G2o', duration: '10:00' },
        { title: 'Learn How to Introduce Yourself in French | French A1 Beginner Lesson', youtubeId: 'GnYzrSvJ7Sc', duration: '10:28' },
        { title: 'Apprendre le français avec Le Petit Prince 🇫🇷 | Lecture, vocabulaire et exercices (A2)', youtubeId: 'JcHgjhGptiA', duration: '9:39' },
        { title: 'French B2 🇫🇷 | Les connecteurs logiques (structurer son discours + parler naturellement)', youtubeId: 'HMdMg_mA9Q0', duration: '5:26' },
      ],
    },
    {
      id: 'blender',
      label: 'Blender',
      icon: 'bi-box',
      videos: [
        { title: 'Blender Quick Tutorial – UV Unwrap a Box in 5 Minutes 📦', youtubeId: 'pfX8Zt1Ws48', duration: '4:05' },
        { title: 'Blender Tutorial 👠 | Elegant High Heel (Pump) Modeling & Materials', youtubeId: 'tolco0WJPKk', duration: '35:31' },
        { title: 'Blender Animation Tutorial 🎬 | Bouncing Ball with Squash & Stretch (Beginner)', youtubeId: '_H5hrJr86YU', duration: '6:57' },
        { title: '💧 Blender Quick Tutorial: Kitchen Sink Water Animation', youtubeId: 'lUjmi-ENz3E', duration: '6:42' },
        { title: 'Blender Modeling Tutorial 🌱 | Watering Can from Blender Fundamentals', youtubeId: 'PXwaqqW9C70', duration: '50:03' },
        { title: 'Blender Tutorial 🍌 | Realistic Banana Modeling & Texture Painting', youtubeId: 'DS6sViS65FQ', duration: '21:58' },
        { title: "🏋️‍♂️ Goku's Perfect Squat ⚡ (3D Fan Art)", youtubeId: 'i7kA49uZ5N8', duration: '0:32' },
        { title: '⚡ Mickey Mouse plays hopscotch! 🐭 (Blender 3D Fan Art)', youtubeId: 'V8B-Xi30UNE', duration: '0:27' },
        { title: 'I Created a Flawless 3D Son Goku in Blender! 🐉🔥', youtubeId: 'jxRcCvh6YrU', duration: '0:22' },
        { title: 'Papa Smurf in Blender 💙 (Unofficial Fan Art)', youtubeId: 'ayQUsl99f4s', duration: '0:32' },
        { title: 'THE SMURFETTE 3D! 💙 (Unofficial Fan Art)', youtubeId: 'KxJc_VXPL5Q', duration: '0:22' },
        { title: 'Goldorak 3D Animation Breakdown – Built in Blender 🚀', youtubeId: 'B6S3_sWtMjE', duration: '0:21' },
      ],
    },
    {
      id: 'python',
      label: 'Python',
      icon: 'bi-filetype-py',
      videos: [
        { title: 'LeetCode 11 – Container With Most Water in Python 🐍 | Brute Force vs Two Pointers', youtubeId: 'j0qZM-Bwn1U', duration: '7:27' },
        { title: 'LeetCode 54 – Spiral Matrix in Python 🐍 | Naive & Recursive Solutions Explained', youtubeId: 'nIMojkh1NGs', duration: '11:38' },
        { title: 'Codewars Python Challenge – Is It a Triangular Number? 🔺 | Two Solutions Explained', youtubeId: '6Q-whnJHf6M', duration: '12:46' },
        { title: 'LeetCode 238 🐍 Product of Array Except Self | O(n²) to O(n) Explained', youtubeId: 'od28sLvhdU8', duration: '9:02' },
        { title: '🐍 Python Recursion Explained | Factorial, Fibonacci & Memoization', youtubeId: 'HT8-wrJA-c4', duration: '11:40' },
        { title: '🐍 Python File Handling Explained | Read, Write, Append & File Modes', youtubeId: 'HYpWjBQZpp8', duration: '5:50' },
      ],
    },
    {
      id: 'angular',
      label: 'Angular',
      icon: 'bi-filetype-js',
      videos: [
        { title: 'Angular Input & Output Explained 🐵 | Parent-Child Component Communication (Modern Angular)', youtubeId: 'lHyRi7yFY2A', duration: '13:07' },
        { title: '🚀 Discover Angular Signals and understand how reactivity works in modern Angular!', youtubeId: '1VS5LLdWwuQ', duration: '9:17' },
        { title: 'Angular 21 Tutorial 🧮 | Build a Calculator App (Signals + SCSS + Bootstrap)', youtubeId: 'DnjfBaTWTqY', duration: '57:56' },
        { title: 'Mastering Material Angular Design: Exploring Dark Mode and Light Mode with Striking Palettes', youtubeId: 'Yn8HfQX3CQg', duration: '45:20' },
        { title: 'Tutorial - How to use Bootstrap 5 with Angular (Part II)', youtubeId: '2soGAriwIy8', duration: '37:12' },
        { title: 'Tutorial - How to use Bootstrap 5 with Angular', youtubeId: 'TeoyxWxg3Ak', duration: '27:09' },
      ],
    },
  ];

  protected selectTab(index: number): void {
    this.selectedTab.set(index);
    // Refermer le lecteur embeddé éventuel de l'onglet précédent.
    this.playingId.set(null);
  }

  /** Clic sur la miniature : la vidéo démarre en embeddé dans la vignette. */
  protected play(video: ChannelVideo): void {
    if (video.youtubeId) {
      this.playingId.set(video.youtubeId);
    }
  }

  /** Miniature d'origine de la vidéo sur la chaîne (hq720). */
  protected thumbUrl(video: ChannelVideo): string {
    return video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/hq720.jpg` : '';
  }

  /** URL d'intégration YouTube (iframe), lecture automatique après clic. */
  protected embedUrl(video: ChannelVideo): SafeResourceUrl | null {
    return video.youtubeId
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${video.youtubeId}?rel=0&autoplay=1`)
      : null;
  }

  protected watchUrl(video: ChannelVideo): string {
    return video.youtubeId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : this.channelUrl;
  }
}
