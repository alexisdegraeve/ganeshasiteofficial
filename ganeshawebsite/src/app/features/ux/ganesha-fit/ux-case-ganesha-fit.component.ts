import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

interface Persona {
  id: number;
  name: string;
  age: number;
  role: string;
  goal: string;
  friction: string;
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
  selector: 'app-ux-case-ganesha-fit',
  imports: [CommonModule, RouterModule],
  templateUrl: './ux-case-ganesha-fit.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ux-case-ganesha-fit.component.scss'
})
export class UxCaseGaneshaFitComponent {
  readonly personas: Persona[] = [
    {
      id: 1,
      name: 'Alex',
      age: 28,
      role: 'Software Engineer',
      goal: 'Stay active with flexible classes near home.',
      friction: 'Needs to compare clubs and schedules quickly before committing.',
      icon: 'bi-person-circle'
    },
    {
      id: 2,
      name: 'Sophie',
      age: 34,
      role: 'Marketing Manager',
      goal: 'Find coaching and a plan adapted to her routine.',
      friction: 'Subscription options feel unclear when pricing is not structured.',
      icon: 'bi-person-circle'
    },
    {
      id: 3,
      name: 'John',
      age: 42,
      role: 'Freelancer',
      goal: 'Join a nearby club with a no-pressure trial.',
      friction: 'Hesitates when the sign-up path feels long or ambiguous.',
      icon: 'bi-person-circle'
    }
  ];

  readonly wireframes: WireframeItem[] = [
    { id: 1, title: 'Menu', img: 'assets/img/ux/ganesha-fit/wireframe-menu.png' },
    { id: 2, title: 'Club', img: 'assets/img/ux/ganesha-fit/wireframe-club.png' },
    { id: 3, title: 'Contact', img: 'assets/img/ux/ganesha-fit/wireframe-contact.png' },
    { id: 4, title: 'Coaching', img: 'assets/img/ux/ganesha-fit/wireframe-coaching.png', desktop: true },
    { id: 5, title: 'Machines', img: 'assets/img/ux/ganesha-fit/wireframe-machines.png', desktop: true }
  ];

  readonly highFidelity: WireframeItem[] = [
    { id: 1, title: 'Menu', img: 'assets/img/ux/ganesha-fit/high-menu.png' },
    { id: 2, title: 'Club', img: 'assets/img/ux/ganesha-fit/high-club.png' },
    { id: 3, title: 'Contact', img: 'assets/img/ux/ganesha-fit/high-contact.png' },
    { id: 4, title: 'Coaching', img: 'assets/img/ux/ganesha-fit/high-coaching.png', desktop: true },
    { id: 5, title: 'Machines', img: 'assets/img/ux/ganesha-fit/high-machines.png', desktop: true }
  ];

  readonly tasks: TaskItem[] = [
    { id: 1, title: 'Discover the club', description: 'Understand the offer, facilities, and atmosphere at a glance.' },
    { id: 2, title: 'Compare offers', description: 'Review classes, coaching, and membership options by need.' },
    { id: 3, title: 'Find a nearby club', description: 'Locate a club and check practical information quickly.' },
    { id: 4, title: 'Book a coach', description: 'Choose a coach and request a session with minimal effort.' },
    { id: 5, title: 'Start sign-up / trial', description: 'Complete a short, clear registration or trial request flow.' },
    { id: 6, title: 'Contact the team', description: 'Reach the club through a visible and accessible contact path.' }
  ];
}
