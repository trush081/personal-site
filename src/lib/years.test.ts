import { describe, expect, it } from 'vitest';

import { isDate, yearsSince } from './years';

describe('yearsSince', () => {
  it.each([
    ['2026-01-14T23:59:59Z', 3],
    ['2026-01-15T00:00:00Z', 4],
    ['2026-12-23T12:00:00Z', 4],
  ])('at %s counts %i full years since 2022-01-15', (now, years) => {
    expect(yearsSince('2022-01-15', new Date(now))).toBe(years);
  });
});

describe('isDate', () => {
  it.each([['2022-01-01', true], ['January 2022', false], ['2022-13-01', false], ['', false]])('%s: %s', (text, ok) => {
    expect(isDate(text)).toBe(ok);
  });
});
