import Row from './Row';
import { groupSkills, type Skill } from '@/data/resume/skills';

// Skills are stored in lower case so they read as a list; start each group with a capital.
const sentence = (titles: string[]) => {
  const text = titles.join(', ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const Skills = ({ skills = [] }: { skills?: Skill[] }) => (
  <section id="skills">
    <h2>Skills</h2>
    {groupSkills(skills).map(({ name, titles }) => (
      <Row key={name} label={<strong>{name}</strong>}>
        <p>{sentence(titles)}</p>
      </Row>
    ))}
  </section>
);

export default Skills;
