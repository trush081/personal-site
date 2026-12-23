import { iconNames } from '@/components/Contact/icons';
import { isUsername, liveKinds, usernameKinds } from '@/lib/stat-kinds';
import { isDate } from '@/lib/years';

export type FieldType = 'text' | 'textarea' | 'number' | 'url' | 'strings' | 'tags' | 'select' | 'image';

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[]; // for 'select'
  help?: string;
  group?: string; // heading shown above the first field of a group
  maxLength?: number; // for text that has to fit a fixed space
}

export interface Section {
  key: string;
  title: string;
  description: string;
  kind: 'object' | 'list';
  itemLabel?: string; // field used as the heading of each list item
  fields: Field[];
}

const homeCard = (n: number): Field[] => [
  { name: `card${n}Tag`, label: `Card ${n} tag`, type: 'text', required: true, group: `Card ${n}`, maxLength: 16 },
  { name: `card${n}Title`, label: `Card ${n} title`, type: 'text', required: true, group: `Card ${n}`, maxLength: 24 },
  { name: `card${n}Text`, label: `Card ${n} description`, type: 'text', required: true, group: `Card ${n}`, maxLength: 80 },
  { name: `card${n}Link`, label: `Card ${n} link (/page or https://)`, type: 'url', required: true, group: `Card ${n}` },
];

// Each entry maps to one row in the `site_content` table (see supabase/migrations).
const sections: Section[] = [
  {
    key: 'home',
    title: 'Homepage',
    description: 'The opening lines and four cards on the homepage. The career steps come from Experience.',
    kind: 'object',
    fields: [
      { name: 'headline', label: 'Headline', type: 'text', required: true, maxLength: 30 },
      { name: 'intro', label: 'Intro', type: 'textarea', required: true, maxLength: 120 },
      ...[1, 2, 3, 4].flatMap(homeCard),
    ],
  },
  {
    key: 'about-intro',
    title: 'About: intro',
    description: 'The text next to the photo on the About page. Supports Markdown ([links](https://...)).',
    kind: 'object',
    fields: [
      { name: 'markdown', label: 'Intro (Markdown)', type: 'textarea', required: true, maxLength: 600 },
    ],
  },
  {
    key: 'places',
    title: 'About: places',
    description: 'The route of places lived on the About page, in the order they happened.',
    kind: 'list',
    itemLabel: 'place',
    fields: [
      { name: 'place', label: 'Place', type: 'text', required: true, maxLength: 24 },
      { name: 'note', label: 'Note', type: 'text', maxLength: 60 },
    ],
  },
  {
    key: 'hobbies',
    title: 'About: hobbies',
    description: 'The hobbies on the About page.',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Hobby', type: 'text', required: true, maxLength: 30 },
      { name: 'text', label: 'Short description', type: 'text', maxLength: 100 },
      { name: 'link', label: 'Link (/page or https://)', type: 'url' },
    ],
  },
  {
    key: 'positions',
    title: 'Experience',
    description: 'Jobs shown on the Resume page, newest first.',
    kind: 'list',
    itemLabel: 'company',
    fields: [
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'position', label: 'Position', type: 'text', required: true },
      { name: 'link', label: 'Company website', type: 'url' },
      { name: 'daterange', label: 'Dates', type: 'text', required: true },
      { name: 'points', label: 'Bullet points (one per line)', type: 'strings' },
    ],
  },
  {
    key: 'degrees',
    title: 'Education',
    description: 'Degrees shown on the Resume page.',
    kind: 'list',
    itemLabel: 'degree',
    fields: [
      { name: 'degree', label: 'Degree', type: 'text', required: true },
      { name: 'school', label: 'School', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'url' },
      { name: 'year', label: 'Year', type: 'number', required: true },
    ],
  },
  {
    key: 'courses',
    title: 'Courses',
    description: 'Selected courses shown on the Resume page.',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'number', label: 'Course number', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'url' },
      { name: 'university', label: 'University', type: 'text', required: true },
    ],
  },
  {
    key: 'skills',
    title: 'Skills',
    description: 'Skills on the Resume page, listed by category in this order.',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Skill', type: 'text', required: true },
      { name: 'category', label: 'Categories (comma separated)', type: 'tags', required: true },
    ],
  },
  {
    key: 'projects',
    title: 'Projects',
    description: 'Cards on the Projects page. The page shows a placeholder when this is empty.',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'subtitle', label: 'Subtitle', type: 'text' },
      { name: 'link', label: 'Link', type: 'url' },
      { name: 'image', label: 'Image', type: 'image' },
      { name: 'date', label: 'Date (YYYY-MM-DD)', type: 'text' },
      { name: 'desc', label: 'Description', type: 'textarea', required: true },
    ],
  },
  {
    key: 'contact',
    title: 'Contact links',
    description: 'Shown in the footer and on the Contact page.',
    kind: 'list',
    itemLabel: 'label',
    fields: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'link', label: 'Link (https:// or mailto:)', type: 'url', required: true },
      { name: 'icon', label: 'Icon', type: 'select', options: iconNames, required: true },
    ],
  },
  {
    key: 'contact-page',
    title: 'Contact page',
    description: 'The words at the top of the Contact page. The links are under Contact links.',
    kind: 'object',
    fields: [
      { name: 'heading', label: 'Heading', type: 'text', required: true, maxLength: 40 },
      { name: 'text', label: 'Text', type: 'text', maxLength: 120 },
    ],
  },
  {
    key: 'stat-tiles',
    title: 'Stats',
    description: 'The tiles on the Stats page. "age" shows a live-ticking age; "years-since" counts full years from a date; "github-commits", "chess-rapid" and "spotify-artists" (see Manage > Connections) update by themselves and hide if the other site is down.',
    kind: 'list',
    itemLabel: 'label',
    fields: [
      { name: 'label', label: 'Label', type: 'text', required: true, maxLength: 40 },
      { name: 'value', label: 'Value (a date like 2022-01-31 for years-since, a username for GitHub and chess)', type: 'text', maxLength: 40 },
      { name: 'note', label: 'Note', type: 'text', maxLength: 60 },
      { name: 'link', label: 'Link', type: 'url' },
      { name: 'kind', label: 'Type', type: 'select', options: ['text', 'age', 'years-since', ...liveKinds] },
    ],
  },
];

