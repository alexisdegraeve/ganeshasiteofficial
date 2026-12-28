import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

interface PlayerProfile {
  id: number;
  name: string;
  level: string;
  context: string;
  need: string;
  painPoint: string;
  icon: string;
}

interface HudZone {
  id: number;
  title: string;
  description: string;
}

interface ScreenItem {
  id: number;
  title: string;
  img: string;
  note: string;
}

interface TestFinding {
  label: string;
  value: string;
}

@Component({
  selector: 'app-ux-case-ganesha-battlefield',
  imports: [CommonModule, RouterModule],
  templateUrl: './ux-case-ganesha-battlefield.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./ux-case-ganesha-battlefield.component.scss']
})
export class UxCaseGaneshaBattlefieldComponent {
  readonly gameLink = 'https://www.battleship.ganesha.ovh/';

  readonly playerProfiles: PlayerProfile[] = [
    {
      id: 1,
      name: 'The casual challenger',
      level: 'Occasional player',
      context: 'Plays a quick match on mobile and wants to understand the rules and turn state without reading instructions.',
      need: 'Immediate feedback on actions (hit, miss, sunk) and a clear indication of whose turn it is.',
      painPoint: 'When the board is dense, it becomes hard to tell what just happened and what to do next.',
      icon: 'bi-controller'
    },
    {
      id: 2,
      name: 'The tactical player',
      level: 'Strategic player',
      context: 'Plays on desktop, tracks opponent patterns, and needs to read the board state quickly to plan the next shot.',
      need: 'A readable grid, persistent fleet status, and low-friction access to critical actions.',
      painPoint: 'Visual noise and weak hierarchy slow down decision-making during a fast turn-based loop.',
      icon: 'bi-crosshair'
    }
  ];

  readonly hudZones: HudZone[] = [
    {
      id: 1,
      title: 'Dual-board layout',
      description: 'The player fleet and the target grid are visually separated so users never confuse “my ships” with “my shots”.'
    },
    {
      id: 2,
      title: 'Turn & game-state indicator',
      description: 'A prominent status area announces the current phase (placement, your turn, opponent turn, victory/defeat) to prevent dead clicks.'
    },
    {
      id: 3,
      title: 'Fleet status at a glance',
      description: 'Remaining ships and damage states are grouped in a persistent panel, reducing memory load during the match.'
    },
    {
      id: 4,
      title: 'Action grouping',
      description: 'Primary actions (fire, confirm, restart) are isolated from secondary information to keep the decision path obvious.'
    },
    {
      id: 5,
      title: 'Immediate shot feedback',
      description: 'Each shot produces a distinct visual response (hit, miss, sunk) directly on the grid, so the result is understood without reading a log.'
    },
    {
      id: 6,
      title: 'Short gameplay loop',
      description: 'The interface supports a repeatable loop — scan, aim, fire, read feedback — with minimal cursor/finger travel on both devices.'
    }
  ];

  readonly wireframeScreens: ScreenItem[] = [
    {
      id: 1,
      title: 'Board layout & screen zoning',
      img: 'assets/img/ux/battlefield/battlefield_01.png',
      note: 'Early layout separating the two grids, status area, and action zone to establish a clear reading order.'
    },
    {
      id: 2,
      title: 'Ship placement flow',
      img: 'assets/img/ux/battlefield/battlefield_02.png',
      note: 'Placement interactions keep the fleet visible while guiding the player through a one-time setup step.'
    },
    {
      id: 3,
      title: 'In-game turn state',
      img: 'assets/img/ux/battlefield/battlefield_03.png',
      note: 'The active board and turn indicator make the next possible action explicit during play.'
    }
  ];

  readonly finalScreens: ScreenItem[] = [
    {
      id: 4,
      title: 'Combat feedback on the grid',
      img: 'assets/img/ux/battlefield/battlefield_04.png',
      note: 'Hit, miss, and sunk states use distinct markers so the board remains readable in a glance.'
    },
    {
      id: 5,
      title: 'Responsive game interface',
      img: 'assets/img/ux/battlefield/battlefield_05.png',
      note: 'The desktop/mobile layout preserves contrast, action priority, and status visibility across screen sizes.'
    }
  ];

  readonly testFindings: TestFinding[] = [
    {
      label: 'Participants',
      value: '4 players (2 casual, 2 regular board-game players) tested on mobile and desktop.'
    },
    {
      label: 'Method',
      value: 'Guided playtests: place ships, play a turn, interpret a hit/miss, identify remaining fleet, and finish a match.'
    },
    {
      label: 'Observed confusion',
      value: 'Players hesitated after firing because the hit/miss result was not salient enough, and some missed whose turn was active.'
    },
    {
      label: 'UX adjustment',
      value: 'Strengthened the turn indicator, added clearer cell-state markers, and isolated the primary action area to reduce visual scanning.'
    }
  ];
}
