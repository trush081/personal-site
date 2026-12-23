import type { Metadata } from 'next';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

import { HoldIcon } from '@/components/Climb/Hold';
import Route from '@/components/Climb/Route';
import { photoHold } from '@/components/Home/route';
import Main from '@/components/Template/Main';
import { getContent } from '@/lib/content';
import { aboutIntro, hobbies as defaultHobbies, places as defaultPlaces } from '@/data/about';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Trenton Rush',
};

const About = async () => {
  const [{ markdown }, places, hobbies] = await Promise.all([
    getContent('about-intro', aboutIntro),
    getContent('places', defaultPlaces),
    getContent('hobbies', defaultHobbies),
  ]);

  return (
    <Main
      title="About Me"
      id="about"
      fullWidth
      aside={(
        <div className="about-photo">
          <HoldIcon {...photoHold} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/me.jpg" alt="Trenton Rush" width={400} height={400} />
        </div>
      )}
      intro={(
        <div className="about-intro">
          <ReactMarkdown
            components={{
              // The page title is the only h1.
              h1: ({ children }) => <h2>{children}</h2>,
              // Use client-side navigation for links within the site
              a: ({ href = '', children }) => (href.startsWith('/')
                ? <Link href={href}>{children}</Link>
                : <a href={href}>{children}</a>),
            }}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      )}
    >
      {places.length > 0 && (
        <section className="band wall wall-coral" id="places" aria-labelledby="places-heading">
          <div className="container">
            <h2 id="places-heading"><span>Places I&apos;ve lived</span></h2>
            <Route
              stops={places.map(({ place, note }, i) => ({
                key: `${place}-${i}`,
                body: (
                  <>
                    <strong>{place}</strong>
                    {note && <span>{note}</span>}
                  </>
                ),
              }))}
            />
          </div>
        </section>
      )}
      {hobbies.length > 0 && (
        <section className="band" aria-labelledby="hobbies-heading">
          <div className="container">
            <h2 id="hobbies-heading">Way too many hobbies</h2>
            <ul className="hobbies">
              {hobbies.map(({ title, text, link }, i) => (
                <li key={`${title}-${i}`}>
                  <h3>{link ? <Link href={link}>{title}</Link> : title}</h3>
                  {text && <p>{text}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </Main>
  );
};

export default About;