export const getSection = (key: string) => sections.find((s) => s.key === key);

export default sections;

// ---------------------------------------------------------------------------
// Server-side validation. The admin form sends loosely typed values (everything
// is text in the browser); this coerces them to the stored shape and rejects
// anything unexpected, so the database only ever holds well-formed content.
// ---------------------------------------------------------------------------

type Json = Record<string, unknown>;

const MAX_TEXT = 20000;

const toText = (v: unknown) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim();

const toLines = (v: unknown, sep: RegExp) => (Array.isArray(v) ? v.map(toText) : toText(v).split(sep))
  .map((s) => s.trim())
  .filter(Boolean);

// Only allow links that can't run script: http(s), mailto, or site-relative paths.
const isSafeUrl = (value: string) => /^(https?:\/\/|mailto:|\/(?!\/))/i.test(value);

const sanitizeField = (field: Field, raw: unknown): unknown => {
  switch (field.type) {
    case 'strings': return toLines(raw, /\r?\n/);
    case 'tags': return [...new Set(toLines(raw, /,/))].sort();
    case 'number': {
      const text = toText(raw);
      if (!text) {
        if (field.required) throw new Error(`${field.label} is required`);
        return null;
      }
      const n = Number(text);
      if (!Number.isFinite(n)) throw new Error(`${field.label} must be a number`);
      return n;
    }
    case 'url':
    case 'image': {
      const text = toText(raw);
      if (text && !isSafeUrl(text)) {
        throw new Error(`${field.label} must start with https://, http://, mailto: or /`);
      }
      return text;
    }
    case 'select': {
      const text = toText(raw);
      if (text && !field.options?.includes(text)) throw new Error(`${field.label} has an invalid option`);
      return text;
    }
    default: return toText(raw);
  }
};

const sanitizeItem = (section: Section, raw: unknown): Json => {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new Error('Invalid item');
  const item = raw as Json;
  const out: Json = {};

  section.fields.forEach((field) => {
    const value = sanitizeField(field, item[field.name]);
    const empty = value === '' || value === null || (Array.isArray(value) && value.length === 0);
    if (field.required && empty) throw new Error(`${field.label} is required`);
    if (typeof value === 'string' && value.length > (field.maxLength ?? MAX_TEXT)) {
      throw new Error(`${field.label} is too long${field.maxLength ? ` (${field.maxLength} characters at most)` : ''}`);
    }
    out[field.name] = value;
  });

  if (section.key === 'stat-tiles') {
    if (!out.kind) out.kind = 'text';
    if (out.kind === 'years-since' && !isDate(String(out.value))) {
      throw new Error(`${out.label}: the value must be a date like 2022-01-31`);
    }
    if ((usernameKinds as readonly string[]).includes(String(out.kind)) && !isUsername(String(out.value))) {
      throw new Error(`${out.label}: the value must be a username`);
    }
  }
  return out;
};

export const sanitizeSection = (section: Section, raw: unknown): unknown => {
  if (section.kind === 'object') return sanitizeItem(section, raw);

  if (!Array.isArray(raw)) throw new Error('Expected a list');
  if (raw.length > 100) throw new Error('Too many items');
  const items = raw.map((item) => sanitizeItem(section, item));

  // Stats are keyed for React lists; generate a stable key from the label.
  if (section.key === 'stat-tiles') {
    items.forEach((item, i) => {
      item.key = `${String(item.label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i}`;
    });
  }
  return items;
};
