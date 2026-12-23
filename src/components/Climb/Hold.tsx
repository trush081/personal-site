// Climbing holds, drawn around (0, 0) and roughly 130 units wide at scale 1.
const shapes = {
  jug: 'M-62 6C-66 -30 -30 -46 6 -42C44 -40 68 -20 62 8C58 34 26 40 -6 38C-36 38 -58 32 -62 6Z',
  sloper: 'M-50 22C-56 -22 -24 -50 4 -50C36 -50 58 -18 50 20C46 40 -44 42 -50 22Z',
  crimp: 'M-60 -4C-56 -22 -20 -26 10 -24C42 -24 64 -14 60 4C56 20 20 20 -10 20C-38 20 -62 14 -60 -4Z',
  pinch: 'M-22 -56C0 -66 26 -52 24 -22C22 -4 30 14 26 38C20 60 -14 62 -24 42C-32 20 -20 6 -26 -14C-30 -34 -34 -50 -22 -56Z',
};

const colors = {
  coral: ['#ff7048', '#c9431d'],
  cream: ['#fff4e3', '#d6c5ac'],
  gray: ['#4a4f4c', '#343836'],
  ink: ['#343836', '#1b1d1c'],
};

export interface HoldStyle {
  kind: keyof typeof shapes;
  color: keyof typeof colors;
  rotate?: number;
  scale?: number;
  onCoral?: boolean; // softer shadow for holds on the coral wall
}

export interface HoldProps extends HoldStyle {
  x: number;
  y: number;
}

// For use inside a larger <svg>.
export const HoldShape = ({ x, y, kind, color, rotate = 0, scale = 1, onCoral = false }: HoldProps) => {
  const [face, side] = colors[color];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d={shapes[kind]} transform="translate(7 11)" fill={onCoral ? '#d14e28' : '#101211'} />
      <path d={shapes[kind]} fill={side} />
      <path d={shapes[kind]} transform="translate(-3 -6) scale(.92 .86)" fill={face} />
      <circle r="8" fill="#1b1d1c" />
      <circle r="3.5" fill="#fff4e3" />
    </g>
  );
};

export const HoldIcon = ({ className, ...hold }: HoldStyle & { className?: string }) => (
  <svg className={className} aria-hidden="true" viewBox="-75 -65 150 130">
    <HoldShape {...hold} scale={1} x={0} y={0} />
  </svg>
);
