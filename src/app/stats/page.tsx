import type { Metadata } from 'next';

import StatTile from '@/components/Stats/StatTile';
import Main from '@/components/Template/Main';
import { getContent } from '@/lib/content';
import { resolveStats } from '@/lib/live-stats';
import defaultStats from '@/data/stats';

export const metadata: Metadata = {
  title: 'Stats',
  description: 'Some statistics about Trenton Rush',
};

const Stats = async () => {
  const stats = await resolveStats(await getContent('stat-tiles', defaultStats));

  return (
    <Main title="Stats" intro={<p>Some stats about me.</p>} id="stats">
      <ul className="stats">
        {stats.map((stat, i) => <StatTile key={stat.key} stat={stat} index={i} />)}
      </ul>
    </Main>
  );
};

export default Stats;
