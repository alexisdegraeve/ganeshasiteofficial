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

interface Mechanic {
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
  selector: 'app-ux-case-ganesha-sudoku',
  imports: [CommonModule, RouterModule],
  templateUrl: './ux-case-ganesha-sudoku.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ux-case-ganesha-sudoku.component.scss'
})
export class UxCaseGaneshaSudokuComponent {
  readonly playerProfiles: PlayerProfile[] = [
    {
      id: 1,
      name: 'The casual solver',
      level: 'Beginner',
      context: 'Plays short sessions on a phone during breaks and expects to understand the game instantly.',
      need: 'Clear guidance, forgiving input, and a grid that stays readable without zooming.',
      painPoint: 'Small touch targets and unclear error feedback make mistakes frustrating on mobile.',
      icon: 'bi-phone'
    },
    {
      id: 2,
      name: 'The focused strategist',
      level: 'Advanced',
      context: 'Plays longer sessions on desktop or tablet and relies on notes to solve hard puzzles.',
      need: 'Fast controls, note-taking, and the ability to undo decisions without losing momentum.',
      painPoint: 'Losing track of candidates or mis-clicking a cell breaks concentration and slows the flow.',
      icon: 'bi-grid-3x3'
    }
  ];

  readonly mechanics: Mechanic[] = [
    {
      id: 1,
      title: 'Notes / pencil mode',
      description: 'A dedicated toggle lets players enter candidates without committing a value, supporting real Sudoku strategies.'
    },
    {
      id: 2,
      title: 'Row, column & block highlight',
      description: 'Selecting a cell highlights its related row, column, and 3×3 block to reduce scanning effort and misreads.'
    },
    {
      id: 3,
      title: 'Same-number focus',
      description: 'When a number is selected, matching values are emphasized across the grid to help players spot patterns quickly.'
    },
    {
      id: 4,
      title: 'Undo / redo',
      description: 'Reversible actions encourage exploration and reduce the anxiety of making an irreversible mistake.'
    },
    {
      id: 5,
      title: 'Contextual error feedback',
      description: 'Conflicts are signaled with clear visual cues and text-friendly states, not only by a red color change.'
    },
    {
      id: 6,
      title: 'Mobile-first number pad',
      description: 'A large, thumb-friendly keypad keeps input comfortable and prevents accidental taps on small grid cells.'
    }
  ];

  readonly flowScreens: ScreenItem[] = [
    {
      id: 1,
      title: 'Game board — mobile-first layout',
      img: 'assets/img/ux/sudoku/sudoku_01.png',
      note: 'The 9×9 grid and number pad are prioritized to keep the primary action within thumb reach.'
    },
    {
      id: 2,
      title: 'In-game interaction states',
      img: 'assets/img/ux/sudoku/sudoku_02.png',
      note: 'Selection, highlights, and input states are designed to make the current context obvious at a glance.'
    }
  ];

  readonly finalScreens: ScreenItem[] = [
    {
      id: 3,
      title: 'Desktop layout & readability',
      img: 'assets/img/ux/sudoku/sudoku_03.png',
      note: 'The wider layout preserves grid clarity while keeping controls and status information easy to scan.'
    },
    {
      id: 4,
      title: 'Feedback & completion flow',
      img: 'assets/img/ux/sudoku/sudoku_04.png',
      note: 'Progress and validation feedback remain visible without interrupting the player’s reasoning flow.'
    }
  ];

  readonly testFindings: TestFinding[] = [
    {
      label: 'Participants',
      value: '5 players (2 beginners, 3 regular Sudoku players) tested on mobile and desktop.'
    },
    {
      label: 'Method',
      value: 'Task-based play sessions: start a game, fill cells, use notes, correct a mistake, and complete a grid.'
    },
    {
      label: 'Friction spotted',
      value: 'On mobile, players hesitated between “note” and “value” input and occasionally missed the intended cell.'
    },
    {
      label: 'Iteration',
      value: 'Increased touch targets, made the notes mode state visually explicit, and reinforced the active-cell highlight before entering a number.'
    }
  ];
}
