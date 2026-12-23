import type { HoldProps } from '@/components/Climb/Hold';

// Where everything sits on the wide-screen homepage map, in map units (1280 x 1220).
// _home.scss scales these to the screen with --u. On narrower screens the map is hidden
// and the same items become a list.
export const MAP = { width: 1280, height: 1220 };

export interface HomeNode {
  card: { x: number; y: number; width: number };
  hold: HoldProps;
  rope: string;
}

export const photoHold: HoldProps = { x: 730, y: 330, kind: 'jug', color: 'coral', rotate: 6, scale: 2.35 };

// One per homepage card, in the order of the cards in src/data/home.ts.
export const nodes: HomeNode[] = [
  {
    card: { x: 926, y: 40, width: 298 },
    hold: { x: 886, y: 95, kind: 'sloper', color: 'coral', rotate: -12, scale: 0.75 },
    rope: 'M730 330C730 170 790 100 886 95',
  },
  {
    card: { x: 944, y: 255, width: 280 },
    hold: { x: 904, y: 314, kind: 'crimp', color: 'cream', rotate: -18, scale: 0.75 },
    rope: 'M730 330C810 330 860 314 904 314',
  },
  {
    card: { x: 270, y: 542, width: 306 },
    hold: { x: 620, y: 595, kind: 'jug', color: 'cream', rotate: -8, scale: 0.7 },
    rope: 'M730 330C720 480 690 560 620 595',
  },
  {
    card: { x: 944, y: 475, width: 280 },
    hold: { x: 904, y: 525, kind: 'pinch', color: 'coral', rotate: 18, scale: 0.7 },
    rope: 'M730 330C770 470 830 525 904 525',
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
    rope: 'M730 330C730 540 780 690 925 805',
  },
];
