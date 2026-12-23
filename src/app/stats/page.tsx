import type { Metadata } from 'next';

import Main from '@/components/Template/Main';
import Personal from '@/components/Stats/Personal';

export const metadata: Metadata = {
  title: 'Stats',
  description: 'Some statistics about Trenton Rush and trentonrush.com',
};

const Stats = () => (
  <Main title="Stats" id="stats">
    <Personal />
  </Main>
);

export default Stats;
