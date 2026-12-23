import type { ReactNode } from 'react';

import { HoldIcon, type HoldStyle } from './Hold';

const holds: HoldStyle[] = [
  { kind: 'jug', color: 'cream', rotate: -8 },
  { kind: 'sloper', color: 'ink', rotate: 8 },
  { kind: 'jug', color: 'cream', rotate: 10 },
  { kind: 'sloper', color: 'cream', rotate: -6 },
];

export interface RouteStop {
  key: string;
  icon?: ReactNode; // drawn on the hold, over its bolt
  body: ReactNode;
}

// Stops joined by a rope: side by side on wide screens, down the left edge on phones.
// Takes any number of stops, because they are edited in the dashboard.
const Route = ({ stops }: { stops: RouteStop[] }) => (
  <ol className="route">
    {stops.map(({ key, icon, body }, i) => {
      const last = i === stops.length - 1;
      const hold = last ? { kind: 'jug' as const, color: 'ink' as const, rotate: 6 } : holds[i % holds.length];
      return (
        <li key={key}>
          {!last && (
            <svg className="route-rope" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                className="rope"
                d={i % 2 ? 'M0 0C40 0 60 100 100 100' : 'M0 100C40 100 60 0 100 0'}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
          <div className={`route-hold route-hold-${hold.color}`}>
            <HoldIcon {...hold} onCoral />
            {icon}
          </div>
          <div className="route-body">{body}</div>
        </li>
      );
    })}
  </ol>
);

export default Route;
