import { describe, expect, it } from 'vitest';

import { groupSkills } from './skills';

describe('groupSkills', () => {
  it('keeps stored order and lists a skill under each of its categories', () => {
    expect(groupSkills([
      { title: 'Java', category: ['Technical'] },
      { title: 'Claude API', category: ['AI', 'Technical'] },
    ])).toEqual([
      { name: 'Technical', titles: ['Java', 'Claude API'] },
      { name: 'AI', titles: ['Claude API'] },
    ]);
  });
});
