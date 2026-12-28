import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

interface Persona {
  id: number;
  name: string;
  age: number;
  role: string;
  context: string;
  painPoint: string;
  goal: string;
  icon: string;
}

interface WireframeItem {
  id: number;
  title: string;
  img: string;
  desktop?: boolean;
}

interface TaskItem {
  id: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-ux-case-ganesha-music',
  imports: [CommonModule, RouterModule],
  templateUrl: './ux-case-ganesha-music.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ux-case-ganesha-music.component.scss'
})
export class UxCaseGaneshaMusicComponent {
  readonly personas: Persona[] = [
    {
      id: 1,
      name: 'Liam',
      age: 26,
      role: 'Graphic Designer',
      context: 'Listens to music while working and likes discovering new artists.',
      painPoint: 'Needs quick access to live stations without breaking focus.',
      goal: 'Discover artists and switch live radio easily during work sessions.',
      icon: 'bi-headphones'
    },
    {
      id: 2,
      name: 'Emma',
      age: 32,
      role: 'Marketing Specialist',
      context: 'Uses music platforms on desktop for videos and curated listening.',
      painPoint: 'Finds subscription options unclear when comparing plans.',
      goal: 'Watch music videos and choose the right premium plan with confidence.',
      icon: 'bi-music-note-beamed'
    },
    {
      id: 3,
      name: 'Marc',
      age: 45,
      role: 'Freelance Consultant',
      context: 'Uses the platform across devices and values clear, accessible interfaces.',
      painPoint: 'Struggles when plans are differentiated by color only.',
      goal: 'Understand memberships quickly through accessible visual cues.',
      icon: 'bi-broadcast'
    }
  ];

  readonly wireframes: WireframeItem[] = [
    { id: 1, title: 'Menu (Mobile)', img: 'assets/img/ux/ganesha-music/wireframe-menu.png' },
    { id: 2, title: 'Artists (Mobile)', img: 'assets/img/ux/ganesha-music/wireframe-artists.png' },
    { id: 3, title: 'Live (Mobile)', img: 'assets/img/ux/ganesha-music/wireframe-live.png' },
    { id: 4, title: 'Videos (Desktop)', img: 'assets/img/ux/ganesha-music/wireframe-videos.png', desktop: true },
    { id: 5, title: 'Memberships (Desktop)', img: 'assets/img/ux/ganesha-music/wireframe-memberships.png', desktop: true }
  ];

  readonly highFidelity: WireframeItem[] = [
    { id: 1, title: 'Menu (Mobile)', img: 'assets/img/ux/ganesha-music/high-menu.png' },
    { id: 2, title: 'Artists (Mobile)', img: 'assets/img/ux/ganesha-music/high-artists.png' },
    { id: 3, title: 'Live (Mobile)', img: 'assets/img/ux/ganesha-music/high-live.png' },
    { id: 4, title: 'Videos (Desktop)', img: 'assets/img/ux/ganesha-music/high-videos.png', desktop: true },
    { id: 5, title: 'Memberships (Desktop)', img: 'assets/img/ux/ganesha-music/high-memberships.png', desktop: true }
  ];

  readonly tasks: TaskItem[] = [
    { id: 1, title: 'Browse artists', description: 'Search artists and filter them alphabetically.' },
    { id: 2, title: 'Listen to live radio', description: 'Play, pause, and switch between live radio stations.' },
    { id: 3, title: 'Manage favorites', description: 'Save and quickly access up to five favorite stations.' },
    { id: 4, title: 'Watch videos', description: 'Search and watch music videos on desktop.' },
    { id: 5, title: 'Choose membership', description: 'Compare plans and select a subscription with confidence.' },
    { id: 6, title: 'Accessibly compare plans', description: 'Distinguish plans using size and icons, not color only.' }
  ];
}
