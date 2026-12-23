import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { HoldIcon, HoldShape } from '@/components/Climb/Hold';
import { careerSlots, MAP, nodes, photoHold } from '@/components/Home/route';
import Footer from '@/components/Template/Footer';
import Navigation from '@/components/Template/Navigation';
import { careerSteps } from '@/lib/career';
import { getContent } from '@/lib/content';
import defaultPositions from '@/data/resume/positions';

export const metadata: Metadata = {
  description: "Trenton Rush's personal website. Kentucky based University of Kentucky graduate.",
  alternates: { canonical: '/' },
};

// Read by _home.scss to place an item on the wide-screen map.
const place = ({ x, y, width }: { x: number; y: number; width: number }) => (
  { '--x': x, '--y': y, '--w': width } as CSSProperties
);

const Index = async () => {
  const positions = await getContent('positions', defaultPositions);
  const steps = careerSteps(positions, careerSlots.length);
  const slots = careerSlots.slice(careerSlots.length - steps.length);

  return (
    <>
      <Navigation />
      <main className="home">
        <div className="home-stage">
          <svg className="home-map" aria-hidden="true" viewBox={`0 0 ${MAP.width} ${MAP.height}`}>
            {nodes.map((n) => <path key={n.title} className={n.href ? 'rope' : 'rope rope-dim'} d={n.rope} />)}
            {slots.map((s) => <path key={s.rope} className="rope" d={s.rope} />)}
            <HoldShape {...photoHold} />
            {nodes.map((n) => <HoldShape key={n.title} {...n.hold} />)}
            {slots.map((s) => <HoldShape key={s.rope} {...s.hold} />)}
          </svg>

          <section className="home-hero wall">
            <div className="home-inner">
              <div className="home-intro">
                <h1>Automating stuff with AI.</h1>
                <p>
                  Hi, I&apos;m Trenton. I lead the engineering team that builds and maintains delivery
                  software for Papa Johns.
                </p>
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
                {nodes.map((n) => {
                  const body = <><strong>{n.title}</strong><span>{n.description}</span></>;
                  return (
                    <li key={n.title} style={place(n.card)}>
                      <HoldIcon {...n.hold} className="home-list-hold" />
                      {n.href
                        ? <Link href={n.href} className="home-card">{body}</Link>
                        : <div className="home-card home-card-next">{body}</div>}
                    </li>
                  );
                })}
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
