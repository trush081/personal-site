'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import routes from '@/data/routes';

// Displays the routes defined in 'src/data/routes', marking the current one.
const NavLinks = () => {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Main">
      {routes.filter((l) => !l.index).map((l) => (
        <Link key={l.label} href={l.path} aria-current={pathname === l.path ? 'page' : undefined}>
          <span>{l.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;
