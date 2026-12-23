import type { ReactNode } from 'react';

import Footer from './Footer';
import Navigation from './Navigation';

interface MainProps {
  title: string;
  intro?: ReactNode;
  id?: string;
  children?: ReactNode;
}

// Shell for the inner pages: dark title band, then plain white content.
const Main = ({ title, intro, id, children }: MainProps) => (
  <>
    <Navigation />
    <main className="page" id={id}>
      <header className="page-header">
        <div className="container">
          <h1>{title}</h1>
          {intro}
        </div>
      </header>
      <div className="page-body">
        <div className="container">
          {children}
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default Main;
