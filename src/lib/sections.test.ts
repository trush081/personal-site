import { describe, expect, it } from 'vitest';

import { aboutIntro, hobbies, places } from '@/data/about';
import contactPage from '@/data/contact-page';
import home from '@/data/home';
import stats from '@/data/stats';
import { getSection, sanitizeSection } from './sections';

const section = (key: string) => {
  const s = getSection(key);
  if (!s) throw new Error(`missing section ${key}`);
  return s;
};

describe('sanitizeSection', () => {
  it('coerces form text into the stored shape', () => {
    const [skill] = sanitizeSection(section('skills'), [
      { title: ' TypeScript ', category: 'Web, Languages, Web' },
    ]) as Record<string, unknown>[];
    expect(skill).toEqual({ title: 'TypeScript', category: ['Languages', 'Web'] });
  });

  it('splits bullet points on new lines and drops blanks', () => {
    const [job] = sanitizeSection(section('positions'), [
      { company: 'Acme', position: 'Dev', daterange: '2020 - 2022', points: 'one\r\n\ntwo\n' },
    ]) as Record<string, unknown>[];
    expect(job.points).toEqual(['one', 'two']);
  });

  it.each(['javascript:alert(1)', '//evil.example', 'data:text/html,hi'])('rejects unsafe link %s', (link) => {
    expect(() => sanitizeSection(section('contact'), [{ label: 'X', link, icon: 'GitHub' }])).toThrow(/must start with/);
  });

  it('allows https, mailto and site-relative links', () => {
    const contact = section('contact');
    const icon = contact.fields.find((f) => f.name === 'icon')!.options![0];
    ['https://github.com/x', 'mailto:a@b.c', '/resume'].forEach((link) => {
      expect(() => sanitizeSection(contact, [{ label: 'X', link, icon }])).not.toThrow();
    });
  });

  it('enforces required fields, numbers and select options', () => {
    expect(() => sanitizeSection(section('degrees'), [{ degree: 'BS', school: '' , year: '2020' }])).toThrow(/School is required/);
    expect(() => sanitizeSection(section('degrees'), [{ degree: 'BS', school: 'U', year: 'soon' }])).toThrow(/must be a number/);
    expect(() => sanitizeSection(section('stat-tiles'), [{ label: 'X', kind: 'script' }])).toThrow(/invalid option/);
  });

  it('rejects the wrong container type and oversized lists', () => {
    expect(() => sanitizeSection(section('skills'), { title: 'X' })).toThrow(/Expected a list/);
    expect(() => sanitizeSection(section('about-intro'), ['x'])).toThrow(/Invalid item/);
    expect(() => sanitizeSection(section('courses'), Array(101).fill({}))).toThrow(/Too many items/);
  });

  it('accepts a project without an image or date', () => {
    expect(() => sanitizeSection(section('projects'), [{ title: 'X', desc: 'y' }])).not.toThrow();
  });

  it('accepts the default homepage and limits text that has to fit the map', () => {
    expect(sanitizeSection(section('home'), home)).toEqual(home);
    expect(() => sanitizeSection(section('home'), { ...home, card1Text: 'x'.repeat(81) }))
      .toThrow('Card 1 description is too long (80 characters at most)');
  });

  it('drops fields that are not in the schema', () => {
    const about = sanitizeSection(section('about-intro'), { markdown: '# Hi', role: 'owner' });
    expect(about).toEqual({ markdown: '# Hi' });
  });

  it('defaults stat kind and generates stable keys', () => {
    const stats = sanitizeSection(section('stat-tiles'), [{ label: 'Current City' }]) as Record<string, unknown>[];
    expect(stats[0]).toMatchObject({ kind: 'text', key: 'current-city-0' });
  });

  it('accepts the default About, Stats and Contact content', () => {
    expect(sanitizeSection(section('about-intro'), aboutIntro)).toEqual(aboutIntro);
    expect(sanitizeSection(section('places'), places)).toEqual(places);
    expect(sanitizeSection(section('hobbies'), hobbies)).toEqual(hobbies);
    expect(sanitizeSection(section('contact-page'), contactPage)).toEqual(contactPage);
    expect(() => sanitizeSection(section('stat-tiles'), stats)).not.toThrow();
  });

  it('needs a real date for a years-since stat', () => {
    expect(() => sanitizeSection(section('stat-tiles'), [{ label: 'Years', kind: 'years-since', value: 'January 2022' }]))
      .toThrow('Years: the value must be a date like 2022-01-31');
  });
});
