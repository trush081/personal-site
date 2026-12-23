import { groupSkills, type Skill } from '@/data/resume/skills';

const Skills = ({ skills = [] }: { skills?: Skill[] }) => (
  <div className="skills">
    <div className="link-to" id="skills" />
    <div className="title">
      <h3>Skills</h3>
    </div>
    <ul className="skill-groups">
      {groupSkills(skills).map(({ name, titles }) => (
        <li key={name}><strong>{name}:</strong> {titles.join(', ')}</li>
      ))}
    </ul>
  </div>
);

export default Skills;
