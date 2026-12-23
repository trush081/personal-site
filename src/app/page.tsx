import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { HoldIcon, HoldShape } from '@/components/Climb/Hold';
import { careerSlots, MAP, nodes, photoHold } from '@/components/Home/route';
import Footer from '@/components/Template/Footer';
import Navigation from '@/components/Template/Navigation';
import { careerSteps } from '@/lib/career';
import { getContent } from '@/lib/content';
import defaultHome, { type HomeContent } from '@/data/home';
import defaultPositions from '@/data/resume/positions';

const getHome = () => getContent<HomeContent>('home', defaultHome);

// The headline doesn't repeat the name (it's in the menu), so search results get it here.
export const generateMetadata = async (): Promise<Metadata> => {
  const { headline, intro } = await getHome();
  return {
    description: `Trenton Rush, ${headline}. ${intro}`,
    alternates: { canonical: '/' },
  };
};

// Read by _home.scss to place an item on the wide-screen map.
const place = ({ x, y, width }: { x: number; y: number; width: number }) => (
  { '--x': x, '--y': y, '--w': width } as CSSProperties
);

const Index = async () => {
  const [home, positions] = await Promise.all([
    getHome(),
    getContent('positions', defaultPositions),
  ]);
  const cards = [
    { tag: home.card1Tag, title: home.card1Title, text: home.card1Text, link: home.card1Link },
    { tag: home.card2Tag, title: home.card2Title, text: home.card2Text, link: home.card2Link },
    { tag: home.card3Tag, title: home.card3Title, text: home.card3Text, link: home.card3Link },
    { tag: home.card4Tag, title: home.card4Title, text: home.card4Text, link: home.card4Link },
  ].map((card, i) => ({ ...card, node: nodes[i] }));
  const steps = careerSteps(positions, careerSlots.length);
  const slots = careerSlots.slice(careerSlots.length - steps.length);

  return (
    <>
      <Navigation />
      <main className="home">
        <div className="home-stage">
          <svg className="home-map" aria-hidden="true" viewBox={`0 0 ${MAP.width} ${MAP.height}`}>
            {nodes.map((n) => <path key={n.rope} className="rope" d={n.rope} />)}
            {slots.map((s) => <path key={s.rope} className="rope" d={s.rope} />)}
            <HoldShape {...photoHold} />
            {nodes.map((n) => <HoldShape key={n.rope} {...n.hold} />)}
            {slots.map((s) => <HoldShape key={s.rope} {...s.hold} />)}
          </svg>

          <section className="home-hero wall">
            <div className="home-inner">
              <div className="home-intro">
                <h1>{home.headline}</h1>
                <p>{home.intro}</p>
              </div>
              <div className="home-photo">
                <svg className="home-photo-rope" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path className="rope" d="M100 0C40 20 0 40 0 100" vectorEffect="non-scaling-stroke" />
                </svg>
                <HoldIcon {...photoHold} className="home-photo-hold" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/me.jpg" alt="Trenton Rush" width={400} height={400} />
              </div>
              <ul className="home-nodes">
                {cards.map(({ tag, title, text, link, node }) => (
                  <li key={node.rope} style={place(node.card)}>
                    <HoldIcon {...node.hold} className="home-list-hold" />
                    <Link href={link} className="home-card">
                      <em>{tag}</em>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="home-career wall wall-coral" aria-labelledby="career-heading">
            <div className="home-inner">
              <div className="home-career-intro">
                <h2 id="career-heading">How I got here</h2>
                <Link href="/resume">See my resume</Link>
              </div>
              <ol className="home-steps">
                {steps.map((step, i) => (
                  <li key={`${step.company}-${step.year}`} style={place(slots[i].label)}>
                    <HoldIcon {...slots[i].hold} className="home-list-hold" />
                    <div>
                      <strong>{step.year}</strong>
                      <span>{step.role}</span>
                      <span>{step.company}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Index;
