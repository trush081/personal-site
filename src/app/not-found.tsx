import type { Metadata } from 'next';
import Link from 'next/link';

import Main from '@/components/Template/Main';

export const metadata: Metadata = {
  title: '404 Not Found',
  description: 'The content you are looking for cannot be found.',
};

const PageNotFound = () => (
  <Main title="Page Not Found">
    <p>Return <Link href="/">home</Link>.</p>
  </Main>
);

export default PageNotFound;
