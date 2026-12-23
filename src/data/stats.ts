export interface Stat {
  key: string;
  label: string;
  value: string;
  note?: string;
  link?: string;
  // 'age' ticks live from the birth time and ignores `value`.
  // 'years-since' counts full years from the date in `value`, so it never goes stale.
  // 'github-commits' and 'chess-rapid' are live; `value` is the username (see lib/live-stats.ts).
  kind?: 'text' | 'age' | 'years-since' | 'github-commits' | 'chess-rapid';
}

const stats: Stat[] = [
  { key: 'age', label: 'Current age', value: '', note: 'And counting.', link: '', kind: 'age' },
  { key: 'github', label: 'Public GitHub commits in the past year', value: 'trush081', note: '', link: '', kind: 'github-commits' },
  { key: 'chess', label: 'Chess rating', value: 'trent_rush', note: '', link: '', kind: 'chess-rapid' },
  {
    key: 'software', label: 'Years since my first software job', value: '2022-01-01', note: 'Started in January 2022.', link: '/resume#experience', kind: 'years-since',
  },
  { key: 'countries', label: 'Countries visited', value: '2', note: 'Italy and Turkey.', link: '', kind: 'text' },
  { key: 'cities', label: 'Cities lived in', value: '3', note: 'Louisville, Lexington and Dallas.', link: '/about#places', kind: 'text' },
  { key: 'apps', label: 'Apps I built and run', value: '2', note: 'This site and Agenda.', link: '/projects', kind: 'text' },
  { key: 'location', label: 'Current city', value: 'Louisville', note: 'Kentucky.', link: '', kind: 'text' },
];

export default stats;
