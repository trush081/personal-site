import { describe, expect, it } from 'vitest';

import { careerSteps } from './career';

const job = (company: string, daterange: string) => ({
  company, daterange, position: 'Engineer', link: '', points: [],
});

describe('careerSteps', () => {
  it('returns the newest jobs, oldest first, with the year each one started', () => {
    expect(careerSteps([
      job('C', 'June 2026 - Present'),
      job('B', 'January 2023 - September 2025'),
      job('A', 'August 2021 - December 2021'),
    ], 2)).toEqual([
      { year: '2023', role: 'Engineer', company: 'B' },
      { year: '2026', role: 'Engineer', company: 'C' },
    ]);
  });

  it('shows the date range as written when it has no year', () => {
    expect(careerSteps([job('A', 'Present')], 4)[0].year).toBe('Present');
  });
});
