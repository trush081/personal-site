import type { Position } from '@/data/resume/positions';

export interface CareerStep {
  year: string;
  role: string;
  company: string;
}

// The most recent jobs as steps on the homepage's climbing route, oldest first.
// Positions are stored newest first, with free-text date ranges like "June 2026 - Present".
export const careerSteps = (positions: Position[], limit: number): CareerStep[] => (
  positions.slice(0, limit).reverse().map(({ position, company, daterange }) => ({
    year: daterange.match(/\d{4}/)?.[0] ?? daterange,
    role: position,
    company,
  }))
);
