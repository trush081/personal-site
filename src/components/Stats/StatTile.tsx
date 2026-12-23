import type { ReactNode } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpotify } from '@fortawesome/free-brands-svg-icons/faSpotify';

import { HoldIcon, type HoldStyle } from '@/components/Climb/Hold';
import { yearsSince } from '@/lib/years';
import type { Stat } from '@/data/stats';
import Age from './Age';

const holds: HoldStyle[] = [
  { kind: 'sloper', color: 'coral', rotate: -12 },
  { kind: 'crimp', color: 'cream', rotate: -18 },
  { kind: 'jug', color: 'cream', rotate: -8 },
  { kind: 'pinch', color: 'coral', rotate: 18 },
];

const StatTile = ({ stat, index }: { stat: Stat; index: number }) => {
  const isAge = stat.kind === 'age';
  let value: ReactNode = stat.value;
  if (isAge) value = <Age />;
  if (stat.kind === 'years-since') value = yearsSince(stat.value);

  // Spotify's rules: every name links to Spotify, next to its logo.
  if (stat.items) {
    return (
      <li className="stat stat-wide">
        <HoldIcon {...holds[index % holds.length]} className="stat-hold" />
        <h2>{stat.label}</h2>
        <ol className="stat-list">
          {stat.items.map((item) => <li key={item.link}><a href={item.link}>{item.name}</a></li>)}
        </ol>
        <p className="stat-note">
          <a href={stat.link} className="stat-spotify"><FontAwesomeIcon icon={faSpotify} /> Listen on Spotify</a>
        </p>
      </li>
    );
  }

  return (
    <li className={isAge ? 'stat stat-wide' : 'stat'}>
      <HoldIcon {...holds[index % holds.length]} className="stat-hold" />
      <h2>{stat.link ? <Link href={stat.link}>{stat.label}</Link> : stat.label}</h2>
      <p className="stat-value">{value}</p>
      {stat.note && <p className="stat-note">{stat.note}</p>}
    </li>
  );
};

export default StatTile;
