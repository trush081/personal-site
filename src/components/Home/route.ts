import type { HoldProps } from '@/components/Climb/Hold';

// Where everything sits on the wide-screen homepage map, in map units (1280 x 1220).
// _home.scss scales these to the screen with --u. On narrower screens the map is hidden
// and the same items become a list.
export const MAP = { width: 1280, height: 1220 };

export interface HomeNode {
  title: string;
  description: string;
  href?: string;
  card: { x: number; y: number; width: number };
  hold: HoldProps;
  rope: string;
}

export const photoHold: HoldProps = { x: 800, y: 330, kind: 'jug', color: 'coral', rotate: 6, scale: 2.35 };

export const nodes: HomeNode[] = [
  {
    title: 'Agenda',
    description: 'A trip planner for traveling with other people',
    href: 'https://agenda.trentonrush.com',
    card: { x: 996, y: 40, width: 228 },
    hold: { x: 956, y: 95, kind: 'sloper', color: 'coral', rotate: -12, scale: 0.75 },
    rope: 'M800 330C800 170 860 100 956 95',
  },
  {
    title: 'Automation',
    description: 'Claude Code, Claude API, Google Antigravity',
    href: '/resume#skills',
    card: { x: 1014, y: 255, width: 210 },
    hold: { x: 974, y: 314, kind: 'crimp', color: 'cream', rotate: -18, scale: 0.75 },
    rope: 'M800 330C880 330 930 314 974 314',
  },
  {
    title: 'About me',
    description: 'Piano, chess, Arduino, and more books than I should',
    href: '/about',
    card: { x: 290, y: 542, width: 286 },
    hold: { x: 620, y: 595, kind: 'jug', color: 'cream', rotate: -8, scale: 0.7 },
    rope: 'M800 330C760 510 700 570 620 595',
  },
  {
    title: 'Next app',
    description: 'Same sign-in, still building',
    card: { x: 1014, y: 475, width: 210 },
    hold: { x: 974, y: 525, kind: 'pinch', color: 'gray', rotate: 18, scale: 0.7 },
    rope: 'M800 330C840 470 900 525 974 525',
  },
];

interface CareerSlot {
  hold: HoldProps;
  label: { x: number; y: number; width: number };
  rope: string; // from this hold up to the next one; the last goes to the photo
}

// Lowest first. With fewer jobs than slots, the highest slots are used.
export const careerSlots: CareerSlot[] = [
  {
    hold: { x: 170, y: 1010, kind: 'jug', color: 'cream', rotate: -8, scale: 0.95, onCoral: true },
    label: { x: 118, y: 1066, width: 240 },
    rope: 'M170 1010C260 1020 330 960 420 945',
  },
  {
    hold: { x: 420, y: 945, kind: 'crimp', color: 'cream', rotate: 8, onCoral: true },
    label: { x: 372, y: 990, width: 236 },
    rope: 'M420 945C510 930 580 880 670 875',
  },
  {
    hold: { x: 670, y: 875, kind: 'sloper', color: 'cream', rotate: -6, scale: 0.9, onCoral: true },
    label: { x: 620, y: 936, width: 340 },
    rope: 'M670 875C760 870 830 840 925 805',
  },
  {
    hold: { x: 925, y: 805, kind: 'jug', color: 'ink', rotate: 6, scale: 1.1, onCoral: true },
    label: { x: 1010, y: 764, width: 214 },
    rope: 'M800 330C800 540 800 690 925 805',
  },
];
