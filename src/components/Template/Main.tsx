import type { ReactNode } from 'react';

import Footer from './Footer';
import Navigation from './Navigation';

interface MainProps {
  title: string;
  intro?: ReactNode;
  id?: string;
  aside?: ReactNode; // beside the title, e.g. a photo
  fullWidth?: boolean; // the children are edge-to-edge bands with their own containers
  children?: ReactNode;
}

// Shell for the inner pages: dark title band, then plain white content.
const Main = ({
  title, intro, id, aside, fullWidth = false, children,
}: MainProps) => (
  <>
    <Navigation />
    <main className="page" id={id}>
      <header className="page-header">
        <div className="container">
          <div>
            <h1>{title}</h1>
            {intro}
          </div>
          {aside}
        </div>
      </header>
      {fullWidth ? children : (
        <div className="page-body">
          <div className="container">
            {children}
          </div>
        </div>
      )}
    </main>
    <Footer />
  </>
);

export default Main;
