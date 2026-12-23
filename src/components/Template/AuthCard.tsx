import type { ReactNode } from 'react';
import Link from 'next/link';

import { HoldIcon, HoldShape, type HoldProps } from '@/components/Climb/Hold';

const holds: HoldProps[] = [
  { x: 170, y: 250, kind: 'jug', color: 'coral', rotate: 8, scale: 1.3 },
  { x: 300, y: 560, kind: 'crimp', color: 'cream', rotate: -14 },
  { x: 1080, y: 210, kind: 'crimp', color: 'gray', rotate: 12 },
  { x: 1120, y: 520, kind: 'sloper', color: 'cream', rotate: -8, scale: 1.2 },
  { x: 960, y: 700, kind: 'jug', color: 'coral', rotate: -10, scale: 0.9 },
];

interface AuthCardProps {
  title: string;
  subtitle?: string;
  id?: string;
  children: ReactNode;
}

// Sign-in and consent pages: one card on the climbing wall, without the site menu.
const AuthCard = ({ title, subtitle, id, children }: AuthCardProps) => (
  <main className="auth wall" id={id}>
    <svg className="auth-holds" aria-hidden="true" width="1280" height="800" viewBox="0 0 1280 800">
      <path className="rope" d="M170 250C190 380 220 500 300 560M960 700C1050 680 1090 610 1120 520" />
      {holds.map((hold) => <HoldShape key={`${hold.x}-${hold.y}`} {...hold} />)}
    </svg>
    <HoldIcon kind="jug" color="coral" rotate={-8} className="auth-hold" />
    <div className="auth-card">
      <p className="auth-brand">Trenton Rush</p>
      <h1>{title}</h1>
      {subtitle && <p className="auth-subtitle">{subtitle}</p>}
      {children}
    </div>
    <Link href="/" className="auth-back">Back to the homepage</Link>
  </main>
);

export default AuthCard;
