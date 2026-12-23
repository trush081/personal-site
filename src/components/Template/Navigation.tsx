import Link from 'next/link';

import AccountLink from './AccountLink';
import NavLinks from './NavLinks';

const Navigation = () => (
  <header className="site-header">
    <div className="container">
      <Link href="/" className="brand">Trenton Rush</Link>
      <NavLinks />
      <AccountLink />
    </div>
  </header>
);

export default Navigation;
