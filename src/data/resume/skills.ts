export interface Skill {
  title: string;
  category: string[];
}

export interface SkillGroup {
  name: string;
  titles: string[];
}

const skills: Skill[] = [
  { title: 'workflow automation', category: ['AI'] },
  { title: 'AI-assisted development (Claude Code, Google Antigravity)', category: ['AI'] },
  { title: 'Claude API', category: ['AI'] },
  { title: 'prompt design', category: ['AI'] },
  { title: 'engineering team leadership', category: ['Leadership'] },
  { title: 'project planning', category: ['Leadership'] },
  { title: 'stakeholder communication', category: ['Leadership'] },
  { title: 'process improvement', category: ['Leadership'] },
  { title: 'Java', category: ['Technical'] },
  { title: 'Spring Boot', category: ['Technical'] },
  { title: 'Google Cloud Platform', category: ['Technical'] },
  { title: 'TypeScript', category: ['Technical'] },
  { title: 'Next.js', category: ['Technical'] },
];

// Groups appear in the order their first skill does, so the dashboard's
// "Move up" / "Move down" buttons control both group and skill order.
const groupSkills = (list: Skill[]): SkillGroup[] => {
  const groups = new Map<string, string[]>();
  list.forEach(({ title, category }) => category.forEach((name) => {
    groups.set(name, [...(groups.get(name) ?? []), title]);
  }));
  return [...groups].map(([name, titles]) => ({ name, titles }));
};

export { groupSkills, skills };
